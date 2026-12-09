"use client";

import React, { useEffect, useState, useRef } from "react";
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
  Languages,
} from "lucide-react";
import {
  MAX_SOURCE_CHARS,
  type AdaptedChapter,
  type AgeGroup,
  type AiProvider,
  type ArtStyle,
  type ChapterLength,
  type ExtractedSection,
  type Locale,
  type NarrativeStyle,
} from "@/types/book";
import {
  LOCALES,
  LOCALE_META,
  getAgeGroupMeta,
  getArtStyleMeta,
  getChapterLengthMeta,
  getNarrativeStyleMeta,
  getNumberLocale,
} from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";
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
  const { locale, t } = useLocale();
  const [inputMode, setInputMode] = useState<"paste" | "upload">("paste");
  const [bookTitle, setBookTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [chapterTitle, setChapterTitle] = useState("");
  const [sourceText, setSourceText] = useState("");

  const [ageGroup, setAgeGroup] = useState<AgeGroup>("8-10");
  const [outputLanguage, setOutputLanguage] = useState<Locale>(locale);
  const [hasCustomOutputLanguage, setHasCustomOutputLanguage] = useState(false);
  const [narrativeStyle, setNarrativeStyle] = useState<NarrativeStyle>("cuento");
  const [artStyle, setArtStyle] = useState<ArtStyle>("acuarela");
  const [chapterLength, setChapterLength] = useState<ChapterLength>("completo");
  const [autoIllustrate, setAutoIllustrate] = useState(true);

  useEffect(() => {
    if (!hasCustomOutputLanguage) {
      setOutputLanguage(locale);
    }
  }, [locale, hasCustomOutputLanguage]);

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
    if (locale === "en") {
      setBookTitle("The Voyage of the Beagle");
      setAuthor("Charles Darwin (1839 · Public Domain)");
      setChapterTitle("Chapter I: St. Jago, Cape Verde & Bahia");
      setSourceText(
        `Chapter I — St. Jago (Cape de Verd Islands), St. Paul's Rocks, and Bahia
Charles Darwin — The Voyage of the Beagle (1839, Public Domain)

After having been twice driven back by heavy southwestern gales, Her Majesty's ship Beagle, a ten-gun brig under the command of Captain Fitz Roy, sailed from Devonport on the 27th of December, 1831. The object of the expedition was to complete the survey of Patagonia and Tierra del Fuego, to survey the shores of Chile, Peru, and some islands in the Pacific, and to carry a chain of chronometrical measurements round the world. On the 16th of January, 1832, we anchored at Porto Praya, in St. Jago, the chief island of the Cape de Verd archipelago.

Generally the atmosphere is hazy owing to an impalpable dust constantly falling upon the ship. The morning before we anchored I collected a little packet of this fine brown dust. Under the microscope, Professor Ehrenberg found that it consisted in great part of infusoria with siliceous shields and microscopic fragments of plants—sixty-seven distinct organic forms drifting in the wind hundreds of miles from the coast of Africa!

The geology of the island was deeply interesting. Along the sea-cliffs ran a perfectly horizontal white band about forty-five feet above the water, packed with embedded sea-shells. This shell-bed rested on ancient volcanic rock and had later been covered by a stream of molten basaltic lava that poured into the sea while the shells lay on its floor, baking the limestone with its intense heat.

In the tidal pools left among the rocks I watched an Octopus capable of changing its color like a chameleon, with clouds of grey, bright yellow, purple, and chestnut rippling across its skin. Whenever I tried to peer closely, it glided stealthily away, shot a dark cloud of ink to hide, and more than once greeted me with a well-aimed jet of water from its crevice. I even noticed one glowing softly in the dark inside my cabin.

Crossing the Atlantic we reached St. Paul's Rocks, a tiny cluster of bare rocks in mid-ocean without a single plant or even a lichen. There I made an unexpected discovery: the first inhabitants of a newly formed oceanic island are not palm trees, but seabirds, swift crabs that steal fish from their nests, and tiny insects and spiders arriving hidden in the birds' feathers.

Later, in Bahia (Brazil), I marveled at the tropical rainforest and studied a curious globe-fish called Diodon, which swallows water and air until it puffs into a spiny sphere and floats belly-up, still swimming smoothly with its pectoral fins. Days later we sailed through long bands of reddish-brown and golden sea: placing a single drop under my lens revealed millions of minute algae (Trichodesmium, called "sea-sawdust" by sailors) coloring vast stretches of the ocean.`
      );
    } else {
      setBookTitle("El viaje del Beagle");
      setAuthor("Charles Darwin (1839)");
      setChapterTitle("Capítulo 1: Santiago, Cabo Verde y Bahía");
      setSourceText(DARWIN_BEAGLE_EXCERPT);
    }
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
        throw new Error(data.error || t.studio.readFileError);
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
        err instanceof Error ? err.message : t.studio.processFileError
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
      setError(t.studio.minCharsError);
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
          bookTitle: bookTitle.trim() || t.studio.defaultBookTitle,
          author: author.trim(),
          chapterTitle: chapterTitle.trim() || t.studio.defaultChapterTitle,
          sourceText: sourceText.trim(),
          ageGroup,
          narrativeStyle,
          artStyle,
          chapterLength,
          language: outputLanguage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t.studio.adaptError);
      }

      onChapterCreated(data.chapter as AdaptedChapter, autoIllustrate);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t.studio.unexpectedAdaptError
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
  const numLocale = getNumberLocale(locale);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lumen-soft px-3 py-1 text-xs font-semibold text-ink">
            <Sparkles className="h-3.5 w-3.5 text-terracotta" />
            {t.studio.badge}
          </span>
          <h1 className="font-storybook mt-2.5 text-balance text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl">
            {t.studio.title}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
            {t.studio.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadDarwinSample}
          className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-lumen-soft/65 px-4 py-2.5 text-xs font-semibold text-ink shadow-[var(--shadow-paper)] transition hover:bg-lumen-soft"
        >
          <BookOpen className="h-4 w-4 text-terracotta" />
          {t.studio.loadDarwinSample}
        </button>
      </div>

      {provider === "agy" && hasAgyCli ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] border border-sage/25 bg-sage-soft p-4">
          <div className="flex items-start gap-3">
            <Terminal className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
            <div className="text-sm text-sage-deep">
              <strong>{t.studio.agyBannerTitle}</strong>
              {t.studio.agyBannerDesc}
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="rounded-xl border border-sage/30 bg-page px-3.5 py-1.5 text-xs font-semibold text-sage-deep transition hover:bg-paper"
          >
            {t.studio.changeEngine}
          </button>
        </div>
      ) : !isEngineReady ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] border border-lumen/50 bg-lumen-soft/75 p-4">
          <div className="flex items-start gap-3">
            <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
            <div className="text-sm text-ink">
              <strong>{t.studio.setupBannerTitle}</strong>
              {t.studio.setupBannerDesc}
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="btn-ink-primary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            {t.studio.configureEngine}
          </button>
        </div>
      ) : null}

      <form onSubmit={handleAdapt} className="space-y-6">
        {/* STEP 1: Source Content Card */}
        <section className="rounded-[1.25rem] border border-line bg-page p-5 shadow-[var(--shadow-paper)] sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-storybook text-xl font-semibold tracking-[-0.01em] text-ink">
              {t.studio.step1Title}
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
                {t.studio.modePaste}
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
                {t.studio.modeUpload}
              </button>
            </div>
          </div>

          {/* Book metadata */}
          <div className="mb-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-soft">
                {t.studio.bookTitleLabel}
              </label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder={t.studio.bookTitlePlaceholder}
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:bg-page focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-soft">
                {t.studio.authorLabel}
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={t.studio.authorPlaceholder}
                className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:bg-page focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-ink-soft">
                {t.studio.chapterLabel}
              </label>
              <input
                type="text"
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                placeholder={t.studio.chapterPlaceholder}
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
                      {t.studio.extractingFile(uploadedFileName)}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lumen-soft text-terracotta">
                      <FileUp className="h-6 w-6" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-ink">
                      {t.studio.dropzoneTitle}
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">
                      {t.studio.dropzoneDescBefore}
                      <strong>{t.studio.dropzoneFormats}</strong>
                      {t.studio.dropzoneDescAfter}
                    </p>
                  </>
                )}
              </div>

              {extractedSections.length > 0 && (
                <div>
                  <p className="eyebrow-caps mb-2 text-xs text-ink-soft">
                    {t.studio.detectedSectionsPrompt(extractedSections.length)}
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
                              {t.studio.wordsShort(sec.wordCount)}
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
                {t.studio.sourceTextLabel}
              </label>
              <span
                className={`text-xs font-medium ${
                  exceedsLimit ? "text-wax" : "text-ink-soft"
                }`}
              >
                {t.studio.counterText(
                  wordCount.toLocaleString(numLocale),
                  charCount.toLocaleString(numLocale),
                  MAX_SOURCE_CHARS.toLocaleString(numLocale)
                )}
              </span>
            </div>
            {exceedsLimit && (
              <p className="mb-2 rounded-xl border border-wax/20 bg-wax-soft px-3 py-2 text-xs font-semibold text-wax">
                {t.studio.exceedsLimitWarning(
                  MAX_SOURCE_CHARS.toLocaleString(numLocale)
                )}
              </p>
            )}
            <textarea
              rows={8}
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder={t.studio.sourceTextPlaceholder}
              className="w-full rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink placeholder:text-ink-soft/60 focus:border-terracotta focus:bg-page focus:outline-none"
            />
          </div>
        </section>

        {/* STEP 2: Adaptation Settings — unified terracotta + lumen-soft selection language */}
        <section className="rounded-[1.25rem] border border-line bg-page p-5 shadow-[var(--shadow-paper)] sm:p-7">
          <h2 className="font-storybook mb-5 text-xl font-semibold tracking-[-0.01em] text-ink">
            {t.studio.step2Title}
          </h2>

          {/* Age Group (keeps warm age emojis that speak to kids) */}
          <div className="mb-6">
            <p className="eyebrow-caps mb-2.5 text-xs text-ink-soft">
              {t.studio.targetAgeLabel}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(["5-7", "8-10", "11-13"] as AgeGroup[]).map((age) => {
                const meta = getAgeGroupMeta(locale, age);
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

          {/* Output Language */}
          <div className="mb-6">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <p className="eyebrow-caps inline-flex items-center gap-1.5 text-xs text-ink-soft">
                <Languages className="h-3.5 w-3.5 text-terracotta" />
                {t.studio.outputLanguageLabel}
              </p>
              <span className="text-xs text-ink-soft">
                {t.studio.outputLanguageHint}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {LOCALES.map((loc) => {
                const selected = outputLanguage === loc;
                const info = LOCALE_META[loc];
                return (
                  <button
                    key={loc}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setOutputLanguage(loc);
                      setHasCustomOutputLanguage(true);
                    }}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                      selected
                        ? "border-terracotta bg-lumen-soft/60 ring-1 ring-terracotta"
                        : "border-line bg-paper/70 hover:border-line-strong hover:bg-raised/50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono-lumen rounded-md border border-line bg-page px-1.5 py-0.5 text-[11px] font-bold text-terracotta">
                        {info.code}
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        {info.nativeName}
                      </span>
                    </div>
                    {selected && (
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-terracotta text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chapter Length */}
          <div className="mb-6">
            <p className="eyebrow-caps mb-2.5 text-xs text-ink-soft">
              {t.studio.chapterLengthLabel}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(["corto", "completo"] as ChapterLength[]).map((len) => {
                const meta = getChapterLengthMeta(locale, len);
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
                {t.studio.narrativeStyleLabel}
              </p>
              <div className="space-y-2">
                {(["cuento", "aventura", "curioso"] as NarrativeStyle[]).map(
                  (style) => {
                    const meta = getNarrativeStyleMeta(locale, style);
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
                {t.studio.artStyleLabel}
              </p>
              <div className="space-y-2">
                {(["acuarela", "editorial", "cuaderno"] as ArtStyle[]).map(
                  (style) => {
                    const meta = getArtStyleMeta(locale, style);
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
                  {t.studio.autoIllustrateLabel(
                    provider === "agy"
                      ? t.studio.engineNameAgy
                      : t.studio.engineNameGemini
                  )}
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
                  ? t.studio.adaptingAgy
                  : t.studio.adaptingGemini}
              </>
            ) : (
              <>
                <Wand2 className="h-5 w-5" />
                {t.studio.createBookCta(
                  getAgeGroupMeta(locale, ageGroup).shortLabel
                )}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
