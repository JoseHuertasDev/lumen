import {
  AGE_GROUP_META,
  ART_STYLE_META,
  CHAPTER_LENGTH_META,
  NARRATIVE_STYLE_META,
  type AgeGroup,
  type ArtStyle,
  type ChapterLength,
  type Locale,
  type NarrativeStyle,
} from "@/types/book";

export type { Locale };

export const LOCALES: Locale[] = ["es", "en", "pt"];

export const LOCALE_META: Record<
  Locale,
  { code: string; nativeName: string; promptName: string }
> = {
  es: { code: "ES", nativeName: "Español", promptName: "Español" },
  en: { code: "EN", nativeName: "English", promptName: "English" },
  pt: { code: "PT", nativeName: "Português", promptName: "Português" },
};

export function isLocale(value: unknown): value is Locale {
  return value === "es" || value === "en" || value === "pt";
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return "es";
  const candidate = (
    navigator.language ||
    navigator.languages?.[0] ||
    ""
  ).toLowerCase();
  if (candidate.startsWith("pt")) return "pt";
  if (candidate.startsWith("en")) return "en";
  return "es";
}

export function getSpeechLang(locale: Locale): string {
  switch (locale) {
    case "en":
      return "en-US";
    case "pt":
      return "pt-BR";
    case "es":
    default:
      return "es-AR";
  }
}

export function getNumberLocale(locale: Locale): string {
  return getSpeechLang(locale);
}

export function getDidYouKnowSpeechPrefix(locale: Locale): string {
  switch (locale) {
    case "en":
      return "Did you know?";
    case "pt":
      return "Você sabia?";
    case "es":
    default:
      return "¿Sabías qué?";
  }
}

export interface AgeGroupMetaItem {
  label: string;
  shortLabel: string;
  badge: string;
  description: string;
  emoji: string;
}

export interface NarrativeStyleMetaItem {
  label: string;
  description: string;
  emoji: string;
}

export interface ArtStyleMetaItem {
  label: string;
  promptDirective: string;
  emoji: string;
}

export interface ChapterLengthMetaItem {
  label: string;
  pagesHint: string;
  description: string;
  emoji: string;
}

export interface Dictionary {
  header: {
    tagline: string;
    library: string;
    adaptBook: string;
    engineTooltip: string;
    agyReady: string;
    agyCli: string;
    geminiApi: string;
    aiEngine: string;
    languageSwitcherAria: string;
  };
  hero: {
    badge: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    descriptionBefore: string;
    descriptionBook: string;
    descriptionAfter: string;
    ctaReadDemo: string;
    ctaAdaptOwn: string;
  };
  featuredDemo: {
    coverAlt: string;
    badge: string;
    authorMeta: string;
    readingMeta: (minutes: number, pages: number) => string;
    title: string;
    chooseAgePrompt: string;
    termsCount: (count: number) => string;
    questionsCount: (count: number) => string;
    continueQuestions: string;
    continuePage: (page: number) => string;
    openBook: (ageShortLabel: string) => string;
  };
  howItWorks: {
    uploadTitle: string;
    uploadDesc: string;
    ageTitle: string;
    ageDesc: string;
    mediaTitle: string;
    mediaDesc: string;
  };
  library: {
    heading: string;
    subheading: string;
    newChapter: string;
    emptyTitle: string;
    emptyDescBefore: string;
    emptyDescBook: string;
    emptyDescAfter: string;
    emptyCta: string;
    deleteTitle: string;
    deleteAria: string;
    completed: (pages: number) => string;
    pageProgress: (current: number, total: number) => string;
    pagesCount: (pages: number) => string;
    continueAction: string;
    openAction: string;
  };
  studio: {
    badge: string;
    title: string;
    subtitle: string;
    loadDarwinSample: string;
    agyBannerTitle: string;
    agyBannerDesc: string;
    changeEngine: string;
    setupBannerTitle: string;
    setupBannerDesc: string;
    configureEngine: string;
    step1Title: string;
    modePaste: string;
    modeUpload: string;
    bookTitleLabel: string;
    bookTitlePlaceholder: string;
    authorLabel: string;
    authorPlaceholder: string;
    chapterLabel: string;
    chapterPlaceholder: string;
    extractingFile: (fileName: string) => string;
    dropzoneTitle: string;
    dropzoneDescBefore: string;
    dropzoneFormats: string;
    dropzoneDescAfter: string;
    detectedSectionsPrompt: (count: number) => string;
    wordsShort: (count: number) => string;
    sourceTextLabel: string;
    counterText: (words: string, chars: string, maxChars: string) => string;
    exceedsLimitWarning: (maxChars: string) => string;
    sourceTextPlaceholder: string;
    step2Title: string;
    targetAgeLabel: string;
    outputLanguageLabel: string;
    outputLanguageHint: string;
    chapterLengthLabel: string;
    narrativeStyleLabel: string;
    artStyleLabel: string;
    autoIllustrateLabel: (engineName: string) => string;
    engineNameAgy: string;
    engineNameGemini: string;
    adaptingAgy: string;
    adaptingGemini: string;
    createBookCta: (ageShortLabel: string) => string;
    minCharsError: string;
    readFileError: string;
    processFileError: string;
    adaptError: string;
    unexpectedAdaptError: string;
    defaultBookTitle: string;
    defaultChapterTitle: string;
  };
  reader: {
    backToLibrary: string;
    switchAgeAria: string;
    glossaryButton: (count: number) => string;
    listenTooltip: string;
    pauseVoice: string;
    listen: string;
    printTooltip: string;
    printPdf: string;
    downloadEpubTooltip: string;
    downloadEpub: string;
    generatingEpub: string;
    epubError: string;
    closeErrorAria: string;
    switchingAgeBanner: string;
    scientificConceptPrefix: string;
    pageOf: (page: number, total: number) => string;
    paintingAi: (elapsedSec: number) => string;
    paintingHint: string;
    invalidImageError: string;
    illustrationReady: string;
    illustrateWithAi: string;
    regenerateTooltip: string;
    reillustrateAi: string;
    regenerateIllustration: string;
    tapHighlightedWords: string;
    scientificWordEyebrow: string;
    closeDefinitionAria: string;
    examplePrefix: string;
    didYouKnow: string;
    challengeBadge: string;
    curiousQuestionsTitle: string;
    retry: string;
    chapterCompleted: string;
    scoreResult: (correct: number, total: number) => string;
    tryQuestionsPrompt: string;
    familyDiscussionTitle: string;
    learnedWordsTitle: string;
    readAgain: string;
    exploreMoreChapters: string;
    previousPage: string;
    goToPageTooltip: (pageNumber: number, heading: string) => string;
    questionsTab: string;
    goToQuestions: string;
    nextPage: string;
    chapterDictionaryEyebrow: string;
    simpleGlossaryTitle: string;
    closeGlossaryAria: string;
    printAdaptationFor: (ageLabel: string) => string;
    printBasedOn: (author: string) => string;
    printPagePrefix: (pageNumber: number) => string;
    printExampleAbbr: string;
    illustrateError: string;
  };
  glossary: {
    termTooltip: (term: string) => string;
  };
  apiModal: {
    closeAria: string;
    title: string;
    subtitle: string;
    agyTitle: string;
    agyDescBefore: string;
    agyDescAfter: string;
    agyDetected: string;
    agyNotFound: string;
    geminiTitle: string;
    geminiDesc: string;
    keyConfigured: string;
    keyRequired: string;
    agyReadyTitle: string;
    agyReadyDescBefore: string;
    agyReadyDescAfter: string;
    serverKeyDetected: string;
    serverKeyHint: string;
    keyInputLabel: string;
    keyInputPlaceholder: string;
    localStorageNoteBefore: string;
    localStorageNoteAfter: string;
    getKeyLink: string;
    localModeNote: string;
    clearKey: string;
    saveConfig: string;
  };
  errors: {
    reAdaptError: string;
    illustrateError: string;
  };
  meta: {
    ageGroups: Record<AgeGroup, Omit<AgeGroupMetaItem, "emoji">>;
    narrativeStyles: Record<NarrativeStyle, Omit<NarrativeStyleMetaItem, "emoji">>;
    artStyles: Record<ArtStyle, { label: string }>;
    chapterLengths: Record<ChapterLength, Omit<ChapterLengthMetaItem, "emoji">>;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  es: {
    header: {
      tagline: "Ciencia para mentes curiosas",
      library: "Biblioteca",
      adaptBook: "Adaptar libro",
      engineTooltip: "Configurar motor de IA (Antigravity CLI o Gemini API)",
      agyReady: "agy CLI listo",
      agyCli: "agy CLI",
      geminiApi: "Gemini API",
      aiEngine: "Motor IA",
      languageSwitcherAria: "Seleccionar idioma de la interfaz",
    },
    hero: {
      badge: "Libros de ciencia adaptados con rigor y magia",
      titleBefore: "Grandes libros de ciencia, contados para chicos ",
      titleAccent: "curiosos",
      titleAfter: ".",
      descriptionBefore:
        "Agarrá cualquier capítulo de divulgación científica para adultos —como ",
      descriptionBook: "“El viaje del Beagle”",
      descriptionAfter:
        " de Charles Darwin— y convertilo en un libro ilustrado interactivo según la edad, con glosario simple y preguntas para pensar juntos.",
      ctaReadDemo: "Leer Cap. 1 de “El viaje del Beagle”",
      ctaAdaptOwn: "Adaptar mi propio libro",
    },
    featuredDemo: {
      coverAlt:
        "Ilustración de portada de El viaje del Beagle de Charles Darwin",
      badge: "Clásico en dominio público listo para leer",
      authorMeta: "Charles Darwin (1839 · Dominio público)",
      readingMeta: (minutes, pages) =>
        `${minutes} min · ${pages} páginas ilustradas`,
      title: "El viaje del Beagle — Capítulo 1",
      chooseAgePrompt: "Probá elegir la edad de lectura:",
      termsCount: (count) => `${count} términos`,
      questionsCount: (count) => `${count} preguntas`,
      continueQuestions: "Continuar (Preguntas)",
      continuePage: (page) => `Continuar (pág. ${page})`,
      openBook: (ageShortLabel) => `Abrir libro (${ageShortLabel})`,
    },
    howItWorks: {
      uploadTitle: "Subí o pegá cualquier capítulo",
      uploadDesc:
        "Compatible con PDF, EPUB, TXT o texto pegado. Detectamos capítulos automáticamente.",
      ageTitle: "Adaptación fiel por edad",
      ageDesc:
        "Cambiá entre 5–7, 8–10 o 11–13 años sin perder el rigor científico del libro original.",
      mediaTitle: "Ilustraciones, glosario y voz",
      mediaDesc:
        "Palabras científicas interactivas, preguntas curiosas, lectura en voz alta y versión imprimible.",
    },
    library: {
      heading: "Tu biblioteca adaptada",
      subheading:
        "Los capítulos que adaptes quedan guardados en este navegador con sus ilustraciones y tu avance de lectura.",
      newChapter: "Nuevo capítulo",
      emptyTitle: "Todavía no creaste adaptaciones propias",
      emptyDescBefore: "Podés empezar leyendo el ejemplo ilustrado de ",
      emptyDescBook: "El viaje del Beagle (Charles Darwin)",
      emptyDescAfter:
        " arriba, o ir al estudio para cargar tu primer libro de ciencia.",
      emptyCta: "Ir al estudio de adaptación",
      deleteTitle: "Eliminar de la biblioteca",
      deleteAria: "Eliminar capítulo de la biblioteca",
      completed: (pages) => `Completado (${pages} págs.)`,
      pageProgress: (current, total) => `Pág. ${current} de ${total}`,
      pagesCount: (pages) => `${pages} páginas`,
      continueAction: "Continuar →",
      openAction: "Abrir →",
    },
    studio: {
      badge: "Estudio de adaptación editorial",
      title: "Transformá un capítulo científico en libro infantil",
      subtitle:
        "Subí un PDF o EPUB, o pegá el texto de cualquier libro de ciencia para adultos. Elegí la edad y creamos páginas ilustradas, glosario interactivo y preguntas curiosas.",
      loadDarwinSample: "Cargar texto de “El viaje del Beagle” (Darwin, Cap. 1)",
      agyBannerTitle: "Motor activo: Antigravity CLI (agy)",
      agyBannerDesc:
        " — sin API key. Usa tu sesión local para adaptar texto y generar ilustraciones.",
      changeEngine: "Cambiar motor",
      setupBannerTitle: "Configurá el motor de IA",
      setupBannerDesc:
        " (Antigravity CLI o Gemini API Key) para generar nuevas adaptaciones e ilustraciones.",
      configureEngine: "Configurar motor",
      step1Title: "1. Contenido del libro original",
      modePaste: "Pegar texto",
      modeUpload: "Subir PDF / EPUB / TXT",
      bookTitleLabel: "Título del libro",
      bookTitlePlaceholder: "Ej: El viaje del Beagle",
      authorLabel: "Autor / Autores",
      authorPlaceholder: "Ej: Charles Darwin",
      chapterLabel: "Capítulo",
      chapterPlaceholder: "Ej: Capítulo 1",
      extractingFile: (fileName) => `Extrayendo capítulos de ${fileName}…`,
      dropzoneTitle: "Arrastrá un libro aquí o hacé clic para elegir archivo",
      dropzoneDescBefore: "Soporta ",
      dropzoneFormats: "PDF, EPUB, TXT y Markdown",
      dropzoneDescAfter: ". Detectamos los capítulos automáticamente.",
      detectedSectionsPrompt: (count) =>
        `Elegí qué capítulo o sección querés adaptar (${count} detectados):`,
      wordsShort: (count) => `${count} pal.`,
      sourceTextLabel: "Texto del capítulo a adaptar",
      counterText: (words, chars, maxChars) =>
        `${words} palabras · ${chars} / ${maxChars} caracteres`,
      exceedsLimitWarning: (maxChars) =>
        `El texto supera el máximo de ${maxChars} caracteres; se adaptará hasta ese límite (te conviene dividirlo en 2 partes).`,
      sourceTextPlaceholder:
        "Pegá aquí el capítulo o fragmento del libro de ciencia para adultos que querés adaptar para niños…",
      step2Title: "2. Personalizá la adaptación infantil",
      targetAgeLabel: "Edad objetivo",
      outputLanguageLabel: "Idioma del libro adaptado",
      outputLanguageHint:
        "Elegí en qué idioma querés que se escriba el capítulo, su glosario y las preguntas.",
      chapterLengthLabel: "Extensión del libro adaptado",
      narrativeStyleLabel: "Estilo narrativo",
      artStyleLabel: "Estilo de ilustraciones",
      autoIllustrateLabel: (engineName) =>
        `Pintar automáticamente las ilustraciones con ${engineName} al abrir el libro`,
      engineNameAgy: "Antigravity CLI",
      engineNameGemini: "Gemini IA",
      adaptingAgy: "Adaptando capítulo con agy CLI…",
      adaptingGemini: "Adaptando capítulo con Gemini…",
      createBookCta: (ageShortLabel) =>
        `Crear libro ilustrado para ${ageShortLabel}`,
      minCharsError:
        "Pegá o cargá al menos un par de párrafos del libro (mínimo 80 caracteres).",
      readFileError: "No se pudo leer el archivo.",
      processFileError: "Error al procesar el archivo.",
      adaptError: "Error al adaptar el capítulo.",
      unexpectedAdaptError: "Error inesperado al adaptar.",
      defaultBookTitle: "Libro de Ciencia",
      defaultChapterTitle: "Capítulo 1",
    },
    reader: {
      backToLibrary: "Biblioteca",
      switchAgeAria: "Cambiar edad de lectura",
      glossaryButton: (count) => `Glosario (${count})`,
      listenTooltip: "Escuchar esta página en voz alta",
      pauseVoice: "Pausar voz",
      listen: "Escuchar",
      printTooltip: "Imprimir o guardar como PDF",
      printPdf: "Imprimir / PDF",
      downloadEpubTooltip: "Descargar capítulo en formato EPUB para e-readers y tablets",
      downloadEpub: "Descargar EPUB",
      generatingEpub: "Generando EPUB…",
      epubError: "No se pudo generar el archivo EPUB.",
      closeErrorAria: "Cerrar aviso de error",
      switchingAgeBanner: "Re-adaptando el capítulo para la nueva edad…",
      scientificConceptPrefix: "Idea científica:",
      pageOf: (page, total) => `Página ${page} de ${total}`,
      paintingAi: (elapsedSec) =>
        `Pintando ilustración con IA… (${elapsedSec}s)`,
      paintingHint:
        "Suele tardar entre 30 y 50 segundos por página con agy CLI. Podés ir leyendo mientras se dibuja.",
      invalidImageError:
        "La imagen generada llegó con un formato inválido. Probá tocar 'Regenerar ilustración'.",
      illustrationReady: "Ilustración lista para crear",
      illustrateWithAi: "Ilustrar con IA",
      regenerateTooltip: "Generar una nueva ilustración con IA",
      reillustrateAi: "Re-ilustrar con IA",
      regenerateIllustration: "Regenerar ilustración",
      tapHighlightedWords: "Tocá las palabras iluminadas",
      scientificWordEyebrow: "Palabra científica",
      closeDefinitionAria: "Cerrar definición",
      examplePrefix: "Ejemplo:",
      didYouKnow: "¿Sabías qué?",
      challengeBadge: "Desafío de pequeños científicos",
      curiousQuestionsTitle: "Preguntas curiosas",
      retry: "Reintentar",
      chapterCompleted: "¡Capítulo completado!",
      scoreResult: (correct, total) =>
        `¡Lograste ${correct} de ${total} respuestas!`,
      tryQuestionsPrompt: "Probá responder las preguntas curiosas",
      familyDiscussionTitle: "Para charlar en familia",
      learnedWordsTitle: "Palabras científicas que aprendiste hoy",
      readAgain: "Volver a leer desde el inicio",
      exploreMoreChapters: "Explorar más capítulos",
      previousPage: "Página anterior",
      goToPageTooltip: (pageNumber, heading) =>
        `Ir a página ${pageNumber}: ${heading}`,
      questionsTab: "Preguntas",
      goToQuestions: "Ir a preguntas",
      nextPage: "Siguiente página",
      chapterDictionaryEyebrow: "Diccionario del capítulo",
      simpleGlossaryTitle: "Glosario simple",
      closeGlossaryAria: "Cerrar glosario",
      printAdaptationFor: (ageLabel) => `Lumen · Adaptación para ${ageLabel}`,
      printBasedOn: (author) => `Basado en ${author}`,
      printPagePrefix: (pageNumber) => `Página ${pageNumber}`,
      printExampleAbbr: "Ej.:",
      illustrateError: "No se pudo generar la ilustración.",
    },
    glossary: {
      termTooltip: (term) => `Tocá para ver qué significa "${term}"`,
    },
    apiModal: {
      closeAria: "Cerrar",
      title: "Motor de Inteligencia Artificial",
      subtitle: "Elegí cómo querés adaptar capítulos y generar ilustraciones.",
      agyTitle: "Antigravity CLI",
      agyDescBefore: "Sin API key. Usa tu sesión local de ",
      agyDescAfter: " para texto e ilustraciones.",
      agyDetected: "agy detectado en este equipo",
      agyNotFound: "agy no encontrado",
      geminiTitle: "Gemini API Key",
      geminiDesc:
        "Llamadas directas y más rápidas con tu clave de Google AI Studio.",
      keyConfigured: "Clave configurada",
      keyRequired: "Requiere API key",
      agyReadyTitle: "Listo para usar sin API key ni billing extra",
      agyReadyDescBefore: "Lumen ejecuta ",
      agyReadyDescAfter:
        " en modo no-interactivo para adaptar el texto y generar ilustraciones con tu sesión de Antigravity.",
      serverKeyDetected: "Clave detectada en el servidor",
      serverKeyHint: ". Podés dejar vacío el campo para usarla.",
      keyInputLabel: "Tu clave de Google AI Studio (Gemini)",
      keyInputPlaceholder: "AIzaSy...",
      localStorageNoteBefore: "Se guarda solo en tu navegador (",
      localStorageNoteAfter: ") y se envía únicamente a tu servidor local.",
      getKeyLink: "Obtener clave en AI Studio",
      localModeNote: "Modo local con Antigravity CLI",
      clearKey: "Borrar clave",
      saveConfig: "Guardar configuración",
    },
    errors: {
      reAdaptError: "Error al re-adaptar.",
      illustrateError: "No se pudo generar la ilustración.",
    },
    meta: {
      ageGroups: {
        "5-7": {
          label: "5 a 7 años",
          shortLabel: "5–7 años",
          badge: "Pequeños Exploradores",
          description:
            "Frases cortas, tono de cuento cálido, imágenes claras y preguntas simples para leer juntos.",
        },
        "8-10": {
          label: "8 a 10 años",
          shortLabel: "8–10 años",
          badge: "Jóvenes Científicos",
          description:
            "Explicaciones con analogías geniales, datos sorprendentes y vocabulario científico bien explicado.",
        },
        "11-13": {
          label: "11 a 13 años",
          shortLabel: "11–13 años",
          badge: "Mentes Curiosas",
          description:
            "Divulgación ágil con pensamiento crítico, hipótesis reales y conexiones con la biología y la ciencia.",
        },
      },
      narrativeStyles: {
        cuento: {
          label: "Cuento ilustrado",
          description:
            "Narración cálida con personajes y escenas fáciles de imaginar.",
        },
        aventura: {
          label: "Aventura científica",
          description:
            "Como una expedición de detectives investigando un misterio real.",
        },
        curioso: {
          label: "Humor y analogías",
          description:
            "Preguntas divertidas, comparaciones cotidianas y tono juguetón.",
        },
      },
      artStyles: {
        acuarela: { label: "Acuarela clásica" },
        editorial: { label: "Editorial moderno" },
        cuaderno: { label: "Cuaderno naturalista" },
      },
      chapterLengths: {
        corto: {
          label: "Resumen ágil",
          pagesHint: "5–6 páginas ilustradas",
          description:
            "Condensa las ideas principales para una lectura rápida.",
        },
        completo: {
          label: "Adaptación completa",
          pagesHint: "8–12 páginas ilustradas",
          description:
            "Ideal para capítulos largos (15–30 págs.): conserva más ejemplos, anécdotas y pasos del razonamiento científico.",
        },
      },
    },
  },

  en: {
    header: {
      tagline: "Science for curious minds",
      library: "Library",
      adaptBook: "Adapt book",
      engineTooltip: "Configure AI engine (Antigravity CLI or Gemini API)",
      agyReady: "agy CLI ready",
      agyCli: "agy CLI",
      geminiApi: "Gemini API",
      aiEngine: "AI Engine",
      languageSwitcherAria: "Select interface language",
    },
    hero: {
      badge: "Science books adapted with rigor and wonder",
      titleBefore: "Great science books, told for ",
      titleAccent: "curious",
      titleAfter: " kids.",
      descriptionBefore:
        "Take any adult popular-science chapter —like Charles Darwin’s ",
      descriptionBook: "“The Voyage of the Beagle”",
      descriptionAfter:
        "— and turn it into an age-tailored interactive picture book with a simple glossary and questions to explore together.",
      ctaReadDemo: "Read Ch. 1 of “The Voyage of the Beagle”",
      ctaAdaptOwn: "Adapt my own book",
    },
    featuredDemo: {
      coverAlt: "Cover illustration of The Voyage of the Beagle by Charles Darwin",
      badge: "Public-domain classic ready to read",
      authorMeta: "Charles Darwin (1839 · Public domain)",
      readingMeta: (minutes, pages) =>
        `${minutes} min · ${pages} illustrated pages`,
      title: "The Voyage of the Beagle — Chapter 1",
      chooseAgePrompt: "Try picking a reading age:",
      termsCount: (count) => `${count} terms`,
      questionsCount: (count) => `${count} questions`,
      continueQuestions: "Continue (Questions)",
      continuePage: (page) => `Continue (p. ${page})`,
      openBook: (ageShortLabel) => `Open book (${ageShortLabel})`,
    },
    howItWorks: {
      uploadTitle: "Upload or paste any chapter",
      uploadDesc:
        "Works with PDF, EPUB, TXT, or pasted text. Chapters are detected automatically.",
      ageTitle: "Faithful age-tailored adaptation",
      ageDesc:
        "Switch between ages 5–7, 8–10, or 11–13 without losing the scientific rigor of the original book.",
      mediaTitle: "Illustrations, glossary & voice",
      mediaDesc:
        "Interactive science words, curious questions, read-aloud narration, and a printable booklet.",
    },
    library: {
      heading: "Your adapted library",
      subheading:
        "Chapters you adapt are saved locally in this browser along with their illustrations and your reading progress.",
      newChapter: "New chapter",
      emptyTitle: "You haven’t adapted any chapters yet",
      emptyDescBefore: "Start by reading the illustrated sample of ",
      emptyDescBook: "The Voyage of the Beagle (Charles Darwin)",
      emptyDescAfter:
        " above, or head to the studio to bring in your first science book.",
      emptyCta: "Go to the adaptation studio",
      deleteTitle: "Remove from library",
      deleteAria: "Remove chapter from library",
      completed: (pages) => `Completed (${pages} pp.)`,
      pageProgress: (current, total) => `Page ${current} of ${total}`,
      pagesCount: (pages) => `${pages} pages`,
      continueAction: "Continue →",
      openAction: "Open →",
    },
    studio: {
      badge: "Editorial adaptation studio",
      title: "Turn a science chapter into a children’s book",
      subtitle:
        "Upload a PDF or EPUB, or paste text from any adult science book. Choose the age group and we’ll create illustrated pages, an interactive glossary, and curious questions.",
      loadDarwinSample:
        "Load “The Voyage of the Beagle” sample (Darwin, Ch. 1)",
      agyBannerTitle: "Active engine: Antigravity CLI (agy)",
      agyBannerDesc:
        " — no API key needed. Uses your local session to adapt text and generate illustrations.",
      changeEngine: "Switch engine",
      setupBannerTitle: "Set up your AI engine",
      setupBannerDesc:
        " (Antigravity CLI or Gemini API Key) to generate new adaptations and illustrations.",
      configureEngine: "Configure engine",
      step1Title: "1. Original book content",
      modePaste: "Paste text",
      modeUpload: "Upload PDF / EPUB / TXT",
      bookTitleLabel: "Book title",
      bookTitlePlaceholder: "e.g., The Voyage of the Beagle",
      authorLabel: "Author(s)",
      authorPlaceholder: "e.g., Charles Darwin",
      chapterLabel: "Chapter",
      chapterPlaceholder: "e.g., Chapter 1",
      extractingFile: (fileName) => `Extracting chapters from ${fileName}…`,
      dropzoneTitle: "Drag a book here or click to choose a file",
      dropzoneDescBefore: "Supports ",
      dropzoneFormats: "PDF, EPUB, TXT, and Markdown",
      dropzoneDescAfter: ". Chapters are detected automatically.",
      detectedSectionsPrompt: (count) =>
        `Choose which chapter or section to adapt (${count} detected):`,
      wordsShort: (count) => `${count} w.`,
      sourceTextLabel: "Chapter text to adapt",
      counterText: (words, chars, maxChars) =>
        `${words} words · ${chars} / ${maxChars} characters`,
      exceedsLimitWarning: (maxChars) =>
        `The text exceeds the ${maxChars}-character limit; only up to that limit will be adapted (we recommend splitting it into 2 parts).`,
      sourceTextPlaceholder:
        "Paste the adult science book chapter or excerpt you want to adapt for kids…",
      step2Title: "2. Customize the children’s adaptation",
      targetAgeLabel: "Target age",
      outputLanguageLabel: "Adapted book language",
      outputLanguageHint:
        "Choose the language for the adapted chapter, its glossary, and curious questions.",
      chapterLengthLabel: "Adapted book length",
      narrativeStyleLabel: "Narrative style",
      artStyleLabel: "Illustration style",
      autoIllustrateLabel: (engineName) =>
        `Automatically paint illustrations with ${engineName} when opening the book`,
      engineNameAgy: "Antigravity CLI",
      engineNameGemini: "Gemini AI",
      adaptingAgy: "Adapting chapter with agy CLI…",
      adaptingGemini: "Adapting chapter with Gemini…",
      createBookCta: (ageShortLabel) =>
        `Create picture book for ${ageShortLabel}`,
      minCharsError:
        "Please paste or upload at least a couple of paragraphs from the book (minimum 80 characters).",
      readFileError: "Could not read the file.",
      processFileError: "Error processing the file.",
      adaptError: "Failed to adapt the chapter.",
      unexpectedAdaptError: "Unexpected error while adapting.",
      defaultBookTitle: "Science Book",
      defaultChapterTitle: "Chapter 1",
    },
    reader: {
      backToLibrary: "Library",
      switchAgeAria: "Switch reading age",
      glossaryButton: (count) => `Glossary (${count})`,
      listenTooltip: "Listen to this page read aloud",
      pauseVoice: "Pause voice",
      listen: "Listen",
      printTooltip: "Print or save as PDF",
      printPdf: "Print / PDF",
      downloadEpubTooltip: "Download chapter as EPUB for e-readers and tablets",
      downloadEpub: "Download EPUB",
      generatingEpub: "Generating EPUB…",
      epubError: "Could not generate the EPUB file.",
      closeErrorAria: "Close error notice",
      switchingAgeBanner: "Re-adapting the chapter for the new age group…",
      scientificConceptPrefix: "Science idea:",
      pageOf: (page, total) => `Page ${page} of ${total}`,
      paintingAi: (elapsedSec) =>
        `Painting illustration with AI… (${elapsedSec}s)`,
      paintingHint:
        "Usually takes 30–50 seconds per page with agy CLI. Feel free to keep reading while it paints.",
      invalidImageError:
        "The generated image arrived in an invalid format. Try clicking 'Regenerate illustration'.",
      illustrationReady: "Illustration ready to create",
      illustrateWithAi: "Illustrate with AI",
      regenerateTooltip: "Generate a new AI illustration",
      reillustrateAi: "Re-illustrate with AI",
      regenerateIllustration: "Regenerate illustration",
      tapHighlightedWords: "Tap highlighted words",
      scientificWordEyebrow: "Science word",
      closeDefinitionAria: "Close definition",
      examplePrefix: "Example:",
      didYouKnow: "Did you know?",
      challengeBadge: "Young scientists challenge",
      curiousQuestionsTitle: "Curious questions",
      retry: "Try again",
      chapterCompleted: "Chapter complete!",
      scoreResult: (correct, total) =>
        `You got ${correct} out of ${total} right!`,
      tryQuestionsPrompt: "Try answering the curious questions",
      familyDiscussionTitle: "Family discussion",
      learnedWordsTitle: "Science words you learned today",
      readAgain: "Read again from the start",
      exploreMoreChapters: "Explore more chapters",
      previousPage: "Previous page",
      goToPageTooltip: (pageNumber, heading) =>
        `Go to page ${pageNumber}: ${heading}`,
      questionsTab: "Questions",
      goToQuestions: "Go to questions",
      nextPage: "Next page",
      chapterDictionaryEyebrow: "Chapter dictionary",
      simpleGlossaryTitle: "Simple glossary",
      closeGlossaryAria: "Close glossary",
      printAdaptationFor: (ageLabel) => `Lumen · Adaptation for ${ageLabel}`,
      printBasedOn: (author) => `Based on ${author}`,
      printPagePrefix: (pageNumber) => `Page ${pageNumber}`,
      printExampleAbbr: "Ex.:",
      illustrateError: "Could not generate the illustration.",
    },
    glossary: {
      termTooltip: (term) => `Tap to see what "${term}" means`,
    },
    apiModal: {
      closeAria: "Close",
      title: "AI Engine",
      subtitle: "Choose how you want to adapt chapters and generate illustrations.",
      agyTitle: "Antigravity CLI",
      agyDescBefore: "No API key needed. Uses your local ",
      agyDescAfter: " session for text and illustrations.",
      agyDetected: "agy detected on this machine",
      agyNotFound: "agy not found",
      geminiTitle: "Gemini API Key",
      geminiDesc:
        "Direct, faster calls using your Google AI Studio API key.",
      keyConfigured: "Key configured",
      keyRequired: "API key required",
      agyReadyTitle: "Ready to use with no API key or extra billing",
      agyReadyDescBefore: "Lumen runs ",
      agyReadyDescAfter:
        " in non-interactive mode to adapt text and generate illustrations using your Antigravity session.",
      serverKeyDetected: "Server key detected",
      serverKeyHint: ". You can leave the field blank to use it.",
      keyInputLabel: "Your Google AI Studio (Gemini) API key",
      keyInputPlaceholder: "AIzaSy...",
      localStorageNoteBefore: "Stored only in your browser (",
      localStorageNoteAfter: ") and sent solely to your local server.",
      getKeyLink: "Get a key in AI Studio",
      localModeNote: "Local mode with Antigravity CLI",
      clearKey: "Clear key",
      saveConfig: "Save settings",
    },
    errors: {
      reAdaptError: "Error re-adapting the chapter.",
      illustrateError: "Could not generate the illustration.",
    },
    meta: {
      ageGroups: {
        "5-7": {
          label: "Ages 5 to 7",
          shortLabel: "5–7 yrs",
          badge: "Little Explorers",
          description:
            "Short sentences, warm storybook tone, vivid imagery, and simple questions for reading together.",
        },
        "8-10": {
          label: "Ages 8 to 10",
          shortLabel: "8–10 yrs",
          badge: "Young Scientists",
          description:
            "Clear explanations with clever analogies, surprising facts, and real science vocabulary explained simply.",
        },
        "11-13": {
          label: "Ages 11 to 13",
          shortLabel: "11–13 yrs",
          badge: "Curious Minds",
          description:
            "Engaging science writing with critical thinking, real hypotheses, and connections to biology and beyond.",
        },
      },
      narrativeStyles: {
        cuento: {
          label: "Illustrated story",
          description:
            "Warm storytelling with memorable characters and vivid scenes.",
        },
        aventura: {
          label: "Science adventure",
          description:
            "Like a detective expedition uncovering clues to a real mystery.",
        },
        curioso: {
          label: "Humor & analogies",
          description:
            "Playful tone with fun questions and everyday comparisons.",
        },
      },
      artStyles: {
        acuarela: { label: "Classic watercolor" },
        editorial: { label: "Modern editorial" },
        cuaderno: { label: "Naturalist field journal" },
      },
      chapterLengths: {
        corto: {
          label: "Quick summary",
          pagesHint: "5–6 illustrated pages",
          description: "Condenses the key ideas for a brisk, engaging read.",
        },
        completo: {
          label: "Full adaptation",
          pagesHint: "8–12 illustrated pages",
          description:
            "Ideal for long chapters (15–30 pp.): keeps more examples, stories, and steps of scientific reasoning.",
        },
      },
    },
  },

  pt: {
    header: {
      tagline: "Ciência para mentes curiosas",
      library: "Biblioteca",
      adaptBook: "Adaptar livro",
      engineTooltip: "Configurar motor de IA (Antigravity CLI ou Gemini API)",
      agyReady: "agy CLI pronto",
      agyCli: "agy CLI",
      geminiApi: "Gemini API",
      aiEngine: "Motor IA",
      languageSwitcherAria: "Selecionar idioma da interface",
    },
    hero: {
      badge: "Livros de ciência adaptados com rigor e encanto",
      titleBefore: "Grandes livros de ciência, contados para crianças ",
      titleAccent: "curiosas",
      titleAfter: ".",
      descriptionBefore:
        "Pegue qualquer capítulo de divulgação científica para adultos —como ",
      descriptionBook: "“A Viagem do Beagle”",
      descriptionAfter:
        " de Charles Darwin— e transforme-o em um livro ilustrado interativo por idade, com glossário simples e perguntas para pensar juntos.",
      ctaReadDemo: "Ler Cap. 1 de “A Viagem do Beagle”",
      ctaAdaptOwn: "Adaptar meu próprio livro",
    },
    featuredDemo: {
      coverAlt:
        "Ilustração de capa de A Viagem do Beagle de Charles Darwin",
      badge: "Clássico em domínio público pronto para ler",
      authorMeta: "Charles Darwin (1839 · Domínio público)",
      readingMeta: (minutes, pages) =>
        `${minutes} min · ${pages} páginas ilustradas`,
      title: "A Viagem do Beagle — Capítulo 1",
      chooseAgePrompt: "Experimente escolher a idade de leitura:",
      termsCount: (count) => `${count} termos`,
      questionsCount: (count) => `${count} perguntas`,
      continueQuestions: "Continuar (Perguntas)",
      continuePage: (page) => `Continuar (pág. ${page})`,
      openBook: (ageShortLabel) => `Abrir livro (${ageShortLabel})`,
    },
    howItWorks: {
      uploadTitle: "Envie ou cole qualquer capítulo",
      uploadDesc:
        "Compatível com PDF, EPUB, TXT ou texto colado. Detectamos capítulos automaticamente.",
      ageTitle: "Adaptação fiel por idade",
      ageDesc:
        "Alterne entre 5–7, 8–10 ou 11–13 anos sem perder o rigor científico do livro original.",
      mediaTitle: "Ilustrações, glossário e voz",
      mediaDesc:
        "Palavras científicas interativas, perguntas curiosas, leitura em voz alta e versão para impressão.",
    },
    library: {
      heading: "Sua biblioteca adaptada",
      subheading:
        "Os capítulos que você adaptar ficam salvos neste navegador com suas ilustrações e seu progresso de leitura.",
      newChapter: "Novo capítulo",
      emptyTitle: "Você ainda não criou adaptações próprias",
      emptyDescBefore: "Comece lendo o exemplo ilustrado de ",
      emptyDescBook: "A Viagem do Beagle (Charles Darwin)",
      emptyDescAfter:
        " acima, ou vá ao estúdio para carregar seu primeiro livro de ciência.",
      emptyCta: "Ir para o estúdio de adaptação",
      deleteTitle: "Remover da biblioteca",
      deleteAria: "Remover capítulo da biblioteca",
      completed: (pages) => `Concluído (${pages} págs.)`,
      pageProgress: (current, total) => `Pág. ${current} de ${total}`,
      pagesCount: (pages) => `${pages} páginas`,
      continueAction: "Continuar →",
      openAction: "Abrir →",
    },
    studio: {
      badge: "Estúdio de adaptação editorial",
      title: "Transforme um capítulo científico em livro infantil",
      subtitle:
        "Envie um PDF ou EPUB, ou cole o texto de qualquer livro de ciência para adultos. Escolha a idade e criamos páginas ilustradas, glossário interativo e perguntas curiosas.",
      loadDarwinSample:
        "Carregar texto de “A Viagem do Beagle” (Darwin, Cap. 1)",
      agyBannerTitle: "Motor ativo: Antigravity CLI (agy)",
      agyBannerDesc:
        " — sem chave de API. Usa sua sessão local para adaptar textos e gerar ilustrações.",
      changeEngine: "Trocar motor",
      setupBannerTitle: "Configure o motor de IA",
      setupBannerDesc:
        " (Antigravity CLI ou Gemini API Key) para gerar novas adaptações e ilustrações.",
      configureEngine: "Configurar motor",
      step1Title: "1. Conteúdo do livro original",
      modePaste: "Colar texto",
      modeUpload: "Enviar PDF / EPUB / TXT",
      bookTitleLabel: "Título do livro",
      bookTitlePlaceholder: "Ex.: A Viagem do Beagle",
      authorLabel: "Autor / Autores",
      authorPlaceholder: "Ex.: Charles Darwin",
      chapterLabel: "Capítulo",
      chapterPlaceholder: "Ex.: Capítulo 1",
      extractingFile: (fileName) => `Extraindo capítulos de ${fileName}…`,
      dropzoneTitle: "Arraste um livro aqui ou clique para escolher um arquivo",
      dropzoneDescBefore: "Aceita ",
      dropzoneFormats: "PDF, EPUB, TXT e Markdown",
      dropzoneDescAfter: ". Detectamos os capítulos automaticamente.",
      detectedSectionsPrompt: (count) =>
        `Escolha qual capítulo ou seção deseja adaptar (${count} detectados):`,
      wordsShort: (count) => `${count} pal.`,
      sourceTextLabel: "Texto do capítulo para adaptar",
      counterText: (words, chars, maxChars) =>
        `${words} palavras · ${chars} / ${maxChars} caracteres`,
      exceedsLimitWarning: (maxChars) =>
        `O texto ultrapassa o limite de ${maxChars} caracteres; apenas até esse limite será adaptado (recomendamos dividir em 2 partes).`,
      sourceTextPlaceholder:
        "Cole aqui o capítulo ou trecho do livro de ciência para adultos que você deseja adaptar para crianças…",
      step2Title: "2. Personalize a adaptação infantil",
      targetAgeLabel: "Idade-alvo",
      outputLanguageLabel: "Idioma do livro adaptado",
      outputLanguageHint:
        "Escolha em qual idioma o capítulo, o glossário e as perguntas serão escritos.",
      chapterLengthLabel: "Extensão do livro adaptado",
      narrativeStyleLabel: "Estilo narrativo",
      artStyleLabel: "Estilo das ilustrações",
      autoIllustrateLabel: (engineName) =>
        `Pintar automaticamente as ilustrações com ${engineName} ao abrir o livro`,
      engineNameAgy: "Antigravity CLI",
      engineNameGemini: "Gemini IA",
      adaptingAgy: "Adaptando capítulo com agy CLI…",
      adaptingGemini: "Adaptando capítulo com Gemini…",
      createBookCta: (ageShortLabel) =>
        `Criar livro ilustrado para ${ageShortLabel}`,
      minCharsError:
        "Cole ou envie pelo menos alguns parágrafos do livro (mínimo de 80 caracteres).",
      readFileError: "Não foi possível ler o arquivo.",
      processFileError: "Erro ao processar o arquivo.",
      adaptError: "Erro ao adaptar o capítulo.",
      unexpectedAdaptError: "Erro inesperado ao adaptar.",
      defaultBookTitle: "Livro de Ciência",
      defaultChapterTitle: "Capítulo 1",
    },
    reader: {
      backToLibrary: "Biblioteca",
      switchAgeAria: "Alterar idade de leitura",
      glossaryButton: (count) => `Glossário (${count})`,
      listenTooltip: "Ouvir esta página em voz alta",
      pauseVoice: "Pausar voz",
      listen: "Ouvir",
      printTooltip: "Imprimir ou salvar como PDF",
      printPdf: "Imprimir / PDF",
      downloadEpubTooltip: "Baixar capítulo em formato EPUB para e-readers e tablets",
      downloadEpub: "Baixar EPUB",
      generatingEpub: "Gerando EPUB…",
      epubError: "Não foi possível gerar o arquivo EPUB.",
      closeErrorAria: "Fechar aviso de erro",
      switchingAgeBanner: "Readaptando o capítulo para a nova faixa etária…",
      scientificConceptPrefix: "Ideia científica:",
      pageOf: (page, total) => `Página ${page} de ${total}`,
      paintingAi: (elapsedSec) =>
        `Pintando ilustração com IA… (${elapsedSec}s)`,
      paintingHint:
        "Costuma levar de 30 a 50 segundos por página com agy CLI. Você pode continuar lendo enquanto ela é desenhada.",
      invalidImageError:
        "A imagem gerada chegou em um formato inválido. Tente clicar em 'Gerar novamente'.",
      illustrationReady: "Ilustração pronta para criar",
      illustrateWithAi: "Ilustrar com IA",
      regenerateTooltip: "Gerar uma nova ilustração com IA",
      reillustrateAi: "Reilustrar com IA",
      regenerateIllustration: "Gerar novamente",
      tapHighlightedWords: "Toque nas palavras destacadas",
      scientificWordEyebrow: "Palavra científica",
      closeDefinitionAria: "Fechar definição",
      examplePrefix: "Exemplo:",
      didYouKnow: "Você sabia?",
      challengeBadge: "Desafio de pequenos cientistas",
      curiousQuestionsTitle: "Perguntas curiosas",
      retry: "Tentar novamente",
      chapterCompleted: "Capítulo concluído!",
      scoreResult: (correct, total) =>
        `Você acertou ${correct} de ${total} respostas!`,
      tryQuestionsPrompt: "Experimente responder às perguntas curiosas",
      familyDiscussionTitle: "Para conversar em família",
      learnedWordsTitle: "Palavras científicas que você aprendeu hoje",
      readAgain: "Ler novamente do início",
      exploreMoreChapters: "Explorar mais capítulos",
      previousPage: "Página anterior",
      goToPageTooltip: (pageNumber, heading) =>
        `Ir para a página ${pageNumber}: ${heading}`,
      questionsTab: "Perguntas",
      goToQuestions: "Ir para perguntas",
      nextPage: "Próxima página",
      chapterDictionaryEyebrow: "Dicionário do capítulo",
      simpleGlossaryTitle: "Glossário simples",
      closeGlossaryAria: "Fechar glossário",
      printAdaptationFor: (ageLabel) => `Lumen · Adaptação para ${ageLabel}`,
      printBasedOn: (author) => `Baseado em ${author}`,
      printPagePrefix: (pageNumber) => `Página ${pageNumber}`,
      printExampleAbbr: "Ex.:",
      illustrateError: "Não foi possível gerar a ilustração.",
    },
    glossary: {
      termTooltip: (term) => `Toque para ver o que significa "${term}"`,
    },
    apiModal: {
      closeAria: "Fechar",
      title: "Motor de Inteligência Artificial",
      subtitle: "Escolha como deseja adaptar capítulos e gerar ilustrações.",
      agyTitle: "Antigravity CLI",
      agyDescBefore: "Sem chave de API. Usa sua sessão local do ",
      agyDescAfter: " para textos e ilustrações.",
      agyDetected: "agy detectado neste computador",
      agyNotFound: "agy não encontrado",
      geminiTitle: "Gemini API Key",
      geminiDesc:
        "Chamadas diretas e mais rápidas com sua chave do Google AI Studio.",
      keyConfigured: "Chave configurada",
      keyRequired: "Requer chave de API",
      agyReadyTitle: "Pronto para usar sem chave de API nem cobrança extra",
      agyReadyDescBefore: "O Lumen executa ",
      agyReadyDescAfter:
        " em modo não interativo para adaptar textos e gerar ilustrações com sua sessão do Antigravity.",
      serverKeyDetected: "Chave detectada no servidor",
      serverKeyHint: ". Você pode deixar o campo em branco para usá-la.",
      keyInputLabel: "Sua chave do Google AI Studio (Gemini)",
      keyInputPlaceholder: "AIzaSy...",
      localStorageNoteBefore: "Salva apenas no seu navegador (",
      localStorageNoteAfter: ") e enviada somente ao seu servidor local.",
      getKeyLink: "Obter chave no AI Studio",
      localModeNote: "Modo local com Antigravity CLI",
      clearKey: "Limpar chave",
      saveConfig: "Salvar configurações",
    },
    errors: {
      reAdaptError: "Erro ao readaptar o capítulo.",
      illustrateError: "Não foi possível gerar a ilustração.",
    },
    meta: {
      ageGroups: {
        "5-7": {
          label: "5 a 7 anos",
          shortLabel: "5–7 anos",
          badge: "Pequenos Exploradores",
          description:
            "Frases curtas, tom caloroso de história, imagens claras e perguntas simples para ler juntos.",
        },
        "8-10": {
          label: "8 a 10 anos",
          shortLabel: "8–10 anos",
          badge: "Jovens Cientistas",
          description:
            "Explicações com analogias incríveis, fatos surpreendentes e vocabulário científico bem explicado.",
        },
        "11-13": {
          label: "11 a 13 anos",
          shortLabel: "11–13 anos",
          badge: "Mentes Curiosas",
          description:
            "Divulgação ágil com pensamento crítico, hipóteses reais e conexões com a biologia e a ciência.",
        },
      },
      narrativeStyles: {
        cuento: {
          label: "História ilustrada",
          description:
            "Narrativa envolvente com personagens e cenas fáceis de imaginar.",
        },
        aventura: {
          label: "Aventura científica",
          description:
            "Como uma expedição de detetives investigando um mistério real.",
        },
        curioso: {
          label: "Humor e analogias",
          description:
            "Perguntas divertidas, comparações do dia a dia e tom bem-humorado.",
        },
      },
      artStyles: {
        acuarela: { label: "Aquarela clássica" },
        editorial: { label: "Editorial moderno" },
        cuaderno: { label: "Caderno naturalista" },
      },
      chapterLengths: {
        corto: {
          label: "Resumo ágil",
          pagesHint: "5–6 páginas ilustradas",
          description:
            "Condensa as ideias principais para uma leitura rápida.",
        },
        completo: {
          label: "Adaptação completa",
          pagesHint: "8–12 páginas ilustradas",
          description:
            "Ideal para capítulos longos (15–30 págs.): preserva mais exemplos, histórias e passos do raciocínio científico.",
        },
      },
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.es;
}

export function getAgeGroupMeta(
  locale: Locale,
  ageGroup: AgeGroup
): AgeGroupMetaItem {
  const localized = getDictionary(locale).meta.ageGroups[ageGroup];
  return {
    ...localized,
    emoji: AGE_GROUP_META[ageGroup].emoji,
  };
}

export function getNarrativeStyleMeta(
  locale: Locale,
  style: NarrativeStyle
): NarrativeStyleMetaItem {
  const localized = getDictionary(locale).meta.narrativeStyles[style];
  return {
    ...localized,
    emoji: NARRATIVE_STYLE_META[style].emoji,
  };
}

export function getArtStyleMeta(
  locale: Locale,
  style: ArtStyle
): ArtStyleMetaItem {
  const localized = getDictionary(locale).meta.artStyles[style];
  return {
    label: localized.label,
    promptDirective: ART_STYLE_META[style].promptDirective,
    emoji: ART_STYLE_META[style].emoji,
  };
}

export function getChapterLengthMeta(
  locale: Locale,
  length: ChapterLength
): ChapterLengthMetaItem {
  const localized = getDictionary(locale).meta.chapterLengths[length];
  return {
    ...localized,
    emoji: CHAPTER_LENGTH_META[length].emoji,
  };
}
