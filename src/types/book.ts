export type AiProvider = "agy" | "gemini";

export type Locale = "es" | "en" | "pt";

export type AgeGroup = "5-7" | "8-10" | "11-13";

export type NarrativeStyle = "cuento" | "aventura" | "curioso";

export type ArtStyle = "acuarela" | "editorial" | "cuaderno";

export type ChapterLength = "corto" | "completo";

export const MAX_SOURCE_CHARS = 120_000;

export const CHAPTER_LENGTH_META: Record<
  ChapterLength,
  { label: string; pagesHint: string; description: string; emoji: string }
> = {
  corto: {
    label: "Resumen ágil",
    pagesHint: "5–6 páginas ilustradas",
    description: "Condensa las ideas principales para una lectura rápida.",
    emoji: "⚡",
  },
  completo: {
    label: "Adaptación completa",
    pagesHint: "8–12 páginas ilustradas",
    description:
      "Ideal para capítulos largos (15–30 págs.): conserva más ejemplos, anécdotas y pasos del razonamiento científico.",
    emoji: "📚",
  },
};

export interface GlossaryTerm {
  term: string;
  emoji: string;
  simpleDefinition: string;
  example: string;
}

export interface CuriousQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StoryPage {
  pageNumber: number;
  heading: string;
  paragraphs: string[];
  didYouKnow?: string;
  scientificConcept: string;
  illustrationPrompt: string;
  illustrationUrl?: string;
  illustrationCaption: string;
}

export interface PublicDomainSource {
  originalTitle: string;
  author: string;
  year: number;
  license: string;
  sourceNote: string;
}

export interface AdaptedChapter {
  id: string;
  bookTitle: string;
  author: string;
  chapterTitle: string;
  ageGroup: AgeGroup;
  narrativeStyle: NarrativeStyle;
  artStyle: ArtStyle;
  summary: string;
  readingMinutes: number;
  coverAccent: "amber" | "emerald" | "sky" | "rose";
  sourceExcerpt?: string;
  publicDomainSource?: PublicDomainSource;
  pages: StoryPage[];
  glossary: GlossaryTerm[];
  questions: CuriousQuestion[];
  familyDiscussion: string;
  createdAt: string;
  language?: Locale;
  isDemo?: boolean;
  demoVariantGroup?: string;
}

export interface ExtractedSection {
  id: string;
  title: string;
  preview: string;
  text: string;
  wordCount: number;
}

export const AGE_GROUP_META: Record<
  AgeGroup,
  {
    label: string;
    shortLabel: string;
    badge: string;
    description: string;
    emoji: string;
  }
> = {
  "5-7": {
    label: "5 a 7 años",
    shortLabel: "5–7 años",
    badge: "Pequeños Exploradores",
    description:
      "Frases cortas, tono de cuento cálido, imágenes claras y preguntas simples para leer juntos.",
    emoji: "🌱",
  },
  "8-10": {
    label: "8 a 10 años",
    shortLabel: "8–10 años",
    badge: "Jóvenes Científicos",
    description:
      "Explicaciones con analogías geniales, datos sorprendentes y vocabulario científico bien explicado.",
    emoji: "🔭",
  },
  "11-13": {
    label: "11 a 13 años",
    shortLabel: "11–13 años",
    badge: "Mentes Curiosas",
    description:
      "Divulgación ágil con pensamiento crítico, hipótesis reales y conexiones con la biología y la ciencia.",
    emoji: "🧬",
  },
};

export const NARRATIVE_STYLE_META: Record<
  NarrativeStyle,
  { label: string; description: string; emoji: string }
> = {
  cuento: {
    label: "Cuento ilustrado",
    description: "Narración cálida con personajes y escenas fáciles de imaginar.",
    emoji: "📖",
  },
  aventura: {
    label: "Aventura científica",
    description: "Como una expedición de detectives investigando un misterio real.",
    emoji: "🧭",
  },
  curioso: {
    label: "Humor y analogías",
    description: "Preguntas divertidas, comparaciones cotidianas y tono juguetón.",
    emoji: "💡",
  },
};

export const ART_STYLE_META: Record<
  ArtStyle,
  { label: string; promptDirective: string; emoji: string }
> = {
  acuarela: {
    label: "Acuarela clásica",
    promptDirective:
      "warm watercolor and gentle ink children's picture book illustration, soft parchment tones, terracotta, sage green and sky blue, expressive and cozy, like Oliver Jeffers and classic illustrated science books",
    emoji: "🎨",
  },
  editorial: {
    label: "Editorial moderno",
    promptDirective:
      "modern gouache and cut-paper editorial children's book illustration, vibrant warm palette, clean geometric charm, textured paper grain",
    emoji: "✨",
  },
  cuaderno: {
    label: "Cuaderno naturalista",
    promptDirective:
      "charming naturalist field journal watercolor and colored pencil illustration for kids, detailed friendly wildlife and botanical touches on warm cream paper",
    emoji: "🌿",
  },
};
