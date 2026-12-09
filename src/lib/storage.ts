import type { AdaptedChapter, AiProvider, Locale } from "@/types/book";

const DB_NAME = "lumen-db";
const LEGACY_DB_NAME = "ciencia-chica-db";
const DB_VERSION = 1;
const STORE_NAME = "chapters";

const API_KEY_STORAGE = "lumen-gemini-key";
const LEGACY_API_KEY_STORAGE = "ciencia-chica-gemini-key";

const PROVIDER_STORAGE = "lumen-ai-provider";
const LEGACY_PROVIDER_STORAGE = "ciencia-chica-ai-provider";

const PROGRESS_STORAGE = "lumen-progress";
const LEGACY_PROGRESS_STORAGE = "ciencia-chica-progress";

const LOCALE_STORAGE = "lumen-locale";

function openDb(dbName = DB_NAME): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB no disponible"));
      return;
    }
    const request = indexedDB.open(dbName, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readAllFromDb(dbName: string): Promise<AdaptedChapter[]> {
  try {
    const db = await openDb(dbName);
    return await new Promise((resolve, reject) => {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.close();
        resolve([]);
        return;
      }
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const items = (req.result as AdaptedChapter[]) || [];
        db.close();
        resolve(items);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return [];
  }
}

let legacyMigrationPromise: Promise<void> | null = null;

async function migrateLegacyChaptersIfNeeded(): Promise<void> {
  if (typeof window === "undefined" || !("indexedDB" in window)) return;

  try {
    // Check if legacy DB exists (when indexedDB.databases is supported) to avoid creating empty DBs
    if (typeof indexedDB.databases === "function") {
      const dbs = await indexedDB.databases();
      const hasLegacy = dbs.some((d) => d.name === LEGACY_DB_NAME);
      if (!hasLegacy) return;
    }

    const legacyItems = await readAllFromDb(LEGACY_DB_NAME);
    if (legacyItems.length === 0) return;

    const currentItems = await readAllFromDb(DB_NAME);
    const existingIds = new Set(currentItems.map((c) => c.id));
    const missing = legacyItems.filter((c) => !existingIds.has(c.id));
    if (missing.length === 0) return;

    const db = await openDb(DB_NAME);
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      for (const item of missing) {
        store.put(item);
      }
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Never block app loading if legacy migration fails
  }
}

export async function loadSavedChapters(): Promise<AdaptedChapter[]> {
  try {
    if (!legacyMigrationPromise) {
      legacyMigrationPromise = migrateLegacyChaptersIfNeeded();
    }
    await legacyMigrationPromise;

    const items = await readAllFromDb(DB_NAME);
    items.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return items;
  } catch {
    return [];
  }
}

export async function saveChapter(chapter: AdaptedChapter): Promise<void> {
  try {
    const db = await openDb(DB_NAME);
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.put(chapter);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch (err) {
    console.warn("No se pudo guardar en IndexedDB:", err);
  }
}

export async function deleteChapter(id: string): Promise<void> {
  try {
    const db = await openDb(DB_NAME);
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch (err) {
    console.warn("No se pudo borrar de IndexedDB:", err);
  }
}

export function getStoredApiKey(): string {
  if (typeof window === "undefined") return "";
  const current = localStorage.getItem(API_KEY_STORAGE);
  if (current) return current;
  const legacy = localStorage.getItem(LEGACY_API_KEY_STORAGE) || "";
  if (legacy) localStorage.setItem(API_KEY_STORAGE, legacy);
  return legacy;
}

export function setStoredApiKey(key: string): void {
  if (typeof window === "undefined") return;
  const trimmed = key.trim();
  if (trimmed) {
    localStorage.setItem(API_KEY_STORAGE, trimmed);
  } else {
    localStorage.removeItem(API_KEY_STORAGE);
  }
}

export function getStoredProvider(): AiProvider | null {
  if (typeof window === "undefined") return null;
  const val =
    localStorage.getItem(PROVIDER_STORAGE) ||
    localStorage.getItem(LEGACY_PROVIDER_STORAGE);
  if (val === "agy" || val === "gemini") return val;
  return null;
}

export function setStoredProvider(provider: AiProvider): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PROVIDER_STORAGE, provider);
}

export function getAllReadingProgress(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const currentRaw = localStorage.getItem(PROGRESS_STORAGE);
    const legacyRaw = localStorage.getItem(LEGACY_PROGRESS_STORAGE);
    const legacy =
      legacyRaw && typeof JSON.parse(legacyRaw) === "object"
        ? (JSON.parse(legacyRaw) as Record<string, number>)
        : {};
    const current =
      currentRaw && typeof JSON.parse(currentRaw) === "object"
        ? (JSON.parse(currentRaw) as Record<string, number>)
        : {};
    const merged = { ...legacy, ...current };
    if (legacyRaw && Object.keys(legacy).length > 0 && !currentRaw) {
      localStorage.setItem(PROGRESS_STORAGE, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return {};
  }
}

export function getReadingProgress(chapterId: string): number {
  const all = getAllReadingProgress();
  const val = all[chapterId];
  return typeof val === "number" && val >= 0 ? val : 0;
}

export function saveReadingProgress(chapterId: string, pageIndex: number): void {
  if (typeof window === "undefined") return;
  try {
    const all = getAllReadingProgress();
    all[chapterId] = Math.max(0, Math.floor(pageIndex));
    localStorage.setItem(PROGRESS_STORAGE, JSON.stringify(all));
  } catch {
    // ignore storage errors
  }
}

export function clearReadingProgress(chapterId: string): void {
  if (typeof window === "undefined") return;
  try {
    const all = getAllReadingProgress();
    delete all[chapterId];
    localStorage.setItem(PROGRESS_STORAGE, JSON.stringify(all));
  } catch {
    // ignore
  }
}

export function getStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  const val = localStorage.getItem(LOCALE_STORAGE);
  if (val === "es" || val === "en" || val === "pt") return val;
  return null;
}

export function setStoredLocale(locale: Locale): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(LOCALE_STORAGE, locale);
}
