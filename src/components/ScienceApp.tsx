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
  type AdaptedChapter,
  type AgeGroup,
  type AiProvider,
} from "@/types/book";
import {
  LOCALES,
  LOCALE_META,
  getAgeGroupMeta,
} from "@/lib/i18n";
import { useLocale } from "./LocaleProvider";
import {
  DEMO_BEAGLE_CHAPTERS,
  DEMO_VARIANT_GROUP,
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
  const { locale, setLocale, t } = useLocale();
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
          throw new Error(data.error || t.errors.illustrateError);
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
            : t.errors.illustrateError;
        setPageErrors((prev) => ({ ...prev, [pageNumber]: msg }));
        throw err;
      } finally {
        setGeneratingPages((prev) => ({ ...prev, [pageNumber]: false }));
      }
    },
    [apiKey, provider, t.errors.illustrateError]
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

    // Instant switch for our pre-loaded demo chapter!
    if (activeChapter.demoVariantGroup === DEMO_VARIANT_GROUP) {
      setSelectedDemoAge(newAge);
      setActiveChapter(DEMO_BEAGLE_CHAPTERS[newAge]);
      return;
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
          language: activeChapter.language || locale,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t.errors.reAdaptError);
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

  const featuredDemo = DEMO_BEAGLE_CHAPTERS[selectedDemoAge];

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
                {t.header.tagline}
              </span>
            </div>
          </button>

          <nav className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setView("library")}
              title={t.header.library}
              aria-label={t.header.library}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
                view === "library"
                  ? "bg-ink text-white"
                  : "text-ink-soft hover:bg-raised hover:text-ink"
              }`}
            >
              <Library className="h-4 w-4" />
              <span className="hidden sm:inline">
                {t.header.library}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setView("adapt")}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
                view === "adapt"
                  ? "btn-ink-primary"
                  : "border border-line-strong bg-lumen-soft/65 text-terracotta hover:bg-lumen-soft"
              }`}
            >
              <PlusCircle className="h-4 w-4" />
              {t.header.adaptBook}
            </button>
            <button
              type="button"
              onClick={() => setApiModalOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition sm:px-3 ${
                isEngineReady
                  ? "border-sage/30 bg-sage-soft text-sage-deep hover:bg-sage/15"
                  : "border-line bg-page text-ink-soft hover:bg-raised hover:text-ink"
              }`}
              title={t.header.engineTooltip}
              aria-label={t.header.engineTooltip}
            >
              {provider === "agy" ? (
                <Terminal className="h-3.5 w-3.5" />
              ) : (
                <KeyRound className="h-3.5 w-3.5" />
              )}
              <span className="hidden md:inline">
                {provider === "agy"
                  ? hasAgyCli
                    ? t.header.agyReady
                    : t.header.agyCli
                  : isEngineReady
                    ? t.header.geminiApi
                    : t.header.aiEngine}
              </span>
            </button>

            <div
              className="inline-flex items-center rounded-xl border border-line bg-paper p-0.5"
              role="group"
              aria-label={t.header.languageSwitcherAria}
            >
              {LOCALES.map((loc) => {
                const active = locale === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocale(loc)}
                    aria-pressed={active}
                    title={LOCALE_META[loc].nativeName}
                    className={`rounded-lg px-2 py-1 text-[11px] font-bold tracking-wide transition sm:px-2.5 sm:text-xs ${
                      active
                        ? "bg-terracotta text-white shadow-xs"
                        : "text-ink-soft hover:bg-raised hover:text-ink"
                    }`}
                  >
                    {LOCALE_META[loc].code}
                  </button>
                );
              })}
            </div>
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
          <section className="mb-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lumen-soft px-3.5 py-1 text-xs font-semibold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-terracotta" />
                {t.hero.badge}
              </span>
              <h1 className="font-storybook mt-3 text-balance text-4xl font-semibold leading-[1.12] tracking-[-0.015em] text-ink sm:text-5xl">
                {t.hero.titleBefore}
                <em className="font-normal italic text-terracotta">
                  {t.hero.titleAccent}
                </em>
                {t.hero.titleAfter}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
                {t.hero.descriptionBefore}
                <strong className="font-semibold text-ink">
                  {t.hero.descriptionBook}
                </strong>
                {t.hero.descriptionAfter}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openChapter(featuredDemo)}
                  className="btn-ink-primary inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold"
                >
                  {t.hero.ctaReadDemo}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setView("adapt")}
                  className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-page px-5 py-3.5 text-sm font-semibold text-ink shadow-[var(--shadow-paper)] transition hover:bg-raised"
                >
                  <PlusCircle className="h-4 w-4 text-terracotta" />
                  {t.hero.ctaAdaptOwn}
                </button>
              </div>
            </div>

            {/* Featured Interactive Book Card: El viaje del Beagle (Public Domain) */}
            <div className="lg:col-span-6">
              <div className="book-shadow overflow-hidden rounded-[1.25rem] border border-line bg-page">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-raised">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/illustrations/beagle/page-1.svg"
                    alt={t.featuredDemo.coverAlt}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-line/80 bg-page/95 px-3 py-1 text-xs font-semibold text-ink shadow-[var(--shadow-paper)] backdrop-blur-xs">
                    <Sparkle className="h-3.5 w-3.5 fill-lumen text-lumen" />
                    {t.featuredDemo.badge}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="eyebrow-caps text-xs text-terracotta">
                      {t.featuredDemo.authorMeta}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-soft">
                      <Clock className="h-3.5 w-3.5" />
                      {t.featuredDemo.readingMeta(
                        featuredDemo.readingMinutes,
                        featuredDemo.pages.length
                      )}
                    </span>
                  </div>
                  <h2 className="font-storybook mt-1 text-2xl font-semibold tracking-[-0.015em] text-ink">
                    {t.featuredDemo.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {featuredDemo.summary}
                  </p>

                  {/* Choose age right on the card */}
                  <div className="mt-4">
                    <p className="eyebrow-caps mb-2 text-xs text-ink-soft">
                      {t.featuredDemo.chooseAgePrompt}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {(["5-7", "8-10", "11-13"] as AgeGroup[]).map((age) => (
                        <button
                          key={age}
                          type="button"
                          onClick={() => setSelectedDemoAge(age)}
                          className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                            selectedDemoAge === age
                              ? "border-terracotta bg-terracotta text-white"
                              : "border-line bg-paper text-ink hover:border-line-strong hover:bg-raised"
                          }`}
                        >
                          {getAgeGroupMeta(locale, age).shortLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <div className="flex items-center gap-3 text-xs font-medium text-ink-soft">
                      <span className="inline-flex items-center gap-1">
                        <BookMarked className="h-3.5 w-3.5 text-terracotta" />
                        {t.featuredDemo.termsCount(featuredDemo.glossary.length)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <HelpCircle className="h-3.5 w-3.5 text-sage" />
                        {t.featuredDemo.questionsCount(
                          featuredDemo.questions.length
                        )}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openChapter(featuredDemo)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-ink/90"
                    >
                      {(readingProgress[featuredDemo.id] ?? 0) > 0
                        ? (readingProgress[featuredDemo.id] ?? 0) >=
                          featuredDemo.pages.length
                          ? t.featuredDemo.continueQuestions
                          : t.featuredDemo.continuePage(
                              (readingProgress[featuredDemo.id] ?? 0) + 1
                            )
                        : t.featuredDemo.openBook(
                            getAgeGroupMeta(locale, selectedDemoAge).shortLabel
                          )}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* HOW IT WORKS STRIP */}
          <section className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: FileUp,
                title: t.howItWorks.uploadTitle,
                desc: t.howItWorks.uploadDesc,
              },
              {
                icon: SlidersHorizontal,
                title: t.howItWorks.ageTitle,
                desc: t.howItWorks.ageDesc,
              },
              {
                icon: Palette,
                title: t.howItWorks.mediaTitle,
                desc: t.howItWorks.mediaDesc,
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
                  {t.library.heading}
                </h2>
                <p className="text-sm text-ink-soft">
                  {t.library.subheading}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setView("adapt")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-lumen-soft/65 px-4 py-2 text-xs font-semibold text-terracotta transition hover:bg-lumen-soft"
              >
                <PlusCircle className="h-4 w-4" />
                {t.library.newChapter}
              </button>
            </div>

            {savedChapters.length === 0 ? (
              <div className="rounded-[1.25rem] border border-dashed border-line-strong bg-page/75 p-8 text-center">
                <p className="font-storybook text-lg font-semibold text-ink">
                  {t.library.emptyTitle}
                </p>
                <p className="mx-auto mt-1 max-w-md text-sm text-ink-soft">
                  {t.library.emptyDescBefore}
                  <strong className="font-semibold text-ink">
                    {t.library.emptyDescBook}
                  </strong>
                  {t.library.emptyDescAfter}
                </p>
                <button
                  type="button"
                  onClick={() => setView("adapt")}
                  className="btn-ink-primary mt-4 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
                >
                  <Sparkles className="h-4 w-4" />
                  {t.library.emptyCta}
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
                        <div className="absolute left-3 top-3 flex items-center gap-1.5">
                          <span className="rounded-full border border-line/80 bg-page/95 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur-xs">
                            {getAgeGroupMeta(locale, ch.ageGroup).shortLabel}
                          </span>
                          {ch.language && (
                            <span className="rounded-full border border-line/80 bg-page/95 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-terracotta backdrop-blur-xs">
                              {LOCALE_META[ch.language].code}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteSavedChapter(e, ch.id)}
                          className="absolute right-3 top-3 rounded-full bg-page/90 p-1.5 text-ink-soft opacity-0 transition hover:bg-wax-soft hover:text-wax group-hover:opacity-100"
                          title={t.library.deleteTitle}
                          aria-label={t.library.deleteAria}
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
                                  {t.library.completed(ch.pages.length)}
                                </span>
                              </>
                            ) : isInProgress ? (
                              <>
                                <Bookmark className="h-3.5 w-3.5 text-lumen" />
                                <span>
                                  {t.library.pageProgress(
                                    savedIdx + 1,
                                    ch.pages.length
                                  )}
                                </span>
                              </>
                            ) : (
                              t.library.pagesCount(ch.pages.length)
                            )}
                          </span>
                          <span className="font-semibold text-terracotta group-hover:underline">
                            {savedIdx > 0
                              ? t.library.continueAction
                              : t.library.openAction}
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
