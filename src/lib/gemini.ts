import { GoogleGenAI, Type } from "@google/genai";
import {
  ART_STYLE_META,
  MAX_SOURCE_CHARS,
  type AdaptedChapter,
  type AgeGroup,
  type ArtStyle,
  type ChapterLength,
  type Locale,
  type NarrativeStyle,
} from "@/types/book";

export function resolveGeminiKey(headerKey?: string | null): string | null {
  const cleanedHeader = headerKey?.trim();
  if (cleanedHeader) return cleanedHeader;
  const envKey = process.env.GEMINI_API_KEY?.trim();
  if (envKey) return envKey;
  return null;
}

const LANGUAGE_PROMPT_CONFIG: Record<
  Locale,
  { name: string; toneGuidance: string; authorFallback: string }
> = {
  es: {
    name: "Español",
    toneGuidance:
      "español natural, cálido y amigable para niños, sin jerga académica innecesaria",
    authorFallback: "Autor",
  },
  en: {
    name: "English",
    toneGuidance:
      "natural, warm, child-friendly English without unnecessary academic jargon",
    authorFallback: "Author",
  },
  pt: {
    name: "Português",
    toneGuidance:
      "português brasileiro natural, caloroso e acolhedor para crianças, sem jargão acadêmico desnecessário",
    authorFallback: "Autor",
  },
};

function getAgeInstructions(ageGroup: AgeGroup, language: Locale): string {
  const tone = LANGUAGE_PROMPT_CONFIG[language].toneGuidance;
  const instructions: Record<AgeGroup, string> = {
    "5-7": `Audiencia: niños de 5 a 7 años (lectura compartida o primeros lectores).
- Usa frases cortas y musicales (máximo 14-18 palabras por oración).
- Explica cada idea científica con comparaciones de la vida cotidiana (casa, parque, comida, familia, juegos).
- Mantén un tono cálido, tierno, asombrado y cercano (${tone}).
- Incluye entre 4 y 5 páginas ilustradas, con 2 párrafos breves por página.
- El glosario debe tener 4 a 5 palabras clave con definiciones súper sencillas.`,
    "8-10": `Audiencia: niños de 8 a 10 años (lectores curiosos e independientes).
- Usa un ritmo dinámico, cercano y entusiasta (${tone}), con preguntas retóricas que despierten la curiosidad.
- Conserva los conceptos científicos reales del libro original, pero tradúcelos con analogías brillantes y ejemplos concretos.
- Incluye entre 5 y 6 páginas ilustradas, con 2 a 3 párrafos ágiles por página.
- El glosario debe tener 5 a 6 términos científicos reales que aparezcan textualmente en los párrafos.`,
    "11-13": `Audiencia: preadolescentes de 11 a 13 años (divulgación científica juvenil).
- Trata al lector como alguien inteligente y curioso: nunca seas infantil ni condescendiente (${tone}).
- Explica hipótesis científicas, evidencia, contrastes con mitos populares y cómo piensan los científicos.
- Incluye entre 5 y 6 páginas ilustradas, con 2 a 3 párrafos ricos y bien estructurados por página.
- El glosario debe tener 6 conceptos científicos relevantes presentes textualmente en el relato.`,
  };
  return instructions[ageGroup];
}

const STYLE_INSTRUCTIONS: Record<NarrativeStyle, string> = {
  cuento:
    "Estilo narrativo: Cuento ilustrado con narrativa fluida, escenas vívidas y sensación de historia fascinante.",
  aventura:
    "Estilo narrativo: Aventura de expedición científica donde el lector es un detective que descubre pistas reales junto a los científicos.",
  curioso:
    "Estilo narrativo: Divulgación divertida con humor amable, comparaciones sorprendentes y datos que dan ganas de contar en la cena.",
};

interface AdaptRequest {
  apiKey: string;
  bookTitle: string;
  author: string;
  chapterTitle: string;
  sourceText: string;
  ageGroup: AgeGroup;
  narrativeStyle: NarrativeStyle;
  artStyle: ArtStyle;
  chapterLength?: ChapterLength;
  language?: Locale;
}

const TEXT_MODELS = ["gemini-3.5-flash-lite", "gemini-3.5-flash"] as const;

const NATIVE_IMAGE_MODELS = [
  "gemini-3.1-flash-image",
  "gemini-3.1-flash-image-preview",
  "gemini-3-pro-image",
  "gemini-2.5-flash-image",
] as const;

export async function adaptChapterWithGemini(
  req: AdaptRequest
): Promise<AdaptedChapter> {
  const ai = new GoogleGenAI({ apiKey: req.apiKey });

  const trimmedSource = req.sourceText.slice(0, MAX_SOURCE_CHARS);
  const language: Locale = req.language || "es";
  const langConfig = LANGUAGE_PROMPT_CONFIG[language];
  const artDirective = ART_STYLE_META[req.artStyle].promptDirective;
  const chapterLength: ChapterLength =
    req.chapterLength || (trimmedSource.length > 15_000 ? "completo" : "corto");
  const lengthDirective =
    chapterLength === "completo"
      ? "EXTENSIÓN SOLICITADA (ADAPTACIÓN COMPLETA): Este es un capítulo largo y rico. Crea entre 8 y 11 páginas ilustradas para recorrer TODO el arco del capítulo de principio a fin sin saltear las historias, ejemplos, comparaciones ni el cierre del autor. Incluye entre 6 y 8 términos en el glosario y 4 preguntas curiosas."
      : "EXTENSIÓN SOLICITADA (RESUMEN ÁGIL): Crea entre 5 y 6 páginas ilustradas sintetizando las ideas más importantes de todo el capítulo (desde el inicio hasta la conclusión final).";

  const systemInstruction = `Eres un editor y divulgador científico premiado especializado en adaptar libros de ciencia para adultos en libros infantiles ilustrados rigurosos, emocionantes y memorables.

REGLAS CLAVE:
1. IDIOMA DE SALIDA OBLIGATORIO (${langConfig.name}): Escribe TODO el contenido para el lector en ${langConfig.name} (${langConfig.toneGuidance}): "adaptedChapterTitle", "summary", "pages[].heading", "pages[].paragraphs", "pages[].didYouKnow", "pages[].scientificConcept", "pages[].illustrationCaption", "glossary[]" ("term", "simpleDefinition", "example"), "questions[]" ("question", "options", "explanation") y "familyDiscussion" — incluso si el texto fuente está en otro idioma. ÚNICA EXCEPCIÓN: "pages[].illustrationPrompt" debe escribirse siempre en INGLÉS.
2. FIDELIDAD CIENTÍFICA Y COBERTURA TOTAL: Lee el texto completo de principio a fin. Nunca inventes datos falsos ni distorsiones la tesis real del autor. Si el texto original tiene errores menores de OCR, números de página sueltos o encabezados repetidos, ignoralos y reconstruí con fidelidad las ideas del autor. Si es un texto histórico clásico (por ejemplo del siglo XIX), enfocate en las observaciones científicas y la aventura naturalista usando lenguaje actual y respetuoso para niños, omitiendo comentarios o prejuicios anticuados de época.
3. GLOSARIO INTEGRADO: Cada palabra en "glossary[].term" DEBE estar en ${langConfig.name} y aparecer escrita exactamente (misma palabra o forma singular/plural natural) dentro de al menos un párrafo de "pages[].paragraphs" para que la app pueda resaltarla interactivamente.
4. ILUSTRACIONES SIN TEXTO: Cada "illustrationPrompt" debe estar en INGLÉS, describir una escena visual concreta, cálida y rica para ilustrar esa página en estilo "${artDirective}", e indicar explícitamente "no text, no letters, no words, no labels".
5. PREGUNTAS CURIOSAS: Crea preguntas divertidas tipo trivia comprensiva (con 3 opciones cada una) en ${langConfig.name} que refuercen lo aprendido de todo el capítulo, con explicaciones entusiastas.
6. DEBATE EN FAMILIA: Incluye una pregunta abierta en "familyDiscussion" en ${langConfig.name} para charlar entre chicos y grandes después de leer.`;

  const prompt = `Adapta el siguiente fragmento o capítulo de un libro de ciencia para adultos en un capítulo ilustrado interactivo para niños escrito íntegramente en ${langConfig.name} (salvo illustrationPrompt, que va en inglés).

DATOS DEL LIBRO:
- Título del libro: ${req.bookTitle}
- Autor: ${req.author || "No especificado"}
- Capítulo: ${req.chapterTitle}
- Idioma de salida: ${langConfig.name}

CONFIGURACIÓN DE ADAPTACIÓN:
${getAgeInstructions(req.ageGroup, language)}
${STYLE_INSTRUCTIONS[req.narrativeStyle]}
${lengthDirective}

TEXTO ORIGINAL PARA ADAPTAR:
"""
${trimmedSource}
"""`;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      adaptedChapterTitle: { type: Type.STRING },
      summary: { type: Type.STRING },
      readingMinutes: { type: Type.INTEGER },
      coverAccent: {
        type: Type.STRING,
        enum: ["amber", "emerald", "sky", "rose"],
      },
      pages: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            pageNumber: { type: Type.INTEGER },
            heading: { type: Type.STRING },
            paragraphs: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            didYouKnow: { type: Type.STRING },
            scientificConcept: { type: Type.STRING },
            illustrationPrompt: { type: Type.STRING },
            illustrationCaption: { type: Type.STRING },
          },
          required: [
            "pageNumber",
            "heading",
            "paragraphs",
            "scientificConcept",
            "illustrationPrompt",
            "illustrationCaption",
          ],
        },
      },
      glossary: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            term: { type: Type.STRING },
            emoji: { type: Type.STRING },
            simpleDefinition: { type: Type.STRING },
            example: { type: Type.STRING },
          },
          required: ["term", "emoji", "simpleDefinition", "example"],
        },
      },
      questions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            question: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            correctIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING },
          },
          required: [
            "id",
            "question",
            "options",
            "correctIndex",
            "explanation",
          ],
        },
      },
      familyDiscussion: { type: Type.STRING },
    },
    required: [
      "adaptedChapterTitle",
      "summary",
      "readingMinutes",
      "coverAccent",
      "pages",
      "glossary",
      "questions",
      "familyDiscussion",
    ],
  };

  let rawText: string | undefined;
  let lastError: unknown;

  for (const model of TEXT_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
          responseMimeType: "application/json",
          responseSchema,
        },
      });
      if (response.text) {
        rawText = response.text;
        break;
      }
    } catch (err) {
      console.warn(`Text model ${model} failed, trying fallback:`, err);
      lastError = err;
    }
  }

  if (!rawText) {
    if (lastError instanceof Error) throw lastError;
    throw new Error("Gemini devolvió una respuesta vacía.");
  }

  const parsed = JSON.parse(rawText) as {
    adaptedChapterTitle: string;
    summary: string;
    readingMinutes: number;
    coverAccent: "amber" | "emerald" | "sky" | "rose";
    pages: AdaptedChapter["pages"];
    glossary: AdaptedChapter["glossary"];
    questions: AdaptedChapter["questions"];
    familyDiscussion: string;
  };

  return {
    id: `chap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    bookTitle: req.bookTitle.trim(),
    author: req.author.trim() || langConfig.authorFallback,
    chapterTitle: parsed.adaptedChapterTitle || req.chapterTitle.trim(),
    ageGroup: req.ageGroup,
    narrativeStyle: req.narrativeStyle,
    artStyle: req.artStyle,
    summary: parsed.summary,
    readingMinutes: Math.max(2, Math.min(20, parsed.readingMinutes || 5)),
    coverAccent: parsed.coverAccent || "amber",
    sourceExcerpt: trimmedSource,
    pages: parsed.pages.map((p, idx) => ({
      ...p,
      pageNumber: idx + 1,
    })),
    glossary: parsed.glossary,
    questions: parsed.questions.map((q, idx) => ({
      ...q,
      id: q.id || `q-${idx + 1}`,
      correctIndex: Math.max(
        0,
        Math.min((q.options?.length || 1) - 1, q.correctIndex || 0)
      ),
    })),
    familyDiscussion: parsed.familyDiscussion,
    createdAt: new Date().toISOString(),
    language,
  };
}

interface ListedModel {
  name?: string;
  supportedGenerationMethods?: string[];
}

interface DiscoveredImageModels {
  nativeModels: string[];
  imagenModels: string[];
  fetchedAt: number;
}

const modelCache = new Map<string, DiscoveredImageModels>();

async function discoverImageModels(
  apiKey: string
): Promise<DiscoveredImageModels> {
  const cached = modelCache.get(apiKey);
  if (cached && Date.now() - cached.fetchedAt < 10 * 60 * 1000) {
    return cached;
  }

  const nativeModels: string[] = [];
  const imagenModels: string[] = [];

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?pageSize=200`,
      {
        headers: { "x-goog-api-key": apiKey },
      }
    );
    if (res.ok) {
      const data = (await res.json()) as { models?: ListedModel[] };
      const models = data.models ?? [];

      for (const m of models) {
        const shortName = (m.name || "").replace(/^models\//, "");
        const methods = m.supportedGenerationMethods ?? [];
        const lower = shortName.toLowerCase();

        if (
          lower.includes("image") &&
          !lower.startsWith("imagen") &&
          methods.includes("generateContent")
        ) {
          nativeModels.push(shortName);
        } else if (
          lower.startsWith("imagen") &&
          methods.includes("predict")
        ) {
          imagenModels.push(shortName);
        }
      }

      // Prefer newest flash/nano image models first
      const rankNative = (name: string) => {
        const l = name.toLowerCase();
        let score = 0;
        if (l.includes("4.")) score += 400;
        else if (l.includes("3.5")) score += 350;
        else if (l.includes("3.1")) score += 310;
        else if (l.includes("3.")) score += 300;
        else if (l.includes("3-")) score += 300;
        else if (l.includes("2.5")) score += 250;
        else if (l.includes("2.0")) score += 200;
        if (l.includes("flash")) score += 20;
        if (!l.includes("preview") && !l.includes("exp")) score += 10;
        return score;
      };

      nativeModels.sort((a, b) => rankNative(b) - rankNative(a));
      imagenModels.sort((a, b) => b.localeCompare(a));
    }
  } catch (err) {
    console.warn("Could not list Gemini models:", err);
  }

  // Fallback list if ListModels returned nothing
  if (nativeModels.length === 0) {
    nativeModels.push(...NATIVE_IMAGE_MODELS);
  }

  const result: DiscoveredImageModels = {
    nativeModels,
    imagenModels,
    fetchedAt: Date.now(),
  };
  modelCache.set(apiKey, result);
  return result;
}

function summarizeApiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string; code?: number; status?: string } };
    if (parsed.error?.message) {
      return `${parsed.error.code ?? ""} ${parsed.error.status ?? ""}: ${parsed.error.message}`.trim();
    }
  } catch {
    // not raw JSON
  }
  return raw;
}

export async function generateIllustrationWithGemini(params: {
  apiKey: string;
  prompt: string;
  artStyle: ArtStyle;
}): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: params.apiKey });
  const styleDirective = ART_STYLE_META[params.artStyle].promptDirective;
  const fullPrompt = `${params.prompt}. Art style: ${styleDirective}. Landscape 4:3 composition. Strictly NO text, NO letters, NO words, NO numbers, NO watermarks anywhere in the image.`;

  const { nativeModels, imagenModels } = await discoverImageModels(
    params.apiKey
  );

  const attemptErrors: string[] = [];

  for (const model of nativeModels) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: fullPrompt,
        config: {
          responseModalities: ["TEXT", "IMAGE"],
        },
      });

      const parts = response.candidates?.[0]?.content?.parts ?? [];
      for (const part of parts) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType || "image/png";
          return `data:${mime};base64,${part.inlineData.data}`;
        }
      }
      attemptErrors.push(`${model}: no devolvió imagen en la respuesta`);
    } catch (err) {
      const summary = summarizeApiError(err);
      console.warn(`Image model ${model} failed:`, summary);
      attemptErrors.push(`${model}: ${summary}`);
    }
  }

  for (const model of imagenModels) {
    try {
      const imagenResponse = await ai.models.generateImages({
        model,
        prompt: fullPrompt,
        config: {
          numberOfImages: 1,
          aspectRatio: "4:3",
        },
      });

      const bytes = imagenResponse.generatedImages?.[0]?.image?.imageBytes;
      if (bytes) {
        return `data:image/png;base64,${bytes}`;
      }
      attemptErrors.push(`${model}: no devolvió bytes de imagen`);
    } catch (err) {
      const summary = summarizeApiError(err);
      console.warn(`Imagen model ${model} failed:`, summary);
      attemptErrors.push(`${model}: ${summary}`);
    }
  }

  // Smart fallback: generate a custom storybook SVG via text model if raster image endpoints fail (503 / 429)
  for (const textModel of TEXT_MODELS) {
    try {
      const svgResponse = await ai.models.generateContent({
        model: textModel,
        contents: `Create a rich, warm, expressive children's picture-book SVG illustration for this scene:
${fullPrompt}

Requirements:
- Return ONLY the raw <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">...</svg> markup (no markdown fences, no commentary).
- Use <defs> linear/radial gradients, atmospheric background, expressive characters/objects with soft outlines, shadows, and storytelling details.
- Strictly NO <text> elements, NO letters, NO numbers, NO words anywhere in the SVG.`,
        config: { temperature: 0.7 },
      });
      const rawSvg = svgResponse.text || "";
      const svgMatch = rawSvg.match(/<svg[\s\S]*<\/svg>/i);
      if (svgMatch) {
        const cleaned = svgMatch[0]
          .replace(/<script[\s\S]*?<\/script>/gi, "")
          .replace(/\son[a-z]+\s*=\s*["'][^"']*["']/gi, "");
        return `data:image/svg+xml;base64,${Buffer.from(cleaned, "utf-8").toString("base64")}`;
      }
    } catch (svgErr) {
      console.warn(`SVG fallback via ${textModel} failed:`, svgErr);
    }
  }

  const joined = attemptErrors.join(" | ");
  if (
    joined.includes("RESOURCE_EXHAUSTED") ||
    joined.includes("429") ||
    joined.includes("quota") ||
    joined.includes("billing")
  ) {
    throw new Error(
      `Tu clave de Gemini no tiene cuota activa para generar imágenes (suele pasar en el Free Tier antes de vincular tus créditos/facturación en Google AI Studio). Detalle: ${attemptErrors[0]}`
    );
  }

  throw new Error(
    `No se pudo generar la ilustración. Modelos probados: ${
      attemptErrors[0] || "ningún modelo de imagen disponible en esta cuenta"
    }`
  );
}
