"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Volume2,
  VolumeX,
  BookMarked,
  BookDown,
  Printer,
  Lightbulb,
  CheckCircle2,
  XCircle,
  MessageCircleHeart,
  MessageCircleQuestion,
  X,
  Wand2,
  Loader2,
  RotateCcw,
} from "lucide-react";
import {
  AGE_GROUP_META,
  type AdaptedChapter,
  type AgeGroup,
  type GlossaryTerm,
} from "@/types/book";
import { GlossaryText } from "./GlossaryText";
import { downloadChapterEpub } from "@/lib/epub";

interface BookReaderProps {
  chapter: AdaptedChapter;
  initialPageIndex?: number;
  onPageChange?: (chapterId: string, pageIndex: number) => void;
  onBack: () => void;
  onSwitchAge: (ageGroup: AgeGroup) => void;
  isSwitchingAge?: boolean;
  onGenerateIllustration: (pageNumber: number) => Promise<void>;
  generatingPages: Record<number, boolean>;
  pageNotices?: Record<number, string>;
  pageErrors?: Record<number, string>;
  hasApiKey: boolean;
  onOpenApiKeyModal: () => void;
}

export function BookReader({
  chapter,
  initialPageIndex = 0,
  onPageChange,
  onBack,
  onSwitchAge,
  isSwitchingAge = false,
  onGenerateIllustration,
  generatingPages,
  pageNotices = {},
  pageErrors = {},
  hasApiKey,
  onOpenApiKeyModal,
}: BookReaderProps) {
  // pageIndex 0..pages.length-1 are story pages; pageIndex === pages.length is the Curious Questions finale
  const [pageIndex, setPageIndex] = useState(() =>
    Math.max(0, Math.min(initialPageIndex, chapter.pages.length))
  );
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | null>(null);
  const [glossaryDrawerOpen, setGlossaryDrawerOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [illustrateError, setIllustrateError] = useState<string | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isExportingEpub, setIsExportingEpub] = useState(false);
  const [epubError, setEpubError] = useState<string | null>(null);

  const totalSpreads = chapter.pages.length + 1; // story pages + finale
  const isFinale = pageIndex >= chapter.pages.length;
  const currentPage = !isFinale ? chapter.pages[pageIndex] : null;
  const isCurrentPageGenerating = Boolean(
    currentPage && generatingPages[currentPage.pageNumber]
  );

  useEffect(() => {
    if (!isCurrentPageGenerating) {
      setElapsedSec(0);
      return;
    }
    const start = Date.now();
    const id = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [isCurrentPageGenerating, pageIndex]);

  // Clamp page index if chapter pages length changes
  useEffect(() => {
    setPageIndex((prev) => Math.min(prev, chapter.pages.length));
  }, [chapter.pages.length]);

  // Persist current page whenever user navigates
  useEffect(() => {
    onPageChange?.(chapter.id, pageIndex);
  }, [chapter.id, pageIndex, onPageChange]);

  useEffect(() => {
    setEpubError(null);
  }, [chapter.id]);

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    stopSpeech();
    setActiveTerm(null);
    setIllustrateError(null);
  }, [pageIndex, stopSpeech]);

  useEffect(() => {
    return () => stopSpeech();
  }, [stopSpeech]);

  const goPrev = useCallback(() => {
    setPageIndex((p) => Math.max(0, p - 1));
  }, []);

  const goNext = useCallback(() => {
    setPageIndex((p) => Math.min(totalSpreads - 1, p + 1));
  }, [totalSpreads]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "Escape") {
        setActiveTerm(null);
        setGlossaryDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext]);

  const handleToggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    if (!currentPage) return;

    const textToRead = [
      currentPage.heading,
      ...currentPage.paragraphs,
      currentPage.didYouKnow ? `¿Sabías qué? ${currentPage.didYouKnow}` : "",
    ]
      .filter(Boolean)
      .join(". ");

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = "es-AR";
    utterance.rate = chapter.ageGroup === "5-7" ? 0.92 : 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handleIllustrateClick = async (pageNum: number) => {
    setIllustrateError(null);
    if (!hasApiKey) {
      onOpenApiKeyModal();
      return;
    }
    try {
      await onGenerateIllustration(pageNum);
    } catch (err) {
      setIllustrateError(
        err instanceof Error ? err.message : "No se pudo generar la ilustración."
      );
    }
  };

  const handleDownloadEpub = async () => {
    if (isExportingEpub) return;
    setEpubError(null);
    setIsExportingEpub(true);
    try {
      await downloadChapterEpub(chapter);
    } catch (err) {
      setEpubError(
        err instanceof Error
          ? err.message
          : "No se pudo generar el archivo EPUB."
      );
    } finally {
      setIsExportingEpub(false);
    }
  };

  const correctCount = chapter.questions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6">
      {/* Top Reader Toolbar */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] border border-line bg-page/95 px-4 py-3 shadow-[var(--shadow-paper)]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-raised"
          >
            <ArrowLeft className="h-4 w-4 text-ink-soft" />
            Biblioteca
          </button>
          <div className="hidden sm:block">
            <p className="eyebrow-caps text-xs text-terracotta">
              {chapter.bookTitle} · {chapter.author}
            </p>
            <h1 className="font-storybook text-base font-semibold tracking-[-0.01em] text-ink">
              {chapter.chapterTitle}
            </h1>
          </div>
        </div>

        {/* Age Group Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center rounded-xl border border-line bg-paper p-1"
            role="group"
            aria-label="Cambiar edad de lectura"
          >
            {(["5-7", "8-10", "11-13"] as AgeGroup[]).map((age) => {
              const active = chapter.ageGroup === age;
              return (
                <button
                  key={age}
                  type="button"
                  disabled={isSwitchingAge}
                  onClick={() => !active && onSwitchAge(age)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-terracotta text-white shadow-xs"
                      : "text-ink-soft hover:bg-raised hover:text-ink"
                  }`}
                >
                  {AGE_GROUP_META[age].shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setGlossaryDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-lumen-soft/65 px-3 py-2 text-xs font-semibold text-ink transition hover:bg-lumen-soft"
          >
            <BookMarked className="h-4 w-4 text-terracotta" />
            Glosario ({chapter.glossary.length})
          </button>

          {!isFinale && (
            <button
              type="button"
              onClick={handleToggleSpeech}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                isSpeaking
                  ? "border-sage/40 bg-sage-soft text-sage-deep"
                  : "border-line bg-paper text-ink transition hover:bg-raised"
              }`}
              title="Escuchar esta página en voz alta"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-4 w-4" />
                  Pausar voz
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-ink-soft" />
                  Escuchar
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleDownloadEpub}
            disabled={isExportingEpub}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2 text-xs font-semibold text-ink transition hover:bg-raised disabled:cursor-not-allowed disabled:opacity-60"
            title="Descargar capítulo en formato EPUB para e-readers y tablets"
            aria-busy={isExportingEpub}
          >
            {isExportingEpub ? (
              <Loader2 className="h-4 w-4 animate-spin text-terracotta" />
            ) : (
              <BookDown className="h-4 w-4 text-terracotta" />
            )}
            <span className="hidden md:inline">
              {isExportingEpub ? "Generando EPUB…" : "Descargar EPUB"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2 text-xs font-semibold text-ink transition hover:bg-raised"
            title="Imprimir o guardar como PDF"
          >
            <Printer className="h-4 w-4 text-ink-soft" />
            <span className="hidden md:inline">Imprimir / PDF</span>
          </button>
        </div>
      </div>

      {/* Non-intrusive EPUB export error banner */}
      {epubError && (
        <div
          role="alert"
          className="no-print mb-5 flex items-center justify-between gap-3 rounded-xl border border-wax/20 bg-wax-soft px-4 py-2.5 text-xs font-semibold text-wax"
        >
          <span>{epubError}</span>
          <button
            type="button"
            onClick={() => setEpubError(null)}
            className="rounded-full p-1 text-wax/80 transition hover:bg-wax/10 hover:text-wax"
            aria-label="Cerrar aviso de error"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Loading overlay when re-adapting age */}
      {isSwitchingAge && (
        <div className="no-print mb-5 flex items-center justify-center gap-3 rounded-xl border border-line-strong bg-lumen-soft/75 px-4 py-3 text-sm font-medium text-ink">
          <Loader2 className="h-4 w-4 animate-spin text-terracotta" />
          Re-adaptando el capítulo para la nueva edad…
        </div>
      )}

      {/* Mobile title banner */}
      <div className="no-print mb-4 sm:hidden">
        <p className="eyebrow-caps text-xs text-terracotta">
          {chapter.bookTitle}
        </p>
        <h1 className="font-storybook text-xl font-semibold tracking-[-0.015em] text-ink">
          {chapter.chapterTitle}
        </h1>
      </div>

      {/* OPEN STORYBOOK SPREAD */}
      <div className="no-print book-shadow relative overflow-hidden rounded-[1.25rem] border border-line bg-page">
        {/* Subtle vertical book spine on desktop */}
        <div className="book-spine pointer-events-none absolute inset-y-0 left-1/2 hidden w-12 -translate-x-1/2 lg:block" />

        {!isFinale && currentPage ? (
          <div className="grid min-h-[540px] grid-cols-1 lg:grid-cols-2">
            {/* LEFT PAGE: Illustration & Concept */}
            <div className="flex flex-col justify-between border-b border-line/80 bg-paper/75 p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-sage-deep">
                  <Sparkles className="h-3.5 w-3.5 text-sage" />
                  Idea científica: {currentPage.scientificConcept}
                </span>
                <span className="font-storybook oldstyle-nums text-xs font-medium text-ink-soft">
                  Página {currentPage.pageNumber} de {chapter.pages.length}
                </span>
              </div>

              {/* Illustration Frame */}
              <div className="group relative overflow-hidden rounded-[1rem] border border-line bg-raised shadow-inner">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {generatingPages[currentPage.pageNumber] ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-paper via-raised to-lumen-soft/50 p-6 text-center">
                      <Loader2 className="h-9 w-9 animate-spin text-terracotta" />
                      <p className="font-storybook text-base font-semibold text-ink">
                        Pintando ilustración con IA… ({elapsedSec}s)
                      </p>
                      <p className="max-w-xs text-xs text-ink-soft">
                        Suele tardar entre 30 y 50 segundos por página con agy CLI. Podés ir leyendo mientras se dibuja.
                      </p>
                    </div>
                  ) : currentPage.illustrationUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={currentPage.illustrationUrl}
                      alt={currentPage.illustrationCaption}
                      onError={() =>
                        setIllustrateError(
                          "La imagen generada llegó con un formato inválido. Probá tocar 'Regenerar ilustración'."
                        )
                      }
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.015]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-paper to-raised p-6 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lumen-soft text-terracotta shadow-[var(--shadow-paper)]">
                        <Wand2 className="h-6 w-6" />
                      </div>
                      <p className="font-storybook text-base font-semibold text-ink">
                        Ilustración lista para crear
                      </p>
                      <p className="max-w-xs text-xs text-ink-soft">
                        {currentPage.illustrationCaption}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          handleIllustrateClick(currentPage.pageNumber)
                        }
                        className="btn-ink-primary mt-1 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Ilustrar con IA
                      </button>
                    </div>
                  )}
                </div>

                {/* Regenerate / Generate AI Art floating button */}
                {currentPage.illustrationUrl &&
                  !generatingPages[currentPage.pageNumber] && (
                    <button
                      type="button"
                      onClick={() =>
                        handleIllustrateClick(currentPage.pageNumber)
                      }
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-ink/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-ink"
                      title="Generar una nueva ilustración con IA"
                    >
                      <Wand2 className="h-3.5 w-3.5" />
                      {chapter.isDemo
                        ? "Re-ilustrar con IA"
                        : "Regenerar ilustración"}
                    </button>
                  )}
              </div>

              {(illustrateError || pageErrors[currentPage.pageNumber]) && (
                <p className="mt-2 rounded-xl border border-wax/20 bg-wax-soft px-3 py-2 text-xs font-semibold text-wax">
                  {illustrateError || pageErrors[currentPage.pageNumber]}
                </p>
              )}

              {!illustrateError &&
                !pageErrors[currentPage.pageNumber] &&
                pageNotices[currentPage.pageNumber] && (
                  <p className="mt-2 rounded-xl border border-lumen/40 bg-lumen-soft/65 px-3 py-2 text-xs font-medium text-ink">
                    {pageNotices[currentPage.pageNumber]}
                  </p>
                )}

              <p className="mt-3.5 text-center font-storybook text-sm italic text-ink-soft">
                “{currentPage.illustrationCaption}”
              </p>
            </div>

            {/* RIGHT PAGE: Story Text, Interactive Glossary & Fun Fact */}
            <div className="relative flex flex-col justify-between p-6 sm:p-9">
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lumen-soft/80 px-3 py-1 text-xs font-semibold text-ink">
                    {AGE_GROUP_META[chapter.ageGroup].badge} (
                    {AGE_GROUP_META[chapter.ageGroup].shortLabel})
                  </span>
                  <span className="text-xs font-medium text-ink-soft">
                    Tocá las palabras iluminadas
                  </span>
                </div>

                <h2 className="font-storybook mb-5 text-balance text-2xl font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[1.85rem]">
                  {currentPage.heading}
                </h2>

                <div
                  className={`editorial-reading space-y-4 text-ink ${
                    chapter.ageGroup === "5-7"
                      ? "font-early-reader text-lg leading-[1.8] sm:text-[1.18rem]"
                      : "font-storybook text-base font-normal leading-[1.82] sm:text-[1.09rem]"
                  }`}
                >
                  {currentPage.paragraphs.map((para, idx) => (
                    <p key={idx}>
                      <GlossaryText
                        text={para}
                        glossary={chapter.glossary}
                        activeTerm={activeTerm}
                        onSelectTerm={setActiveTerm}
                      />
                    </p>
                  ))}
                </div>

                {/* Inline Active Glossary Paper Index Card */}
                {activeTerm && (
                  <div className="mt-5 rounded-xl border border-line border-l-4 border-l-lumen bg-page p-4 shadow-[var(--shadow-lift)] transition">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{activeTerm.emoji}</span>
                        <div>
                          <p className="eyebrow-caps text-xs text-terracotta">
                            Palabra científica
                          </p>
                          <h3 className="font-storybook text-lg font-semibold capitalize text-ink">
                            {activeTerm.term}
                          </h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTerm(null)}
                        className="rounded-full p-1 text-ink-soft transition hover:bg-raised hover:text-ink"
                        aria-label="Cerrar definición"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {activeTerm.simpleDefinition}
                    </p>
                    <p className="mt-2.5 rounded-lg bg-paper px-3 py-2 text-xs text-ink-soft">
                      <strong className="font-semibold text-ink">Ejemplo:</strong>{" "}
                      {activeTerm.example}
                    </p>
                  </div>
                )}
              </div>

              {/* Did You Know Callout */}
              {currentPage.didYouKnow && (
                <div className="mt-6 rounded-[1rem] border border-sage/25 bg-sage-soft p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-white">
                      <Lightbulb className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="eyebrow-caps text-xs text-sage-deep">
                        ¿Sabías qué?
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink">
                        {currentPage.didYouKnow}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* FINALE SPREAD: Curious Questions & Family Discussion */
          <div className="grid min-h-[540px] grid-cols-1 lg:grid-cols-2">
            {/* Left Side: Interactive Curious Questions */}
            <div className="border-b border-line/80 bg-paper/75 p-6 sm:p-9 lg:border-b-0 lg:border-r">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lumen-soft px-3 py-1 text-xs font-semibold text-ink">
                    <MessageCircleQuestion className="h-3.5 w-3.5 text-terracotta" />
                    Desafío de pequeños científicos
                  </span>
                  <h2 className="font-storybook mt-2 text-2xl font-semibold tracking-[-0.015em] text-ink">
                    Preguntas curiosas
                  </h2>
                </div>
                {answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedAnswers({})}
                    className="inline-flex items-center gap-1 rounded-xl border border-line bg-page px-2.5 py-1.5 text-xs font-semibold text-ink-soft transition hover:bg-raised hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reintentar
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {chapter.questions.map((q, qIdx) => {
                  const chosen = selectedAnswers[q.id];
                  const isAnswered = chosen !== undefined;
                  const isRight = chosen === q.correctIndex;

                  return (
                    <div
                      key={q.id}
                      className="rounded-[1rem] border border-line bg-page p-4 shadow-[var(--shadow-paper)]"
                    >
                      <p className="mb-3 font-semibold text-ink">
                        <span className="font-storybook oldstyle-nums text-terracotta">
                          {qIdx + 1}.
                        </span>{" "}
                        {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const showAsCorrect =
                            isAnswered && optIdx === q.correctIndex;
                          const showAsWrong =
                            isAnswered && isSelected && !isRight;

                          let btnStyle =
                            "border-line bg-paper/70 text-ink hover:border-line-strong hover:bg-lumen-soft/50";
                          if (showAsCorrect) {
                            btnStyle =
                              "border-sage bg-sage-soft text-sage-deep font-semibold";
                          } else if (showAsWrong) {
                            btnStyle =
                              "border-wax/40 bg-wax-soft text-wax";
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }))
                              }
                              className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {showAsCorrect && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" />
                              )}
                              {showAsWrong && (
                                <XCircle className="h-4 w-4 shrink-0 text-wax" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <p
                          className={`mt-3 rounded-xl px-3 py-2 text-xs leading-relaxed ${
                            isRight
                              ? "bg-sage-soft text-sage-deep"
                              : "bg-lumen-soft/70 text-ink"
                          }`}
                        >
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Score Summary, Family Talk & Glossary Highlights */}
            <div className="flex flex-col justify-between p-6 sm:p-9">
              <div className="space-y-5">
                {/* Score Card */}
                <div className="rounded-[1.25rem] border border-line bg-gradient-to-br from-lumen-soft/75 via-paper to-raised/60 p-6">
                  <p className="eyebrow-caps text-xs text-terracotta">
                    ¡Capítulo completado!
                  </p>
                  <h3 className="font-storybook mt-1 text-2xl font-semibold tracking-[-0.015em] text-ink">
                    {answeredCount === chapter.questions.length
                      ? `¡Lograste ${correctCount} de ${chapter.questions.length} respuestas!`
                      : "Probá responder las preguntas curiosas"}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {chapter.summary}
                  </p>
                </div>

                {/* Family Discussion Card — warm slate-ink tone */}
                <div className="rounded-[1.25rem] border border-slate-warm-ink/15 bg-slate-warm p-6">
                  <div className="flex items-center gap-2 text-slate-warm-ink">
                    <MessageCircleHeart className="h-4 w-4" />
                    <span className="eyebrow-caps text-xs">
                      Para charlar en familia
                    </span>
                  </div>
                  <p className="font-storybook mt-2.5 text-lg font-normal italic leading-relaxed text-ink">
                    “{chapter.familyDiscussion}”
                  </p>
                </div>

                {/* Mini Glossary Recap */}
                <div>
                  <h4 className="eyebrow-caps mb-3 text-xs text-ink-soft">
                    Palabras científicas que aprendiste hoy
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {chapter.glossary.map((g) => (
                      <button
                        key={g.term}
                        type="button"
                        onClick={() => setGlossaryDrawerOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-lumen hover:bg-lumen-soft/60"
                      >
                        <span>{g.emoji}</span>
                        <span className="capitalize">{g.term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => setPageIndex(0)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-raised"
                >
                  <BookOpen className="h-4 w-4 text-ink-soft" />
                  Volver a leer desde el inicio
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="btn-ink-primary rounded-xl px-5 py-2.5 text-sm font-semibold"
                >
                  Explorar más capítulos
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Page Navigation Bar */}
      <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={goPrev}
          disabled={pageIndex === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-page px-5 py-3 text-sm font-semibold text-ink shadow-[var(--shadow-paper)] transition hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Página anterior
        </button>

        {/* Page Pips */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {chapter.pages.map((p, idx) => (
            <button
              key={p.pageNumber}
              type="button"
              onClick={() => setPageIndex(idx)}
              className={`font-storybook oldstyle-nums h-9 min-w-9 rounded-full px-2.5 text-xs font-semibold transition ${
                pageIndex === idx
                  ? "bg-terracotta text-white shadow-xs"
                  : "border border-line bg-page text-ink-soft hover:bg-raised hover:text-ink"
              }`}
              title={`Ir a página ${p.pageNumber}: ${p.heading}`}
            >
              {p.pageNumber}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPageIndex(chapter.pages.length)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition ${
              isFinale
                ? "bg-sage text-white shadow-xs"
                : "border border-sage/30 bg-sage-soft text-sage-deep hover:bg-sage/15"
            }`}
          >
            <MessageCircleQuestion className="h-3.5 w-3.5" />
            Preguntas
          </button>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={pageIndex === totalSpreads - 1}
          className="btn-ink-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
        >
          {pageIndex === chapter.pages.length - 1
            ? "Ir a preguntas"
            : "Siguiente página"}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* GLOSSARY DRAWER */}
      {glossaryDrawerOpen && (
        <div className="no-print fixed inset-0 z-50 flex justify-end bg-[#2d2a24]/40 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col border-l border-line bg-page shadow-[var(--shadow-lift)]">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div>
                <p className="eyebrow-caps text-xs text-terracotta">
                  Diccionario del capítulo
                </p>
                <h2 className="font-storybook text-xl font-semibold text-ink">
                  Glosario simple
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGlossaryDrawerOpen(false)}
                className="rounded-full p-2 text-ink-soft transition hover:bg-raised hover:text-ink"
                aria-label="Cerrar glosario"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-6">
              {chapter.glossary.map((item) => (
                <div
                  key={item.term}
                  className="rounded-xl border border-line border-l-4 border-l-lumen bg-paper/75 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{item.emoji}</span>
                    <h3 className="font-storybook text-base font-semibold capitalize text-ink">
                      {item.term}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {item.simpleDefinition}
                  </p>
                  <p className="mt-2 rounded-lg bg-page px-3 py-2 text-xs text-ink-soft">
                    <strong className="font-semibold text-ink">Ejemplo:</strong>{" "}
                    {item.example}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PRINTABLE BOOKLET VERSION */}
      <div className="print-only space-y-8 text-stone-900">
        <div className="print-break border-b-2 border-stone-300 pb-6">
          <p className="text-sm uppercase tracking-widest text-stone-500">
            Lumen · Adaptación para {AGE_GROUP_META[chapter.ageGroup].label}
          </p>
          <h1 className="font-storybook mt-2 text-3xl font-bold">
            {chapter.bookTitle}
          </h1>
          <p className="text-lg text-stone-700">{chapter.chapterTitle}</p>
          <p className="mt-1 text-sm text-stone-500">Basado en {chapter.author}</p>
          <p className="mt-4 text-base">{chapter.summary}</p>
        </div>

        {chapter.pages.map((p) => (
          <div key={p.pageNumber} className="print-break space-y-4 py-4">
            <p className="text-xs font-bold uppercase text-stone-500">
              Página {p.pageNumber} · {p.scientificConcept}
            </p>
            <h2 className="font-storybook text-2xl font-bold">{p.heading}</h2>
            {p.illustrationUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.illustrationUrl}
                alt={p.illustrationCaption}
                className="max-h-72 rounded-2xl border border-stone-200 object-cover"
              />
            )}
            {p.paragraphs.map((para, i) => (
              <p key={i} className="text-base leading-relaxed">
                {para}
              </p>
            ))}
            {p.didYouKnow && (
              <p className="rounded-xl border border-stone-300 p-3 text-sm">
                <strong>¿Sabías qué?</strong> {p.didYouKnow}
              </p>
            )}
          </div>
        ))}

        <div className="space-y-4 pt-4">
          <h2 className="font-storybook text-2xl font-bold">Glosario simple</h2>
          {chapter.glossary.map((g) => (
            <p key={g.term} className="text-sm">
              <strong>
                {g.emoji} {g.term}:
              </strong>{" "}
              {g.simpleDefinition} <em>(Ej.: {g.example})</em>
            </p>
          ))}
          <h2 className="font-storybook pt-4 text-2xl font-bold">
            Para charlar en familia
          </h2>
          <p className="text-base italic">“{chapter.familyDiscussion}”</p>
        </div>
      </div>
    </div>
  );
}
