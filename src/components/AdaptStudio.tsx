"use client";

import React, { useState, useRef } from "react";
import {
  FileUp,
  FileText,
  Sparkles,
  Loader2,
  BookOpen,
  Wand2,
  KeyRound,
  Check,
  AlertCircle,
  Terminal,
} from "lucide-react";
import {
  AGE_GROUP_META,
  ART_STYLE_META,
  CHAPTER_LENGTH_META,
  MAX_SOURCE_CHARS,
  NARRATIVE_STYLE_META,
  type AdaptedChapter,
  type AgeGroup,
  type AiProvider,
  type ArtStyle,
  type ChapterLength,
  type ExtractedSection,
  type NarrativeStyle,
} from "@/types/book";
import { DARWIN_BEAGLE_EXCERPT } from "@/data/demoBooks";

interface AdaptStudioProps {
  provider: AiProvider;
  hasAgyCli: boolean;
  apiKey: string;
  hasServerKey: boolean;
  onOpenApiKeyModal: () => void;
  onChapterCreated: (chapter: AdaptedChapter, autoIllustrate: boolean) => void;
}

export function AdaptStudio({
  provider,
  hasAgyCli,
  apiKey,
  hasServerKey,
  onOpenApiKeyModal,
  onChapterCreated,
}: AdaptStudioProps) {
  const [inputMode, setInputMode] = useState<"paste" | "upload">("paste");
  const [bookTitle, setBookTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [chapterTitle, setChapterTitle] = useState("");
  const [sourceText, setSourceText] = useState("");

  const [ageGroup, setAgeGroup] = useState<AgeGroup>("8-10");
  const [narrativeStyle, setNarrativeStyle] = useState<NarrativeStyle>("cuento");
  const [artStyle, setArtStyle] = useState<ArtStyle>("acuarela");
  const [chapterLength, setChapterLength] = useState<ChapterLength>("completo");
  const [autoIllustrate, setAutoIllustrate] = useState(true);

  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedSections, setExtractedSections] = useState<ExtractedSection[]>(
    []
  );
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>("");

  const [isAdapting, setIsAdapting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isEngineReady =
    provider === "agy" ? hasAgyCli : Boolean(apiKey.trim() || hasServerKey);

  const handleLoadDarwinSample = () => {
    setInputMode("paste");
    setBookTitle("El viaje del Beagle");
    setAuthor("Charles Darwin (1839)");
    setChapterTitle("Capítulo 1: Santiago, Cabo Verde y Bahía");
    setSourceText(DARWIN_BEAGLE_EXCERPT);
    setError(null);
  };

  const handleFileChange = async (file: File | null) => {
    if (!file) return;
    setError(null);
    setIsExtracting(true);
    setUploadedFileName(file.name);
    setExtractedSections([]);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/extract", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "No se pudo leer el archivo.");
      }

      const sections = (data.sections || []) as ExtractedSection[];
      setExtractedSections(sections);
      if (data.suggestedTitle && !bookTitle) {
        setBookTitle(data.suggestedTitle);
      }
      if (sections.length > 0) {
        setSelectedSectionId(sections[0].id);
        setChapterTitle(sections[0].title);
        setSourceText(sections[0].text);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al procesar el archivo."
      );
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSelectSection = (sec: ExtractedSection) => {
    setSelectedSectionId(sec.id);
    setChapterTitle(sec.title);
    setSourceText(sec.text);
  };

  const handleAdapt = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isEngineReady) {
      onOpenApiKeyModal();
      return;
    }

    if (sourceText.trim().length < 80) {
      setError(
        "Pegá o cargá al menos un par de párrafos del libro (mínimo 80 caracteres)."
      );
      return;
    }

    setIsAdapting(true);
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (provider === "gemini" && apiKey.trim()) {
        headers["x-gemini-api-key"] = apiKey.trim();
      }

      const res = await fetch("/api/adapt", {
        method: "POST",
        headers,
        body: JSON.stringify({
          provider,
          bookTitle: bookTitle.trim() || "Libro de Ciencia",
          author: author.trim(),
          chapterTitle: chapterTitle.trim() || "Capítulo 1",
          sourceText: sourceText.trim(),
          ageGroup,
          narrativeStyle,
          artStyle,
          chapterLength,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al adaptar el capítulo.");
      }

      onChapterCreated(data.chapter as AdaptedChapter, autoIllustrate);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error inesperado al adaptar."
      );
    } finally {
      setIsAdapting(false);
    }
  };

  const wordCount = sourceText.trim()
    ? sourceText.trim().split(/\s+/).length
    : 0;
  const charCount = sourceText.length;
  const exceedsLimit = charCount > MAX_SOURCE_CHARS;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lumen-soft px-3 py-1 text-xs font-semibold text-ink">
            <Sparkles className="h-3.5 w-3.5 text-terracotta" />
            Estudio de adaptación editorial
          </span>
          <h1 className="font-storybook mt-2.5 text-balance text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl">
            Transformá un capítulo científico en libro infantil
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
            Subí un PDF o EPUB, o pegá el texto de cualquier libro de ciencia
            para adultos. Elegí la edad y creamos páginas ilustradas, glosario
            interactivo y preguntas curiosas.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadDarwinSample}
          className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-lumen-soft/65 px-4 py-2.5 text-xs font-semibold text-ink shadow-[var(--shadow-paper)] transition hover:bg-lumen-soft"
        >
          <BookOpen className="h-4 w-4 text-terracotta" />
          Cargar texto de “El viaje del Beagle” (Darwin, Cap. 1)
        </button>
      </div>

      {provider === "agy" && hasAgyCli ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] border border-sage/25 bg-sage-soft p-4">
          <div className="flex items-start gap-3">
            <Terminal className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
            <div className="text-sm text-sage-deep">
              <strong>Motor activo: Antigravity CLI (agy)</strong> — sin API
              key. Usa tu sesión local para adaptar texto y generar
              ilustraciones.
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="rounded-xl border border-sage/30 bg-page px-3.5 py-1.5 text-xs font-semibold text-sage-deep transition hover:bg-paper"
          >
            Cambiar motor
          </button>
        </div>
      ) : !isEngineReady ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] border border-lumen/50 bg-lumen-soft/75 p-4">
          <div className="flex items-start gap-3">
            <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
            <div className="text-sm text-ink">
              <strong>Configurá el motor de IA</strong> (Antigravity CLI o
              Gemini API Key) para generar nuevas adaptaciones e ilustraciones.
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="btn-ink-primary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Configurar motor
          </button>
        </div>
      ) : null}

      <form onSubmit={handleAdapt} className="space-y-6">
        {/* STEP 1: Source Content Card */}
        <section className="rounded-[1.25rem] border border-line bg-page p-5 shadow-[var(--shadow-paper)] sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-storybook text-xl font-semibold tracking-[-0.01em] text-ink">
              1. Contenido del libro original
            </h2>
            <div className="inline-flex rounded-xl border border-line bg-paper p-1">
              <button
                type="button"
                onClick={() => setInputMode("paste")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  inputMode === "paste"
                    ? "bg-page text-ink shadow-[var(--shadow-paper)]"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Pegar texto
              </button>
              <button
                type="button"
                onClick={() => setInputMode("upload")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  inputMode === "upload"
                    ? "bg-page text-ink shadow-[var(--shadow-paper)]"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                <FileUp className="h-3.5 w-3.5" />
                Subir PDF / EPUB / TXT
              </button>
            </div>
          </div>

          {/* Book metadata */}
          <div className="mb-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-soft">
                Título del libro
              </label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="Ej: El viaje del Beagle"
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:bg-page focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-soft">
                Autor / Autores
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ej: Charles Darwin"
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:bg-page focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-soft">
                Capítulo
              </label>
              <input
                type="text"
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                placeholder="Ej: Capítulo 1"
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:bg-page focus:outline-none"
              />
            </div>
          </div>

          {inputMode === "upload" && (
            <div className="mb-5 space-y-4">
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0] || null;
                  handleFileChange(file);
                }}
                className="flex cursor-pointer flex-col items-center justify-center rounded-[1.25rem] border-2 border-dashed border-line-strong bg-paper/80 px-6 py-9 text-center transition hover:border-terracotta hover:bg-lumen-soft/35"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.epub,.txt,.md"
                  className="hidden"
                  onChange={(e) =>
                    handleFileChange(e.target.files?.[0] || null)
                  }
                />
                {isExtracting ? (
                  <>
                    <Loader2 className="h-8 w-8 animate-spin text-terracotta" />
                    <p className="mt-2 text-sm font-semibold text-ink">
                      Extrayendo capítulos de {uploadedFileName}…
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lumen-soft text-terracotta">
                      <FileUp className="h-6 w-6" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-ink">
                      Arrastrá un libro aquí o hacé clic para elegir archivo
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">
                      Soporta <strong>PDF, EPUB, TXT y Markdown</strong>. Detectamos los capítulos automáticamente.
                    </p>
                  </>
                )}
              </div>

              {extractedSections.length > 0 && (
                <div>
                  <p className="eyebrow-caps mb-2 text-xs text-ink-soft">
                    Elegí qué capítulo o sección querés adaptar ({extractedSections.length} detectados):
                  </p>
                  <div className="grid max-h-60 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                    {extractedSections.map((sec) => {
                      const active = selectedSectionId === sec.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => handleSelectSection(sec)}
                          className={`rounded-xl border p-3 text-left transition ${
                            active
                              ? "border-terracotta bg-lumen-soft/60 ring-1 ring-terracotta"
                              : "border-line bg-paper/70 hover:border-line-strong hover:bg-raised/60"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-semibold text-ink">
                              {sec.title}
                            </span>
                            <span className="shrink-0 rounded-full border border-line bg-page px-2 py-0.5 text-[11px] font-medium text-ink-soft">
                              {sec.wordCount} pal.
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs text-ink-soft">
                            {sec.preview}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          <div>
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-semibold text-ink-soft">
                Texto del capítulo a adaptar
              </label>
              <span
                className={`text-xs font-medium ${
                  exceedsLimit ? "text-wax" : "text-ink-soft"
                }`}
              >
                {wordCount.toLocaleString("es-AR")} palabras ·{" "}
                {charCount.toLocaleString("es-AR")} /{" "}
                {MAX_SOURCE_CHARS.toLocaleString("es-AR")} caracteres
              </span>
            </div>
            {exceedsLimit && (
              <p className="mb-2 rounded-xl border border-wax/20 bg-wax-soft px-3 py-2 text-xs font-semibold text-wax">
                El texto supera el máximo de{" "}
                {MAX_SOURCE_CHARS.toLocaleString("es-AR")} caracteres; se
                adaptará hasta ese límite (te conviene dividirlo en 2 partes).
              </p>
            )}
            <textarea
              rows={8}
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Pegá aquí el capítulo o fragmento del libro de ciencia para adultos que querés adaptar para niños…"
              className="w-full rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:bg-page focus:outline-none"
            />
          </div>
        </section>

        {/* STEP 2: Adaptation Settings — unified terracotta + lumen-soft selection language */}
        <section className="rounded-[1.25rem] border border-line bg-page p-5 shadow-[var(--shadow-paper)] sm:p-7">
          <h2 className="font-storybook mb-5 text-xl font-semibold tracking-[-0.01em] text-ink">
            2. Personalizá la adaptación infantil
          </h2>

          {/* Age Group (keeps warm age emojis that speak to kids) */}
          <div className="mb-6">
            <p className="eyebrow-caps mb-2.5 text-xs text-ink-soft">
              Edad objetivo
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(["5-7", "8-10", "11-13"] as AgeGroup[]).map((age) => {
                const meta = AGE_GROUP_META[age];
                const selected = ageGroup === age;
                return (
                  <button
                    key={age}
                    type="button"
                    onClick={() => setAgeGroup(age)}
                    className={`rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-terracotta bg-lumen-soft/60 ring-1 ring-terracotta"
                        : "border-line bg-paper/70 hover:border-line-strong hover:bg-raised/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{meta.emoji}</span>
                      {selected && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-bold text-ink">
                      {meta.label}
                    </p>
                    <p className="text-xs font-semibold text-terracotta">
                      {meta.badge}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                      {meta.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chapter Length */}
          <div className="mb-6">
            <p className="eyebrow-caps mb-2.5 text-xs text-ink-soft">
              Extensión del libro adaptado
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(["corto", "completo"] as ChapterLength[]).map((len) => {
                const meta = CHAPTER_LENGTH_META[len];
                const selected = chapterLength === len;
                return (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setChapterLength(len)}
                    className={`rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-terracotta bg-lumen-soft/60 ring-1 ring-terracotta"
                        : "border-line bg-paper/70 hover:border-line-strong hover:bg-raised/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-ink">
                        {meta.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-line bg-page px-2.5 py-0.5 text-[11px] font-semibold text-terracotta">
                          {meta.pagesHint}
                        </span>
                        {selected && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                      {meta.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Narrative Style & Art Style — unified selection language */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <p className="eyebrow-caps mb-2.5 text-xs text-ink-soft">
                Estilo narrativo
              </p>
              <div className="space-y-2">
                {(["cuento", "aventura", "curioso"] as NarrativeStyle[]).map(
                  (style) => {
                    const meta = NARRATIVE_STYLE_META[style];
                    const selected = narrativeStyle === style;
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setNarrativeStyle(style)}
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                          selected
                            ? "border-terracotta bg-lumen-soft/60 ring-1 ring-terracotta"
                            : "border-line bg-paper/70 hover:border-line-strong hover:bg-raised/50"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-semibold text-ink">
                            {meta.label}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-soft">
                            {meta.description}
                          </p>
                        </div>
                        {selected && (
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-terracotta text-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div>
              <p className="eyebrow-caps mb-2.5 text-xs text-ink-soft">
                Estilo de ilustraciones
              </p>
              <div className="space-y-2">
                {(["acuarela", "editorial", "cuaderno"] as ArtStyle[]).map(
                  (style) => {
                    const meta = ART_STYLE_META[style];
                    const selected = artStyle === style;
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setArtStyle(style)}
                        className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                          selected
                            ? "border-terracotta bg-lumen-soft/60 ring-1 ring-terracotta"
                            : "border-line bg-paper/70 hover:border-line-strong hover:bg-raised/50"
                        }`}
                      >
                        <span className="text-sm font-semibold text-ink">
                          {meta.label}
                        </span>
                        {selected && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-white">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </button>
                    );
                  }
                )}
              </div>

              <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3">
                <input
                  type="checkbox"
                  checked={autoIllustrate}
                  onChange={(e) => setAutoIllustrate(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#b54e35]"
                />
                <span className="text-xs font-semibold text-ink">
                  Pintar automáticamente las ilustraciones con{" "}
                  {provider === "agy" ? "Antigravity CLI" : "Gemini IA"} al
                  abrir el libro
                </span>
              </label>
            </div>
          </div>
        </section>

        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-wax/25 bg-wax-soft p-4 text-sm font-semibold text-wax">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="submit"
            disabled={isAdapting}
            className="btn-ink-primary inline-flex items-center gap-2.5 rounded-xl px-7 py-3.5 text-base font-semibold disabled:cursor-not-allowed disabled:opacity-65"
          >
            {isAdapting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                {provider === "agy"
                  ? "Adaptando capítulo con agy CLI…"
                  : "Adaptando capítulo con Gemini…"}
              </>
            ) : (
              <>
                <Wand2 className="h-5 w-5" />
                Crear libro ilustrado para {AGE_GROUP_META[ageGroup].shortLabel}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
