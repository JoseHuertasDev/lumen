import JSZip from "jszip";
import {
  AGE_GROUP_META,
  NARRATIVE_STYLE_META,
  type AdaptedChapter,
  type StoryPage,
} from "@/types/book";

export interface EpubAsset {
  data: Uint8Array;
  mimeType: string;
}

export type EpubAssetResolver = (url: string) => Promise<EpubAsset | null>;

export interface GenerateEpubOptions {
  /**
   * Optional resolver for non-data URLs (e.g. `/illustrations/...`).
   * Defaults to browser `fetch()` when available.
   */
  fetchAsset?: EpubAssetResolver;
  /**
   * Optional timestamp for `dcterms:modified` (useful for deterministic builds/tests).
   */
  modifiedAt?: Date | string;
}

interface EmbeddedImage {
  id: string;
  href: string; // Relative to OEBPS/, e.g. "images/page-1.svg"
  mimeType: string;
  data: Uint8Array;
  isCover: boolean;
}

interface SpineEntry {
  id: string;
  href: string;
  title: string;
  landmarkType?: "cover" | "bodymatter" | "glossary";
}

const MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
};

const EXT_TO_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
};

/**
 * Removes control characters disallowed by the XML 1.0 specification
 * (as well as lone UTF-16 surrogates) so EPUB validators and strict readers
 * such as Apple Books and Calibre never reject the XHTML/OPF/NCX documents.
 */
export function stripInvalidXmlChars(input: string): string {
  const str = String(input ?? "");
  let result = "";
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);

    // Handle UTF-16 surrogate pairs cleanly
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = i + 1 < str.length ? str.charCodeAt(i + 1) : 0;
      if (next >= 0xdc00 && next <= 0xdfff) {
        result += str[i] + str[i + 1];
        i += 1;
      }
      // Drop lone high surrogate
      continue;
    }
    if (code >= 0xdc00 && code <= 0xdfff) {
      // Drop lone low surrogate
      continue;
    }

    const isValid =
      code === 0x09 ||
      code === 0x0a ||
      code === 0x0d ||
      (code >= 0x20 && code <= 0xd7ff) ||
      (code >= 0xe000 && code <= 0xfffd);

    if (isValid) {
      result += str[i];
    }
  }
  return result;
}

/**
 * Escapes all XML 1.0 special characters (`&`, `<`, `>`, `"`, `'`) after
 * stripping invalid XML control characters.
 */
export function escapeXml(input: string): string {
  return stripInvalidXmlChars(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Builds a clean, filesystem-safe `.epub` filename for an adapted chapter.
 */
export function buildEpubFilename(chapter: AdaptedChapter): string {
  const bookSlug = slugify(chapter.bookTitle || "");
  const chapterSlug = slugify(chapter.chapterTitle || "");
  const ageSlug = slugify(chapter.ageGroup || "");

  const parts = [bookSlug, chapterSlug, ageSlug].filter(Boolean);
  const combined = parts.join("-").slice(0, 96).replace(/-+$/, "");
  return `${combined || "lumen-capitulo"}.epub`;
}

function buildBookIdentifier(chapter: AdaptedChapter): string {
  const raw = (chapter.id || "").trim();
  const safeId = raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._:-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (safeId) {
    return `urn:lumen:${safeId}`;
  }

  const fallback = slugify(
    `${chapter.bookTitle}-${chapter.chapterTitle}-${chapter.ageGroup}`
  );
  return `urn:lumen:${fallback || "chapter"}`;
}

function formatDctermsModified(input?: Date | string): string {
  const parsed =
    input instanceof Date
      ? input
      : typeof input === "string" && input.trim()
        ? new Date(input)
        : new Date();
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  // EPUB 3 requires exact CCYY-MM-DDThh:mm:ssZ (UTC, no milliseconds)
  return date.toISOString().replace(/\.\d{3}Z$/, "Z");
}

function normalizeMimeType(mime?: string | null): string | null {
  if (!mime) return null;
  const cleaned = mime.split(";")[0].trim().toLowerCase();
  if (cleaned === "image/jpg") return "image/jpeg";
  if (cleaned in MIME_TO_EXT) return cleaned;
  return null;
}

function inferMimeFromUrl(url: string): string | null {
  const withoutQuery = url.split(/[?#]/)[0];
  const extMatch = withoutQuery.match(/\.([a-z0-9]+)$/i);
  if (!extMatch) return null;
  return EXT_TO_MIME[extMatch[1].toLowerCase()] ?? null;
}

function inferMimeFromBytes(data: Uint8Array): string | null {
  if (data.length >= 4) {
    // PNG: 89 50 4E 47
    if (
      data[0] === 0x89 &&
      data[1] === 0x50 &&
      data[2] === 0x4e &&
      data[3] === 0x47
    ) {
      return "image/png";
    }
    // JPEG: FF D8 FF
    if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) {
      return "image/jpeg";
    }
    // GIF: GIF8
    if (
      data[0] === 0x47 &&
      data[1] === 0x49 &&
      data[2] === 0x46 &&
      data[3] === 0x38
    ) {
      return "image/gif";
    }
  }
  if (data.length >= 12) {
    // WEBP: RIFF....WEBP
    if (
      data[0] === 0x52 &&
      data[1] === 0x49 &&
      data[2] === 0x46 &&
      data[3] === 0x46 &&
      data[8] === 0x57 &&
      data[9] === 0x45 &&
      data[10] === 0x42 &&
      data[11] === 0x50
    ) {
      return "image/webp";
    }
  }
  try {
    const head = new TextDecoder("utf-8", { fatal: false })
      .decode(data.slice(0, 512))
      .trimStart();
    if (head.includes("<svg")) {
      return "image/svg+xml";
    }
  } catch {
    // Ignore decode failures
  }
  return null;
}

function decodeBase64ToBytes(base64: string): Uint8Array {
  const cleaned = base64.replace(/\s+/g, "");
  if (typeof atob === "function") {
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  // Node fallback if atob is unavailable
  return Uint8Array.from(Buffer.from(cleaned, "base64"));
}

function parseDataUrl(url: string): EpubAsset | null {
  const commaIdx = url.indexOf(",");
  if (commaIdx === -1) return null;

  const header = url.slice(5, commaIdx); // strip leading "data:"
  const payload = url.slice(commaIdx + 1);
  const parts = header.split(";").map((part) => part.trim());

  const isBase64 = parts.some((part) => part.toLowerCase() === "base64");
  const rawMime = parts[0] && !parts[0].includes("=") ? parts[0] : "";
  let mimeType = normalizeMimeType(rawMime);

  let data: Uint8Array;
  try {
    if (isBase64) {
      data = decodeBase64ToBytes(payload);
    } else {
      let text = payload;
      try {
        text = decodeURIComponent(payload);
      } catch {
        // Keep raw UTF-8 text if it isn't percent-encoded
      }
      data = new TextEncoder().encode(text);
    }
  } catch {
    return null;
  }

  if (data.length === 0) return null;

  if (!mimeType) {
    mimeType = inferMimeFromBytes(data);
  }
  if (!mimeType) return null;

  return { data, mimeType };
}

async function resolveImageAsset(
  url: string,
  fetchAsset?: EpubAssetResolver
): Promise<EpubAsset | null> {
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (/^data:/i.test(trimmed)) {
    return parseDataUrl(trimmed);
  }

  try {
    if (fetchAsset) {
      const resolved = await fetchAsset(trimmed);
      if (!resolved || resolved.data.length === 0) return null;
      const mimeType =
        normalizeMimeType(resolved.mimeType) ??
        inferMimeFromUrl(trimmed) ??
        inferMimeFromBytes(resolved.data);
      if (!mimeType) return null;
      return { data: resolved.data, mimeType };
    }

    if (typeof fetch !== "function") {
      return null;
    }

    const response = await fetch(trimmed);
    if (!response.ok) return null;

    const buffer = await response.arrayBuffer();
    const data = new Uint8Array(buffer);
    if (data.length === 0) return null;

    const mimeType =
      normalizeMimeType(response.headers.get("content-type")) ??
      inferMimeFromUrl(trimmed) ??
      inferMimeFromBytes(data);
    if (!mimeType) return null;

    return { data, mimeType };
  } catch {
    return null;
  }
}

function buildContainerXml(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>
`;
}

function buildStylesCss(): string {
  return `/* Lumen EPUB 3 Stylesheet — e-reader safe across Light, Sepia, and Dark modes */

body {
  font-family: Georgia, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif;
  line-height: 1.65;
  margin: 0;
  padding: 0.75em 0.9em;
}

h1, h2, h3 {
  font-family: Georgia, "Iowan Old Style", "Palatino Linotype", serif;
  line-height: 1.25;
  margin-top: 0;
  font-weight: 700;
}

p {
  margin: 0 0 0.95em 0;
  text-align: left;
  orphans: 2;
  widows: 2;
}

.eyebrow {
  font-family: system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.75em;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b54e35;
  margin-bottom: 0.4em;
}

/* Cover Page */
.cover-page {
  text-align: center;
  padding-top: 0.5em;
}

.cover-title {
  font-size: 1.9em;
  margin: 0.25em 0 0.2em 0;
}

.cover-chapter {
  font-size: 1.2em;
  font-weight: 600;
  margin: 0 0 0.45em 0;
}

.cover-author {
  font-family: system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.9em;
  opacity: 0.8;
  margin: 0 0 1em 0;
}

.cover-badges {
  margin: 0.6em 0 1.2em 0;
  font-family: system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.82em;
}

.badge {
  display: inline-block;
  border: 1px solid rgba(181, 78, 53, 0.35);
  background-color: rgba(226, 166, 59, 0.14);
  border-radius: 999px;
  padding: 0.25em 0.75em;
  margin: 0.2em 0.25em;
  font-weight: 600;
}

.cover-figure {
  margin: 1.2em auto;
  padding: 0.4em;
  border: 1px solid rgba(128, 112, 92, 0.3);
  border-radius: 10px;
  background-color: rgba(226, 166, 59, 0.06);
  max-width: 96%;
  break-inside: avoid;
  page-break-inside: avoid;
}

.cover-figure img {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 0 auto;
  border-radius: 6px;
}

.cover-summary {
  text-align: left;
  font-size: 1em;
  line-height: 1.6;
  margin: 1.2em auto 1.4em auto;
  padding: 0.9em 1.05em;
  border-left: 4px solid #b54e35;
  background-color: rgba(181, 78, 53, 0.08);
  border-radius: 0 8px 8px 0;
}

.cover-footer {
  font-family: system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.78em;
  letter-spacing: 0.05em;
  opacity: 0.7;
  margin-top: 1.6em;
  padding-top: 0.8em;
  border-top: 1px solid rgba(128, 112, 92, 0.28);
}

/* Story Pages */
.page-header {
  margin-bottom: 1em;
  padding-bottom: 0.55em;
  border-bottom: 1px solid rgba(128, 112, 92, 0.28);
}

.page-meta {
  font-family: system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.78em;
  margin-bottom: 0.45em;
}

.page-number {
  font-weight: 700;
  opacity: 0.78;
  margin-right: 0.6em;
}

.concept-pill {
  display: inline-block;
  padding: 0.18em 0.65em;
  border-radius: 999px;
  border: 1px solid rgba(95, 122, 90, 0.45);
  background-color: rgba(95, 122, 90, 0.14);
  font-weight: 600;
}

.page-heading {
  font-size: 1.55em;
  margin: 0.3em 0 0 0;
}

.page-figure {
  margin: 1.1em 0 1.3em 0;
  padding: 0.45em;
  border: 1px solid rgba(128, 112, 92, 0.3);
  border-radius: 10px;
  background-color: rgba(128, 112, 92, 0.06);
  text-align: center;
  break-inside: avoid;
  page-break-inside: avoid;
}

.page-figure img {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 0 auto;
  border-radius: 6px;
}

.page-figure figcaption {
  font-size: 0.86em;
  font-style: italic;
  opacity: 0.82;
  margin-top: 0.55em;
  padding: 0 0.35em;
  line-height: 1.45;
}

.story-body p {
  font-size: 1.03em;
  line-height: 1.7;
}

.did-you-know {
  margin-top: 1.35em;
  padding: 0.9em 1.05em;
  border: 1px solid rgba(95, 122, 90, 0.38);
  border-left: 4px solid #5f7a5a;
  border-radius: 8px;
  background-color: rgba(95, 122, 90, 0.12);
  break-inside: avoid;
  page-break-inside: avoid;
}

.did-you-know-label {
  font-family: system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #4c6b48;
  margin: 0 0 0.35em 0;
}

.did-you-know p:last-child {
  margin-bottom: 0;
}

/* Glossary */
.glossary-list {
  margin: 1.2em 0 0 0;
  padding: 0;
}

.glossary-term {
  font-family: Georgia, "Iowan Old Style", serif;
  font-size: 1.12em;
  font-weight: 700;
  text-transform: capitalize;
  margin: 1.1em 0 0.25em 0;
  padding: 0.35em 0 0.15em 0.7em;
  border-left: 4px solid #d4922a;
  break-after: avoid;
  page-break-after: avoid;
}

.glossary-def {
  margin: 0 0 0.8em 0;
  padding: 0.2em 0 0.55em 0.9em;
  border-left: 4px solid rgba(212, 146, 42, 0.35);
}

.glossary-example {
  font-size: 0.9em;
  font-style: italic;
  opacity: 0.85;
  margin-top: 0.35em;
  margin-bottom: 0;
}

/* Questions & Family Discussion */
.quiz-intro {
  font-family: system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-size: 0.9em;
  opacity: 0.82;
  margin-bottom: 1.2em;
}

.question-card {
  margin-bottom: 1.15em;
  padding: 0.85em 1em;
  border: 1px solid rgba(128, 112, 92, 0.3);
  border-radius: 10px;
  background-color: rgba(226, 166, 59, 0.06);
  break-inside: avoid;
  page-break-inside: avoid;
}

.question-prompt {
  font-size: 1.05em;
  margin: 0 0 0.6em 0;
}

.options-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.options-list li {
  margin: 0.38em 0;
  padding: 0.38em 0.6em;
  border: 1px solid rgba(128, 112, 92, 0.24);
  border-radius: 6px;
  line-height: 1.45;
}

.option-letter {
  font-family: system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif;
  font-weight: 700;
  color: #b54e35;
  margin-right: 0.35em;
}

.answers-section {
  margin-top: 2em;
  padding-top: 1.2em;
  border-top: 2px dashed rgba(128, 112, 92, 0.4);
  break-before: page;
  page-break-before: always;
}

.answer-card {
  margin-bottom: 0.95em;
  padding: 0.75em 0.95em;
  border-left: 4px solid #5f7a5a;
  background-color: rgba(95, 122, 90, 0.1);
  border-radius: 0 8px 8px 0;
  break-inside: avoid;
  page-break-inside: avoid;
}

.answer-key {
  font-weight: 700;
  margin-bottom: 0.3em;
}

.answer-explanation {
  margin-bottom: 0;
  font-size: 0.95em;
}

.family-card {
  margin-top: 1.6em;
  padding: 1em 1.15em;
  border: 1px solid rgba(63, 100, 120, 0.35);
  border-left: 4px solid #3f6478;
  border-radius: 10px;
  background-color: rgba(63, 100, 120, 0.1);
  break-inside: avoid;
  page-break-inside: avoid;
}

.family-card .eyebrow {
  color: #3f6478;
}

.family-quote {
  font-size: 1.08em;
  font-style: italic;
  line-height: 1.6;
  margin: 0.4em 0 0 0;
}

/* Navigation Document */
.toc-list {
  margin: 1em 0;
  padding-left: 1.3em;
}

.toc-list li {
  margin: 0.45em 0;
}

.toc-list a {
  text-decoration: none;
  color: inherit;
  border-bottom: 1px dotted rgba(181, 78, 53, 0.55);
}
`;
}

function wrapXhtml(title: string, bodyContent: string, bodyClass?: string): string {
  const classAttr = bodyClass ? ` class="${escapeXml(bodyClass)}"` : "";
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="es" lang="es">
<head>
  <meta charset="utf-8"/>
  <title>${escapeXml(title)}</title>
  <link rel="stylesheet" type="text/css" href="styles.css"/>
</head>
<body${classAttr}>
${bodyContent}
</body>
</html>
`;
}

function buildCoverXhtml(
  chapter: AdaptedChapter,
  coverImage: EmbeddedImage | null,
  coverCaption: string
): string {
  const ageMeta = AGE_GROUP_META[chapter.ageGroup];
  const narrativeMeta = NARRATIVE_STYLE_META[chapter.narrativeStyle];
  const authorDisplay = chapter.author?.trim() || "Lumen";
  const readingMinutes = Number.isFinite(chapter.readingMinutes) && chapter.readingMinutes > 0
    ? `${chapter.readingMinutes} min de lectura`
    : null;

  const badges: string[] = [
    `${ageMeta.emoji} ${ageMeta.badge} (${ageMeta.label})`,
  ];
  if (readingMinutes) {
    badges.push(`⏱ ${readingMinutes}`);
  }
  if (narrativeMeta) {
    badges.push(`${narrativeMeta.emoji} ${narrativeMeta.label}`);
  }

  const coverFigureHtml = coverImage
    ? `    <figure class="cover-figure">
      <img src="${escapeXml(coverImage.href)}" alt="${escapeXml(coverCaption || chapter.chapterTitle)}"/>
    </figure>`
    : "";

  const summaryHtml = chapter.summary?.trim()
    ? `    <p class="cover-summary">${escapeXml(chapter.summary)}</p>`
    : "";

  const body = `  <section epub:type="cover" class="cover-page">
    <p class="eyebrow">Lumen · Lectura científica ilustrada</p>
    <h1 class="cover-title">${escapeXml(chapter.bookTitle)}</h1>
    <p class="cover-chapter">${escapeXml(chapter.chapterTitle)}</p>
    <p class="cover-author">Basado en ${escapeXml(authorDisplay)}</p>
    <div class="cover-badges">
${badges.map((b) => `      <span class="badge">${escapeXml(b)}</span>`).join("\n")}
    </div>
${coverFigureHtml}
${summaryHtml}
    <p class="cover-footer">Adaptado con Lumen</p>
  </section>`;

  return wrapXhtml(`${chapter.bookTitle} — ${chapter.chapterTitle}`, body);
}

function buildPageXhtml(
  page: StoryPage,
  totalPages: number,
  image: EmbeddedImage | null
): string {
  const caption = page.illustrationCaption?.trim() || "";
  const figureHtml = image
    ? `    <figure class="page-figure">
      <img src="${escapeXml(image.href)}" alt="${escapeXml(caption || page.heading)}"/>${
        caption ? `\n      <figcaption>${escapeXml(caption)}</figcaption>` : ""
      }
    </figure>`
    : "";

  const paragraphsHtml = page.paragraphs
    .filter((p) => p && p.trim().length > 0)
    .map((p) => `      <p>${escapeXml(p)}</p>`)
    .join("\n");

  const didYouKnowHtml = page.didYouKnow?.trim()
    ? `\n    <aside class="did-you-know" epub:type="sidebar">
      <p class="did-you-know-label">¿Sabías qué?</p>
      <p>${escapeXml(page.didYouKnow)}</p>
    </aside>`
    : "";

  const conceptHtml = page.scientificConcept?.trim()
    ? `        <span class="concept-pill">Idea científica: ${escapeXml(page.scientificConcept)}</span>`
    : "";

  const body = `  <section epub:type="chapter">
    <header class="page-header">
      <div class="page-meta">
        <span class="page-number">Página ${page.pageNumber} de ${totalPages}</span>
${conceptHtml}
      </div>
      <h1 class="page-heading">${escapeXml(page.heading)}</h1>
    </header>
${figureHtml}
    <div class="story-body">
${paragraphsHtml}
    </div>${didYouKnowHtml}
  </section>`;

  return wrapXhtml(`Página ${page.pageNumber}: ${page.heading}`, body);
}

function buildGlossaryXhtml(chapter: AdaptedChapter): string {
  const itemsHtml = chapter.glossary
    .map((item) => {
      const termLabel = item.emoji?.trim()
        ? `${item.emoji.trim()} ${item.term}`
        : item.term;
      const exampleHtml = item.example?.trim()
        ? `\n        <p class="glossary-example"><strong>Ejemplo:</strong> ${escapeXml(item.example)}</p>`
        : "";
      return `      <dt class="glossary-term">${escapeXml(termLabel)}</dt>
      <dd class="glossary-def">
        <p>${escapeXml(item.simpleDefinition)}</p>${exampleHtml}
      </dd>`;
    })
    .join("\n");

  const body = `  <section epub:type="glossary">
    <p class="eyebrow">Diccionario del capítulo</p>
    <h1>Glosario científico</h1>
    <dl class="glossary-list">
${itemsHtml}
    </dl>
  </section>`;

  return wrapXhtml("Glosario científico", body);
}

function indexToOptionLetter(index: number): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (index >= 0 && index < alphabet.length) {
    return alphabet[index];
  }
  return String(index + 1);
}

function buildQuestionsXhtml(chapter: AdaptedChapter): string {
  const hasQuestions = chapter.questions.length > 0;
  const hasFamily = Boolean(chapter.familyDiscussion?.trim());

  const sections: string[] = [];

  if (hasQuestions) {
    const questionCards = chapter.questions
      .map((q, qIdx) => {
        const optionsHtml = q.options
          .map(
            (opt, optIdx) =>
              `          <li><span class="option-letter">${indexToOptionLetter(optIdx)})</span> ${escapeXml(opt)}</li>`
          )
          .join("\n");

        return `      <div class="question-card">
        <h2 class="question-prompt">${qIdx + 1}. ${escapeXml(q.question)}</h2>
        <ol class="options-list">
${optionsHtml}
        </ol>
      </div>`;
      })
      .join("\n");

    sections.push(`  <section class="quiz-section">
    <p class="eyebrow">Desafío de pequeños científicos</p>
    <h1>Preguntas curiosas</h1>
    <p class="quiz-intro">Pensá tu respuesta antes de pasar a la sección de soluciones.</p>
${questionCards}
  </section>`);

    const answerCards = chapter.questions
      .map((q, qIdx) => {
        const correctLetter = indexToOptionLetter(q.correctIndex);
        const correctOption = q.options[q.correctIndex] ?? "";
        const optionSuffix = correctOption ? ` — ${escapeXml(correctOption)}` : "";
        return `      <div class="answer-card">
        <p class="answer-key">Pregunta ${qIdx + 1}: Opción ${correctLetter}${optionSuffix}</p>
        <p class="answer-explanation">${escapeXml(q.explanation)}</p>
      </div>`;
      })
      .join("\n");

    sections.push(`  <section class="answers-section">
    <p class="eyebrow">Soluciones</p>
    <h2>Respuestas y explicaciones</h2>
${answerCards}
  </section>`);
  }

  if (hasFamily) {
    const headingTag = hasQuestions ? "h2" : "h1";
    sections.push(`  <section class="family-card">
    <p class="eyebrow">Para charlar en familia</p>
    <${headingTag}>Conversación en familia</${headingTag}>
    <p class="family-quote">“${escapeXml(chapter.familyDiscussion)}”</p>
  </section>`);
  }

  const pageTitle = hasQuestions
    ? "Preguntas curiosas y charla en familia"
    : "Para charlar en familia";

  return wrapXhtml(pageTitle, sections.join("\n\n"));
}

function buildNavXhtml(chapter: AdaptedChapter, spine: SpineEntry[]): string {
  const tocItems = spine
    .map(
      (entry) =>
        `      <li><a href="${escapeXml(entry.href)}">${escapeXml(entry.title)}</a></li>`
    )
    .join("\n");

  const landmarks = spine.filter((entry) => entry.landmarkType);
  const landmarksHtml =
    landmarks.length > 0
      ? `\n  <nav epub:type="landmarks" id="landmarks" hidden="">
    <h2>Puntos de referencia</h2>
    <ol>
${landmarks
  .map(
    (entry) =>
      `      <li><a epub:type="${entry.landmarkType}" href="${escapeXml(entry.href)}">${escapeXml(entry.title)}</a></li>`
  )
  .join("\n")}
    </ol>
  </nav>`
      : "";

  const body = `  <p class="eyebrow">${escapeXml(chapter.bookTitle)}</p>
  <nav epub:type="toc" id="toc">
    <h1>Índice</h1>
    <ol class="toc-list">
${tocItems}
    </ol>
  </nav>${landmarksHtml}`;

  return wrapXhtml("Índice", body);
}

function buildTocNcx(
  chapter: AdaptedChapter,
  bookId: string,
  spine: SpineEntry[]
): string {
  const fullTitle = `${chapter.bookTitle} — ${chapter.chapterTitle}`;
  const author = chapter.author?.trim() || "Lumen";

  const navPoints = spine
    .map(
      (entry, index) => `    <navPoint id="navPoint-${index + 1}" playOrder="${index + 1}">
      <navLabel>
        <text>${escapeXml(entry.title)}</text>
      </navLabel>
      <content src="${escapeXml(entry.href)}"/>
    </navPoint>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1" xml:lang="es">
  <head>
    <meta name="dtb:uid" content="${escapeXml(bookId)}"/>
    <meta name="dtb:depth" content="1"/>
    <meta name="dtb:totalPageCount" content="0"/>
    <meta name="dtb:maxPageNumber" content="0"/>
  </head>
  <docTitle>
    <text>${escapeXml(fullTitle)}</text>
  </docTitle>
  <docAuthor>
    <text>${escapeXml(author)}</text>
  </docAuthor>
  <navMap>
${navPoints}
  </navMap>
</ncx>
`;
}

function buildContentOpf(params: {
  chapter: AdaptedChapter;
  bookId: string;
  modifiedIso: string;
  spine: SpineEntry[];
  images: EmbeddedImage[];
  coverImage: EmbeddedImage | null;
}): string {
  const { chapter, bookId, modifiedIso, spine, images, coverImage } = params;
  const ageMeta = AGE_GROUP_META[chapter.ageGroup];
  const fullTitle = `${chapter.bookTitle} — ${chapter.chapterTitle}`;
  const author = chapter.author?.trim() || "Lumen";
  const subject = `${ageMeta.label} · ${ageMeta.badge}`;

  const metadataLines = [
    `    <dc:identifier id="bookid">${escapeXml(bookId)}</dc:identifier>`,
    `    <dc:title>${escapeXml(fullTitle)}</dc:title>`,
    `    <dc:creator>${escapeXml(author)}</dc:creator>`,
    `    <dc:language>es</dc:language>`,
  ];

  if (chapter.summary?.trim()) {
    metadataLines.push(
      `    <dc:description>${escapeXml(chapter.summary)}</dc:description>`
    );
  }

  metadataLines.push(
    `    <dc:subject>${escapeXml(subject)}</dc:subject>`,
    `    <dc:publisher>Lumen</dc:publisher>`,
    `    <meta property="dcterms:modified">${escapeXml(modifiedIso)}</meta>`
  );

  if (coverImage) {
    metadataLines.push(
      `    <meta name="cover" content="${escapeXml(coverImage.id)}"/>`
    );
  }

  const manifestLines = [
    `    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,
    `    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,
    `    <item id="styles" href="styles.css" media-type="text/css"/>`,
    ...spine.map(
      (entry) =>
        `    <item id="${escapeXml(entry.id)}" href="${escapeXml(entry.href)}" media-type="application/xhtml+xml"/>`
    ),
    ...images.map((img) => {
      const propsAttr = img.isCover ? ` properties="cover-image"` : "";
      return `    <item id="${escapeXml(img.id)}" href="${escapeXml(img.href)}" media-type="${escapeXml(img.mimeType)}"${propsAttr}/>`;
    }),
  ];

  const spineLines = spine.map(
    (entry) => `    <itemref idref="${escapeXml(entry.id)}"/>`
  );

  const firstContentEntry = spine.find((entry) => entry.id.startsWith("page-"));
  const guideLines = [
    `    <reference type="cover" title="Portada" href="cover.xhtml"/>`,
  ];
  if (firstContentEntry) {
    guideLines.push(
      `    <reference type="text" title="Inicio" href="${escapeXml(firstContentEntry.href)}"/>`
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="es">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
${metadataLines.join("\n")}
  </metadata>
  <manifest>
${manifestLines.join("\n")}
  </manifest>
  <spine toc="ncx">
${spineLines.join("\n")}
  </spine>
  <guide>
${guideLines.join("\n")}
  </guide>
</package>
`;
}

async function buildEpubZip(
  chapter: AdaptedChapter,
  options?: GenerateEpubOptions
): Promise<JSZip> {
  const zip = new JSZip();

  // 1. `mimetype` MUST be the very first entry, stored uncompressed with no trailing newline.
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" });

  // 2. META-INF/container.xml
  zip.file("META-INF/container.xml", buildContainerXml());

  // 3. Resolve & deduplicate page illustrations
  const urlToImage = new Map<string, EmbeddedImage>();
  const pageImages = new Map<number, EmbeddedImage>();
  const images: EmbeddedImage[] = [];
  let coverImage: EmbeddedImage | null = null;
  let coverCaption = "";

  for (let i = 0; i < chapter.pages.length; i += 1) {
    const page = chapter.pages[i];
    const url = page.illustrationUrl?.trim();
    if (!url) continue;

    let embedded = urlToImage.get(url) ?? null;
    if (!embedded) {
      const asset = await resolveImageAsset(url, options?.fetchAsset);
      if (asset) {
        const ext = MIME_TO_EXT[asset.mimeType] ?? "bin";
        const imgIndex = images.length + 1;
        const isFirst: boolean = coverImage === null;
        embedded = {
          id: `img-${imgIndex}`,
          href: `images/illustration-${imgIndex}.${ext}`,
          mimeType: asset.mimeType,
          data: asset.data,
          isCover: isFirst,
        };
        urlToImage.set(url, embedded);
        images.push(embedded);
        if (isFirst) {
          coverImage = embedded;
          coverCaption = page.illustrationCaption || page.heading;
        }
      }
    }

    if (embedded) {
      pageImages.set(i, embedded);
    }
  }

  // 4. Build logical reading spine
  const spine: SpineEntry[] = [
    {
      id: "cover",
      href: "cover.xhtml",
      title: "Portada",
      landmarkType: "cover",
    },
  ];

  chapter.pages.forEach((page, idx) => {
    spine.push({
      id: `page-${idx + 1}`,
      href: `page-${idx + 1}.xhtml`,
      title: `Página ${page.pageNumber}: ${page.heading}`,
      landmarkType: idx === 0 ? "bodymatter" : undefined,
    });
  });

  const hasGlossary = chapter.glossary.length > 0;
  if (hasGlossary) {
    spine.push({
      id: "glossary",
      href: "glossary.xhtml",
      title: "Glosario científico",
      landmarkType: "glossary",
    });
  }

  const hasQuestionsSection =
    chapter.questions.length > 0 || Boolean(chapter.familyDiscussion?.trim());
  if (hasQuestionsSection) {
    spine.push({
      id: "questions",
      href: "questions.xhtml",
      title:
        chapter.questions.length > 0
          ? "Preguntas curiosas y charla en familia"
          : "Para charlar en familia",
    });
  }

  // 5. Write OEBPS package files
  const bookId = buildBookIdentifier(chapter);
  const modifiedIso = formatDctermsModified(
    options?.modifiedAt ?? chapter.createdAt
  );

  zip.file(
    "OEBPS/content.opf",
    buildContentOpf({
      chapter,
      bookId,
      modifiedIso,
      spine,
      images,
      coverImage,
    })
  );
  zip.file("OEBPS/nav.xhtml", buildNavXhtml(chapter, spine));
  zip.file("OEBPS/toc.ncx", buildTocNcx(chapter, bookId, spine));
  zip.file("OEBPS/styles.css", buildStylesCss());
  zip.file("OEBPS/cover.xhtml", buildCoverXhtml(chapter, coverImage, coverCaption));

  chapter.pages.forEach((page, idx) => {
    const img = pageImages.get(idx) ?? null;
    zip.file(
      `OEBPS/page-${idx + 1}.xhtml`,
      buildPageXhtml(page, chapter.pages.length, img)
    );
  });

  if (hasGlossary) {
    zip.file("OEBPS/glossary.xhtml", buildGlossaryXhtml(chapter));
  }

  if (hasQuestionsSection) {
    zip.file("OEBPS/questions.xhtml", buildQuestionsXhtml(chapter));
  }

  for (const img of images) {
    zip.file(`OEBPS/${img.href}`, img.data, { binary: true });
  }

  return zip;
}

/**
 * Generates a standards-compliant EPUB 3.0 (with EPUB 2 NCX compatibility) Blob
 * for an adapted Lumen chapter directly in the browser or Node.
 */
export async function generateChapterEpub(
  chapter: AdaptedChapter,
  options?: GenerateEpubOptions
): Promise<Blob> {
  const zip = await buildEpubZip(chapter, options);
  return zip.generateAsync({
    type: "blob",
    mimeType: "application/epub+zip",
    compression: "DEFLATE",
    compressionOptions: { level: 9 },
  });
}

/**
 * Generates the chapter EPUB and triggers a browser file download.
 */
export async function downloadChapterEpub(
  chapter: AdaptedChapter,
  options?: GenerateEpubOptions
): Promise<void> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new Error("La descarga de EPUB solo está disponible en el navegador.");
  }

  const blob = await generateChapterEpub(chapter, options);
  const filename = buildEpubFilename(chapter);
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  link.rel = "noopener";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Delay revoking the object URL so Safari/Firefox finish initiating the download.
  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1500);
}
