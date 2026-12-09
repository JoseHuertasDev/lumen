"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  BookOpen,
  Sparkles,
  Sparkle,
  Library,
  PlusCircle,
  KeyRound,
  Clock,
  Trash2,
  ArrowRight,
  BookMarked,
  HelpCircle,
  Terminal,
  FileUp,
  SlidersHorizontal,
  Palette,
  CheckCircle2,
  Bookmark,
} from "lucide-react";
import {
  AGE_GROUP_META,
  type AdaptedChapter,
  type AgeGroup,
  type AiProvider,
} from "@/types/book";
import {
  DEMO_CATALOG,
  getDemoChapter,
} from "@/data/demoBooks";
import {
  clearReadingProgress,
  deleteChapter,
  getAllReadingProgress,
  getStoredApiKey,
  getStoredProvider,
  loadSavedChapters,
  saveChapter,
  saveReadingProgress,
  setStoredApiKey,
  setStoredProvider,
} from "@/lib/storage";
import { BookReader } from "./BookReader";
import { AdaptStudio } from "./AdaptStudio";
import { ApiKeyModal } from "./ApiKeyModal";

type ActiveView = "library" | "adapt" | "reader";

export function ScienceApp() {
  const [view, setView] = useState<ActiveView>("library");
  const [savedChapters, setSavedChapters] = useState<AdaptedChapter[]>([]);
  const [activeChapter, setActiveChapter] = useState<AdaptedChapter | null>(
    null
  );
  const [selectedDemoAge, setSelectedDemoAge] = useState<AgeGroup>("8-10");

  const [provider, setProvider] = useState<AiProvider>("agy");
  const [hasAgyCli, setHasAgyCli] = useState(false);
  const [agyPath, setAgyPath] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState("");
  const [hasServerKey, setHasServerKey] = useState(false);
  const [apiModalOpen, setApiModalOpen] = useState(false);

  const [isSwitchingAge, setIsSwitchingAge] = useState(false);
  const [generatingPages, setGeneratingPages] = useState<
    Record<number, boolean>
  >({});
  const [pageNotices, setPageNotices] = useState<Record<number, string>>({});
  const [pageErrors, setPageErrors] = useState<Record<number, string>>({});
  const [readingProgress, setReadingProgress] = useState<
    Record<string, number>
  >({});

  const isEngineReady =
    provider === "agy" ? hasAgyCli : Boolean(apiKey.trim() || hasServerKey);

  useEffect(() => {
    setApiKey(getStoredApiKey());
    setReadingProgress(getAllReadingProgress());
    const storedProvider = getStoredProvider();
    if (storedProvider) {
      setProvider(storedProvider);
    }
    loadSavedChapters().then(setSavedChapters);
    fetch("/api/status")
      .then((r) => r.json())
      .then((d) => {
        const agyAvailable = Boolean(d.hasAgyCli);
        setHasServerKey(Boolean(d.hasServerKey));
        setHasAgyCli(agyAvailable);
        setAgyPath(d.agyPath || null);
        if (!storedProvider) {
          setProvider(agyAvailable ? "agy" : "gemini");
        }
      })
      .catch(() => {});
  }, []);

  const handleChangeProvider = (next: AiProvider) => {
    setProvider(next);
    setStoredProvider(next);
  };

  const handleSaveApiKey = (newKey: string) => {
    setStoredApiKey(newKey);
    setApiKey(newKey.trim());
  };

  const handlePageChange = useCallback((chapterId: string, pageIdx: number) => {
    saveReadingProgress(chapterId, pageIdx);
    setReadingProgress((prev) =>
      prev[chapterId] === pageIdx ? prev : { ...prev, [chapterId]: pageIdx }
    );
  }, []);

  const openChapter = (chapter: AdaptedChapter) => {
    setGeneratingPages({});
    setPageErrors({});
    setPageNotices({});
    setActiveChapter(chapter);
    setView("reader");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const generateIllustrationForPage = useCallback(
    async (chapter: AdaptedChapter, pageNumber: number) => {
      const targetPage = chapter.pages.find((p) => p.pageNumber === pageNumber);
      if (!targetPage) return;

      setGeneratingPages((prev) => ({ ...prev, [pageNumber]: true }));
      setPageErrors((prev) => {
        const next = { ...prev };
        delete next[pageNumber];
        return next;
      });
      try {
        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        };
        if (provider === "gemini" && apiKey.trim()) {
          headers["x-gemini-api-key"] = apiKey.trim();
        }

        const res = await fetch("/api/illustrate", {
          method: "POST",
          headers,
          body: JSON.stringify({
            provider,
            prompt: targetPage.illustrationPrompt,
            artStyle: chapter.artStyle,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "No se pudo generar la ilustración.");
        }

        const imageUrl = data.imageUrl as string;
        if (data.notice) {
          setPageNotices((prev) => ({ ...prev, [pageNumber]: data.notice }));
        } else {
          setPageNotices((prev) => {
            const next = { ...prev };
            delete next[pageNumber];
            return next;
          });
        }

        const applyImage = (ch: AdaptedChapter): AdaptedChapter => ({
          ...ch,
          pages: ch.pages.map((p) =>
            p.pageNumber === pageNumber ? { ...p, illustrationUrl: imageUrl } : p
          ),
        });

        setActiveChapter((prev) => {
          if (!prev || prev.id !== chapter.id) return prev;
          const updated = applyImage(prev);
          if (!updated.isDemo) {
            saveChapter(updated);
          }
          return updated;
        });

        setSavedChapters((prev) =>
          prev.map((ch) => (ch.id === chapter.id ? applyImage(ch) : ch))
        );
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "No se pudo generar la ilustración.";
        setPageErrors((prev) => ({ ...prev, [pageNumber]: msg }));
        throw err;
      } finally {
        setGeneratingPages((prev) => ({ ...prev, [pageNumber]: false }));
      }
    },
    [apiKey, provider]
  );

  const handleChapterCreated = async (
    newChapter: AdaptedChapter,
    autoIllustrate: boolean
  ) => {
    await saveChapter(newChapter);
    setSavedChapters((prev) => [newChapter, ...prev]);
    openChapter(newChapter);

    if (autoIllustrate && isEngineReady) {
      // Paint illustrations sequentially in the background so user can start reading page 1 right away
      (async () => {
        for (const page of newChapter.pages) {
          try {
            await generateIllustrationForPage(newChapter, page.pageNumber);
          } catch (err) {
            console.warn(
              `Ilustración omitida para página ${page.pageNumber}:`,
              err
            );
          }
        }
      })();
    }
  };

  const handleSwitchAgeInReader = async (newAge: AgeGroup) => {
    if (!activeChapter) return;

    // Instant switch for any pre-loaded public-domain classic in DEMO_CATALOG!
    if (activeChapter.demoVariantGroup) {
      const matchedDemo = getDemoChapter(activeChapter.demoVariantGroup, newAge);
      if (matchedDemo) {
        setSelectedDemoAge(newAge);
        setActiveChapter(matchedDemo);
        return;
      }
    }

    // For custom chapters, re-adapt from the saved sourceExcerpt using active engine
    if (!activeChapter.sourceExcerpt) return;
    if (!isEngineReady) {
      setApiModalOpen(true);
      return;
    }

    setIsSwitchingAge(true);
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
          bookTitle: activeChapter.bookTitle,
          author: activeChapter.author,
          chapterTitle: activeChapter.chapterTitle,
          sourceText: activeChapter.sourceExcerpt,
          ageGroup: newAge,
          narrativeStyle: activeChapter.narrativeStyle,
          artStyle: activeChapter.artStyle,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al re-adaptar.");
      }
      const adapted = data.chapter as AdaptedChapter;
      await saveChapter(adapted);
      setSavedChapters((prev) => [adapted, ...prev]);
      setActiveChapter(adapted);
    } catch (err) {
      console.error("Error switching age:", err);
    } finally {
      setIsSwitchingAge(false);
    }
  };

  const handleDeleteSavedChapter = async (
    e: React.MouseEvent,
    id: string
  ) => {
    e.stopPropagation();
    await deleteChapter(id);
    clearReadingProgress(id);
    setReadingProgress((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setSavedChapters((prev) => prev.filter((c) => c.id !== id));
    if (activeChapter?.id === id) {
      setActiveChapter(null);
      setView("library");
    }
  };

  const demoChapters = DEMO_CATALOG.map(
    (entry) => entry.chapters[selectedDemoAge]
  );

  const coverAccentBadge: Record<
    AdaptedChapter["coverAccent"],
    { dot: string; eyebrow: string }
  > = {
    sky: { dot: "bg-slate-warm-ink", eyebrow: "text-slate-warm-ink" },
    amber: { dot: "bg-lumen", eyebrow: "text-terracotta" },
    emerald: { dot: "bg-sage", eyebrow: "text-sage-deep" },
    rose: { dot: "bg-wax", eyebrow: "text-wax" },
  };

  return (
    <div className="min-h-screen">
      {/* HEADER */}
      <header className="no-print sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => setView("library")}
            className="flex items-center gap-3 text-left"
          >
            <div className="lumen-glow flex h-10 w-10 items-center justify-center rounded-xl text-white">
              <BookOpen className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div>
              <span className="font-storybook block text-lg font-semibold leading-none tracking-[-0.01em] text-ink">
                Lumen
              </span>
              <span className="font-storybook mt-0.5 block text-xs font-normal italic text-ink-soft">
                Ciencia para mentes curiosas
              </span>
            </div>
          </button>

          <nav className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setView("library")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                view === "library"
                  ? "bg-ink text-white"
                  : "text-ink-soft hover:bg-raised hover:text-ink"
              }`}
            >
              <Library className="h-4 w-4" />
              Biblioteca
            </button>
            <button
              type="button"
              onClick={() => setView("adapt")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                view === "adapt"
                  ? "btn-ink-primary"
                  : "border border-line-strong bg-lumen-soft/65 text-terracotta hover:bg-lumen-soft"
              }`}
            >
              <PlusCircle className="h-4 w-4" />
              Adaptar libro
            </button>
            <button
              type="button"
              onClick={() => setApiModalOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                isEngineReady
                  ? "border-sage/30 bg-sage-soft text-sage-deep hover:bg-sage/15"
                  : "border-line bg-page text-ink-soft hover:bg-raised hover:text-ink"
              }`}
              title="Configurar motor de IA (Antigravity CLI o Gemini API)"
            >
              {provider === "agy" ? (
                <Terminal className="h-3.5 w-3.5" />
              ) : (
                <KeyRound className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {provider === "agy"
                  ? hasAgyCli
                    ? "agy CLI listo"
                    : "agy CLI"
                  : isEngineReady
                    ? "Gemini API"
                    : "Motor IA"}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN VIEWS */}
      {view === "reader" && activeChapter ? (
        <BookReader
          key={activeChapter.id}
          chapter={activeChapter}
          initialPageIndex={readingProgress[activeChapter.id] ?? 0}
          onPageChange={handlePageChange}
          onBack={() => setView("library")}
          onSwitchAge={handleSwitchAgeInReader}
          isSwitchingAge={isSwitchingAge}
          onGenerateIllustration={(pageNum) =>
            generateIllustrationForPage(activeChapter, pageNum)
          }
          generatingPages={generatingPages}
          pageNotices={pageNotices}
          pageErrors={pageErrors}
          hasApiKey={isEngineReady}
          onOpenApiKeyModal={() => setApiModalOpen(true)}
        />
      ) : view === "adapt" ? (
        <AdaptStudio
          provider={provider}
          hasAgyCli={hasAgyCli}
          apiKey={apiKey}
          hasServerKey={hasServerKey}
          onOpenApiKeyModal={() => setApiModalOpen(true)}
          onChapterCreated={handleChapterCreated}
        />
      ) : (
        /* LIBRARY & HERO VIEW */
        <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
          {/* Editorial Hero */}
          <section className="mb-10 flex flex-col justify-between gap-6 rounded-[1.5rem] border border-line bg-page/80 p-6 shadow-[var(--shadow-paper)] sm:p-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lumen-soft px-3.5 py-1 text-xs font-semibold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-terracotta" />
                Libros de ciencia adaptados con rigor y magia
              </span>
              <h1 className="font-storybook mt-3 text-balance text-4xl font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-5xl">
                Grandes libros de ciencia, contados para chicos{" "}
                <em className="font-normal italic text-terracotta">curiosos</em>
                .
              </h1>
              <p className="mt-3.5 text-base leading-relaxed text-ink-soft sm:text-lg">
                Empezá leyendo nuestros{" "}
                <strong className="font-semibold text-ink">
                  {DEMO_CATALOG.length} clásicos científicos en dominio público
                </strong>{" "}
                (Darwin, Faraday y Galileo), o subí cualquier capítulo para
                convertirlo en un libro ilustrado interactivo según la edad.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href="#clasicos-iniciales"
                className="btn-ink-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                Explorar clásicos
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setView("adapt")}
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-page px-5 py-3 text-sm font-semibold text-ink shadow-[var(--shadow-paper)] transition hover:bg-raised"
              >
                <PlusCircle className="h-4 w-4 text-terracotta" />
                Adaptar mi propio libro
              </button>
            </div>
          </section>

          {/* PUBLIC-DOMAIN SCIENTIFIC CLASSICS CATALOG */}
          <section id="clasicos-iniciales" className="mb-12 scroll-mt-24">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow-caps inline-flex items-center gap-1.5 text-xs text-terracotta">
                  <Sparkle className="h-3.5 w-3.5 fill-lumen text-lumen" />
                  Dominio público · Listos para leer sin configurar IA
                </p>
                <h2 className="font-storybook mt-1 text-2xl font-semibold tracking-[-0.015em] text-ink sm:text-3xl">
                  Clásicos científicos ilustrados
                </h2>
                <p className="mt-1 text-sm text-ink-soft">
                  Probá cambiar la edad para ver cómo se adapta cada clásico con
                  vocabulario, glosario y preguntas a medida.
                </p>
              </div>

              {/* Shared Age Selector for the Classics Shelf */}
              <div className="flex flex-col items-start gap-1.5 sm:items-end">
                <span className="eyebrow-caps text-xs text-ink-soft">
                  Edad de lectura: {AGE_GROUP_META[selectedDemoAge].badge}
                </span>
                <div
                  className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-page p-1 shadow-[var(--shadow-paper)]"
                  role="group"
                  aria-label="Elegir edad para los clásicos científicos"
                >
                  {(["5-7", "8-10", "11-13"] as AgeGroup[]).map((age) => (
                    <button
                      key={age}
                      type="button"
                      onClick={() => setSelectedDemoAge(age)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        selectedDemoAge === age
                          ? "bg-terracotta text-white shadow-xs"
                          : "text-ink-soft hover:bg-raised hover:text-ink"
                      }`}
                    >
                      {AGE_GROUP_META[age].shortLabel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {demoChapters.map((ch) => {
                const savedIdx = readingProgress[ch.id] ?? 0;
                const isDone = savedIdx >= ch.pages.length;
                const isInProgress = savedIdx > 0 && !isDone;
                const accent = coverAccentBadge[ch.coverAccent];
                const sourceYear = ch.publicDomainSource?.year;
                const sourceAuthor = ch.publicDomainSource?.author ?? ch.author;

                return (
                  <article
                    key={ch.id}
                    onClick={() => openChapter(ch)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openChapter(ch);
                      }
                    }}
                    className="book-shadow group flex cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border border-line bg-page transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-raised">
                      {ch.pages[0]?.illustrationUrl && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={ch.pages[0].illustrationUrl}
                          alt={`Ilustración de portada de ${ch.bookTitle} de ${sourceAuthor}`}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                      )}
                      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-line/80 bg-page/95 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-[var(--shadow-paper)] backdrop-blur-xs">
                        <span
                          className={`h-2 w-2 rounded-full ${accent.dot}`}
                          aria-hidden="true"
                        />
                        Dominio público{sourceYear ? ` · ${sourceYear}` : ""}
                      </div>
                      <span className="absolute right-3 top-3 rounded-full border border-line/80 bg-page/95 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur-xs">
                        {AGE_GROUP_META[ch.ageGroup].shortLabel}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className={`eyebrow-caps text-xs ${accent.eyebrow}`}>
                          {sourceAuthor}
                        </p>
                        <h3 className="font-storybook mt-1 text-xl font-semibold leading-snug tracking-[-0.015em] text-ink">
                          {ch.bookTitle}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-terracotta">
                          {ch.chapterTitle}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                          {ch.summary}
                        </p>
                      </div>

                      <div className="mt-5">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-ink-soft">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {ch.readingMinutes} min · {ch.pages.length} págs.
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <BookMarked className="h-3.5 w-3.5 text-terracotta" />
                            {ch.glossary.length} términos
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <HelpCircle className="h-3.5 w-3.5 text-sage" />
                            {ch.questions.length} preguntas
                          </span>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-4">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                            {isDone ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5 text-sage" />
                                <span className="text-sage-deep">
                                  Completado
                                </span>
                              </>
                            ) : isInProgress ? (
                              <>
                                <Bookmark className="h-3.5 w-3.5 text-lumen" />
                                <span>
                                  Pág. {savedIdx + 1} de {ch.pages.length}
                                </span>
                              </>
                            ) : (
                              "Listo para leer"
                            )}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-white transition group-hover:bg-terracotta">
                            {savedIdx > 0 ? "Continuar" : "Abrir libro"}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* HOW IT WORKS STRIP */}
          <section className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: FileUp,
                title: "Subí o pegá cualquier capítulo",
                desc: "Compatible con PDF, EPUB, TXT o texto pegado. Detectamos capítulos automáticamente.",
              },
              {
                icon: SlidersHorizontal,
                title: "Adaptación fiel por edad",
                desc: "Cambiá entre 5–7, 8–10 o 11–13 años sin perder el rigor científico del libro original.",
              },
              {
                icon: Palette,
                title: "Ilustraciones, glosario y voz",
                desc: "Palabras científicas interactivas, preguntas curiosas, lectura en voz alta y versión imprimible.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[1.25rem] border border-line bg-page/95 p-5 shadow-[var(--shadow-paper)]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lumen-soft text-terracotta">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-storybook mt-3 text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </section>

          {/* USER'S SAVED ADAPTED CHAPTERS */}
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-storybook text-2xl font-semibold tracking-[-0.015em] text-ink">
                  Tu biblioteca adaptada
                </h2>
                <p className="text-sm text-ink-soft">
                  Los capítulos que adaptes quedan guardados en este navegador
                  con sus ilustraciones y tu avance de lectura.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setView("adapt")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-lumen-soft/65 px-4 py-2 text-xs font-semibold text-terracotta transition hover:bg-lumen-soft"
              >
                <PlusCircle className="h-4 w-4" />
                Nuevo capítulo
              </button>
            </div>

            {savedChapters.length === 0 ? (
              <div className="rounded-[1.25rem] border border-dashed border-line-strong bg-page/75 p-8 text-center">
                <p className="font-storybook text-lg font-semibold text-ink">
                  Todavía no creaste adaptaciones propias
                </p>
                <p className="mx-auto mt-1 max-w-md text-sm text-ink-soft">
                  Podés empezar leyendo los clásicos ilustrados de{" "}
                  <strong className="font-semibold text-ink">
                    Darwin, Faraday y Galileo
                  </strong>{" "}
                  arriba, o ir al estudio para cargar tu primer libro de ciencia.
                </p>
                <button
                  type="button"
                  onClick={() => setView("adapt")}
                  className="btn-ink-primary mt-4 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
                >
                  <Sparkles className="h-4 w-4" />
                  Ir al estudio de adaptación
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {savedChapters.map((ch) => {
                  const savedIdx = readingProgress[ch.id] ?? 0;
                  const isDone = savedIdx >= ch.pages.length;
                  const isInProgress = savedIdx > 0 && !isDone;
                  return (
                    <div
                      key={ch.id}
                      onClick={() => openChapter(ch)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === "Enter" && openChapter(ch)}
                      className="group flex cursor-pointer flex-col overflow-hidden rounded-[1.25rem] border border-line bg-page shadow-[var(--shadow-paper)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-raised">
                        {ch.pages[0]?.illustrationUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={ch.pages[0].illustrationUrl}
                            alt={ch.chapterTitle}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-paper to-raised">
                            <BookOpen
                              className="h-12 w-12 text-terracotta/40"
                              strokeWidth={1.25}
                            />
                          </div>
                        )}
                        <span className="absolute left-3 top-3 rounded-full border border-line/80 bg-page/95 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur-xs">
                          {AGE_GROUP_META[ch.ageGroup].shortLabel}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteSavedChapter(e, ch.id)}
                          className="absolute right-3 top-3 rounded-full bg-page/90 p-1.5 text-ink-soft opacity-0 transition hover:bg-wax-soft hover:text-wax group-hover:opacity-100"
                          title="Eliminar de la biblioteca"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <p className="eyebrow-caps text-xs text-terracotta">
                            {ch.bookTitle}
                          </p>
                          <h3 className="font-storybook mt-0.5 text-lg font-semibold text-ink">
                            {ch.chapterTitle}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">
                            {ch.summary}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-medium text-ink-soft">
                          <span className="inline-flex items-center gap-1.5">
                            {isDone ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5 text-sage" />
                                <span className="text-sage-deep">
                                  Completado ({ch.pages.length} págs.)
                                </span>
                              </>
                            ) : isInProgress ? (
                              <>
                                <Bookmark className="h-3.5 w-3.5 text-lumen" />
                                <span>
                                  Pág. {savedIdx + 1} de {ch.pages.length}
                                </span>
                              </>
                            ) : (
                              `${ch.pages.length} páginas`
                            )}
                          </span>
                          <span className="font-semibold text-terracotta group-hover:underline">
                            {savedIdx > 0 ? "Continuar →" : "Abrir →"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </main>
      )}

      <ApiKeyModal
        isOpen={apiModalOpen}
        onClose={() => setApiModalOpen(false)}
        provider={provider}
        onChangeProvider={handleChangeProvider}
        hasAgyCli={hasAgyCli}
        agyPath={agyPath}
        apiKey={apiKey}
        hasServerKey={hasServerKey}
        onSaveKey={handleSaveApiKey}
      />
    </div>
  );
}
