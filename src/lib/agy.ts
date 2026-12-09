import { spawn } from "child_process";
import fs from "fs/promises";
import { existsSync } from "fs";
import os from "os";
import path from "path";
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
- Explica cada idea científica con comparaciones de la vida cotidiana.
- Tono cálido, tierno, asombrado y cercano (${tone}).
- Incluye 4 a 5 páginas ilustradas, con 2 párrafos breves por página.
- Glosario de 4 a 5 palabras clave con definiciones súper sencillas.`,
    "8-10": `Audiencia: niños de 8 a 10 años (lectores curiosos e independientes).
- Ritmo dinámico, cercano y entusiasta (${tone}), con preguntas que despierten curiosidad.
- Conserva los conceptos científicos reales traducidos con analogías brillantes y ejemplos concretos.
- Incluye 5 a 6 páginas ilustradas, con 2 a 3 párrafos ágiles por página.
- Glosario de 5 a 6 términos científicos reales que aparezcan textualmente en los párrafos.`,
    "11-13": `Audiencia: preadolescentes de 11 a 13 años (divulgación científica juvenil).
- Trata al lector como alguien inteligente y curioso, nunca infantil ni condescendiente (${tone}).
- Explica hipótesis científicas, evidencia, contrastes con mitos populares y pensamiento científico.
- Incluye 5 a 6 páginas ilustradas, con 2 a 3 párrafos ricos y bien estructurados por página.
- Glosario de 6 conceptos científicos relevantes presentes textualmente en el relato.`,
  };
  return instructions[ageGroup];
}

const STYLE_INSTRUCTIONS: Record<NarrativeStyle, string> = {
  cuento:
    "Estilo narrativo: Cuento ilustrado con narrativa fluida, escenas vívidas y sensación de historia fascinante.",
  aventura:
    "Estilo narrativo: Aventura de expedición científica donde el lector descubre pistas reales junto a los científicos.",
  curioso:
    "Estilo narrativo: Divulgación divertida con humor amable, comparaciones sorprendentes y datos memorables.",
};

const ADAPT_JSON_SCHEMA = {
  type: "object",
  properties: {
    adaptedChapterTitle: { type: "string" },
    summary: { type: "string" },
    readingMinutes: { type: "integer" },
    coverAccent: {
      type: "string",
      enum: ["amber", "emerald", "sky", "rose"],
    },
    pages: {
      type: "array",
      items: {
        type: "object",
        properties: {
          pageNumber: { type: "integer" },
          heading: { type: "string" },
          paragraphs: {
            type: "array",
            items: { type: "string" },
          },
          didYouKnow: { type: "string" },
          scientificConcept: { type: "string" },
          illustrationPrompt: { type: "string" },
          illustrationCaption: { type: "string" },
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
      type: "array",
      items: {
        type: "object",
        properties: {
          term: { type: "string" },
          emoji: { type: "string" },
          simpleDefinition: { type: "string" },
          example: { type: "string" },
        },
        required: ["term", "emoji", "simpleDefinition", "example"],
      },
    },
    questions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          question: { type: "string" },
          options: {
            type: "array",
            items: { type: "string" },
          },
          correctIndex: { type: "integer" },
          explanation: { type: "string" },
        },
        required: ["id", "question", "options", "correctIndex", "explanation"],
      },
    },
    familyDiscussion: { type: "string" },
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

const ILLUSTRATE_RASTER_SCHEMA = {
  type: "object",
  properties: {
    imagePath: {
      type: "string",
      description:
        "Exact absolute filesystem path of the saved PNG/JPG illustration file from image-generator, or empty string if image-generator failed.",
    },
    error: {
      type: "string",
      description: "Error reason if generation failed, otherwise empty string.",
    },
  },
  required: ["imagePath"],
};

// Avoid repeatedly waiting on 503 capacity errors across every page of a chapter
let rasterUnavailableUntil = 0;

export function findAgyBinary(): string | null {
  const candidates = [
    process.env.AGY_BIN?.trim(),
    path.join(os.homedir(), ".local", "bin", "agy"),
    "/usr/local/bin/agy",
    "/opt/homebrew/bin/agy",
  ].filter((p): p is string => Boolean(p));

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }

  // Also scan PATH entries
  const pathEnv = process.env.PATH || "";
  for (const dir of pathEnv.split(path.delimiter)) {
    if (!dir) continue;
    const full = path.join(dir, "agy");
    if (existsSync(full)) return full;
  }

  return null;
}

interface AgyEnvelope {
  status?: string;
  response?: string;
  structured_output?: unknown;
  result?: unknown;
  error?: string;
}

function extractJsonPayload<T>(stdout: string): T {
  const trimmed = stdout.trim();
  if (!trimmed) {
    throw new Error("agy CLI no devolvió salida.");
  }

  // Try parsing stdout directly (or the last JSON object line in stdout)
  let envelope: AgyEnvelope | null = null;
  try {
    envelope = JSON.parse(trimmed) as AgyEnvelope;
  } catch {
    const lines = trimmed.split("\n").reverse();
    for (const line of lines) {
      const candidate = line.trim();
      if (candidate.startsWith("{") && candidate.endsWith("}")) {
        try {
          envelope = JSON.parse(candidate) as AgyEnvelope;
          break;
        } catch {
          // keep trying
        }
      }
    }
  }

  if (!envelope) {
    // Fallback: extract raw JSON block from plain text
    const match = trimmed.match(/\{[\s\S]*\}/);
    if (match) {
      return JSON.parse(match[0]) as T;
    }
    throw new Error(
      `No se pudo interpretar la respuesta de agy CLI: ${trimmed.slice(0, 300)}`
    );
  }

  if (envelope.status && envelope.status.toUpperCase() === "ERROR") {
    throw new Error(
      envelope.error || envelope.response || "agy CLI devolvió un error."
    );
  }

  if (
    envelope.structured_output &&
    typeof envelope.structured_output === "object"
  ) {
    return envelope.structured_output as T;
  }

  if (envelope.result && typeof envelope.result === "object") {
    return envelope.result as T;
  }

  if (typeof envelope.response === "string") {
    const cleaned = envelope.response
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]) as T;
    }
  }

  // Maybe stdout itself was already the target object
  return envelope as unknown as T;
}

async function runAgyCommand(args: string[], timeoutMs = 180_000): Promise<string> {
  const agyBin = findAgyBinary();
  if (!agyBin) {
    throw new Error(
      "No se encontró el binario de Antigravity CLI (agy). Verificá que esté instalado en ~/.local/bin/agy o cambiá al motor Gemini API."
    );
  }

  const extraPaths = [
    path.join(os.homedir(), ".local", "bin"),
    "/opt/homebrew/bin",
    "/usr/local/bin",
  ];
  const mergedPath = [...extraPaths, process.env.PATH || ""]
    .filter(Boolean)
    .join(path.delimiter);

  return await new Promise<string>((resolve, reject) => {
    const child = spawn(agyBin, args, {
      cwd: process.cwd(),
      env: {
        ...process.env,
        PATH: mergedPath,
      },
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";
    let finished = false;

    const timer = setTimeout(() => {
      if (!finished) {
        finished = true;
        child.kill("SIGTERM");
        reject(
          new Error(
            "agy CLI tardó demasiado en responder (timeout). Probá con un fragmento un poco más corto."
          )
        );
      }
    }, timeoutMs);

    child.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString("utf-8");
    });

    child.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString("utf-8");
    });

    child.on("error", (err) => {
      if (!finished) {
        finished = true;
        clearTimeout(timer);
        reject(new Error(`Error al ejecutar agy CLI: ${err.message}`));
      }
    });

    child.on("close", (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);

      if (code !== 0) {
        const errText = (stderr || stdout).trim().slice(0, 500);
        reject(
          new Error(
            `agy CLI terminó con error (código ${code}): ${errText || "sin detalle"}`
          )
        );
        return;
      }

      resolve(stdout);
    });
  });
}

async function writeTempSchema(prefix: string, schema: object): Promise<string> {
  const filePath = path.join(
    os.tmpdir(),
    `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.json`
  );
  await fs.writeFile(filePath, JSON.stringify(schema), "utf-8");
  return filePath;
}

export async function adaptChapterWithAgy(req: {
  bookTitle: string;
  author: string;
  chapterTitle: string;
  sourceText: string;
  ageGroup: AgeGroup;
  narrativeStyle: NarrativeStyle;
  artStyle: ArtStyle;
  chapterLength?: ChapterLength;
  language?: Locale;
}): Promise<AdaptedChapter> {
  const trimmedSource = req.sourceText.slice(0, MAX_SOURCE_CHARS);
  const language: Locale = req.language || "es";
  const langConfig = LANGUAGE_PROMPT_CONFIG[language];
  const artDirective = ART_STYLE_META[req.artStyle].promptDirective;
  const chapterLength: ChapterLength =
    req.chapterLength || (trimmedSource.length > 15_000 ? "completo" : "corto");
  const lengthDirective =
    chapterLength === "completo"
      ? "EXTENSIÓN SOLICITADA (ADAPTACIÓN COMPLETA): Este es un capítulo largo y rico. Crea entre 8 y 11 páginas ilustradas para recorrer TODO el arco del capítulo de principio a fin sin saltear las historias, ejemplos, comparaciones ni el cierre del autor. Incluye entre 6 y 8 términos en el glosario y 4 preguntas curiosas."
      : "EXTENSIÓN SOLICITADA (RESUMEN ÁGIL): Crea entre 5 y 6 páginas ilustradas sintetizando las ideas más importantes de todo el capítulo (desde el inicio hasta la conclusión final, sin quedarte solo en el comienzo).";

  const prompt = `Sos un editor y divulgador científico premiado especializado en adaptar libros de ciencia para adultos en libros infantiles ilustrados rigurosos, emocionantes y memorables.

NO uses herramientas ni leas archivos del disco; respondé directamente siguiendo el JSON schema requerido.

REGLAS CLAVE:
1. IDIOMA DE SALIDA OBLIGATORIO (${langConfig.name}): Escribí TODO el contenido para el lector en ${langConfig.name} (${langConfig.toneGuidance}): "adaptedChapterTitle", "summary", "pages[].heading", "pages[].paragraphs", "pages[].didYouKnow", "pages[].scientificConcept", "pages[].illustrationCaption", "glossary[]" ("term", "simpleDefinition", "example"), "questions[]" ("question", "options", "explanation") y "familyDiscussion" — incluso si el texto fuente está en otro idioma. ÚNICA EXCEPCIÓN: "pages[].illustrationPrompt" debe escribirse siempre en INGLÉS.
2. FIDELIDAD CIENTÍFICA Y COBERTURA TOTAL: Lee el texto completo de principio a fin. Nunca inventes datos falsos ni distorsiones la tesis real del autor. Si el texto original tiene errores menores de OCR, números de página sueltos o encabezados repetidos, ignoralos y reconstruí con fidelidad las ideas del autor. Si es un texto histórico clásico (por ejemplo del siglo XIX), enfocate en las observaciones científicas y la aventura naturalista usando lenguaje actual y respetuoso para niños, omitiendo comentarios o prejuicios anticuados de época.
3. GLOSARIO INTEGRADO: Cada palabra en "glossary[].term" DEBE estar en ${langConfig.name} y aparecer escrita exactamente dentro de al menos un párrafo de "pages[].paragraphs".
4. ILUSTRACIONES SIN TEXTO: Cada "illustrationPrompt" debe estar en INGLÉS, describir una escena visual concreta y cálida en estilo "${artDirective}", e incluir "no text, no letters, no words, no labels".
5. PREGUNTAS CURIOSAS: Crea preguntas divertidas tipo trivia (3 opciones cada una) en ${langConfig.name} que cubran ideas de todo el capítulo, con explicaciones entusiastas.
6. DEBATE EN FAMILIA: Incluye una pregunta abierta en "familyDiscussion" en ${langConfig.name} para charlar entre chicos y grandes.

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

  const schemaPath = await writeTempSchema("lumen-adapt", ADAPT_JSON_SCHEMA);

  try {
    const stdout = await runAgyCommand(
      [
        "-p",
        prompt,
        "--output-format",
        "json",
        "--json-schema",
        schemaPath,
        "--disable-slash-commands",
        "--effort",
        "medium",
        "--print-timeout",
        "240s",
      ],
      250_000
    );

    const parsed = extractJsonPayload<{
      adaptedChapterTitle: string;
      summary: string;
      readingMinutes: number;
      coverAccent: "amber" | "emerald" | "sky" | "rose";
      pages: AdaptedChapter["pages"];
      glossary: AdaptedChapter["glossary"];
      questions: AdaptedChapter["questions"];
      familyDiscussion: string;
    }>(stdout);

    if (!Array.isArray(parsed.pages) || parsed.pages.length === 0) {
      throw new Error("agy CLI no generó páginas válidas para el capítulo.");
    }

    return {
      id: `chap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      bookTitle: req.bookTitle.trim(),
      author: req.author.trim() || langConfig.authorFallback,
      chapterTitle: parsed.adaptedChapterTitle || req.chapterTitle.trim(),
      ageGroup: req.ageGroup,
      narrativeStyle: req.narrativeStyle,
      artStyle: req.artStyle,
      summary: parsed.summary || "",
      readingMinutes: Math.max(2, Math.min(20, parsed.readingMinutes || 5)),
      coverAccent: parsed.coverAccent || "amber",
      sourceExcerpt: trimmedSource,
      pages: parsed.pages.map((p, idx) => ({
        ...p,
        pageNumber: idx + 1,
      })),
      glossary: parsed.glossary || [],
      questions: (parsed.questions || []).map((q, idx) => ({
        ...q,
        id: q.id || `q-${idx + 1}`,
        correctIndex: Math.max(
          0,
          Math.min((q.options?.length || 1) - 1, q.correctIndex || 0)
        ),
      })),
      familyDiscussion: parsed.familyDiscussion || "",
      createdAt: new Date().toISOString(),
      language,
    };
  } finally {
    await fs.unlink(schemaPath).catch(() => {});
  }
}

function sanitizeSvg(raw: string): string | null {
  let text = raw;
  // Unescape JSON-encoded SVG if it fell back to raw stdout
  if (text.includes('\\"') && !text.includes('xmlns="http')) {
    text = text
      .replace(/\\n/g, "\n")
      .replace(/\\t/g, "\t")
      .replace(/\\"/g, '"')
      .replace(/\\\//g, "/");
  }

  const match = text.match(/<svg[\s\S]*?<\/svg>/i);
  if (!match) return null;

  let cleaned = match[0]
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*["'][^"']*["']/gi, "")
    // Escape bare ampersands so strict XML parsing in <img src="data:image/svg+xml"> never fails
    .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/gi, "&amp;");

  if (!/xmlns\s*=/.test(cleaned)) {
    cleaned = cleaned.replace(
      /<svg/i,
      '<svg xmlns="http://www.w3.org/2000/svg"'
    );
  }
  return cleaned;
}

function findStringWithSvg(obj: unknown): string | null {
  if (typeof obj === "string") {
    return /<svg[\s\S]*<\/svg>/i.test(obj) ? obj : null;
  }
  if (Array.isArray(obj)) {
    for (const item of obj) {
      const found = findStringWithSvg(item);
      if (found) return found;
    }
  } else if (obj && typeof obj === "object") {
    for (const val of Object.values(obj as Record<string, unknown>)) {
      const found = findStringWithSvg(val);
      if (found) return found;
    }
  }
  return null;
}

function extractResponseText(stdout: string): string {
  const trimmed = stdout.trim();
  if (!trimmed) return "";

  const tryObj = (candidate: string): string | null => {
    try {
      const parsed = JSON.parse(candidate) as Record<string, unknown>;
      const svgStr = findStringWithSvg(parsed);
      if (svgStr) return svgStr;
      if (typeof parsed.response === "string") return parsed.response;
      if (typeof parsed.result === "string") return parsed.result;
      if (typeof parsed.text === "string") return parsed.text;
    } catch {
      // not valid JSON
    }
    return null;
  };

  const direct = tryObj(trimmed);
  if (direct) return direct;

  const lines = trimmed.split("\n").reverse();
  for (const line of lines) {
    const c = line.trim();
    if (c.startsWith("{") && c.endsWith("}")) {
      const found = tryObj(c);
      if (found) return found;
    }
  }

  return trimmed;
}

export async function generateSvgWithAgy(brief: string): Promise<string> {
  const svgPrompt = `You are a children's picture-book vector illustrator (Oliver Jeffers / modern editorial gouache style).
Do NOT use any tools, do NOT read or write files, and do NOT run commands.
Output ONLY a single clean, charming, concise storybook SVG illustration depicting this scene:

${brief}

Strict requirements:
- Start with <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600"> and end with </svg>.
- Keep it clean and concise: around 65 to 110 SVG lines total (under 6,000 characters) using clean geometric shapes, smooth bezier paths, and 2-4 <defs> gradients for warm lighting.
- Draw a clear sky/background, simple cozy midground scenery, and 1-3 charming, recognizable foreground characters/animals/objects with expressive faces and soft shadows.
- Strictly NO <text> elements, NO letters, NO numbers, NO words anywhere in the SVG.
- Output ONLY the raw <svg>...</svg> markup (no markdown fences, no commentary).`;

  const stdout = await runAgyCommand(
    [
      "-p",
      svgPrompt,
      "--output-format",
      "json",
      "--disable-slash-commands",
      "--effort",
      "low",
      "--print-timeout",
      "90s",
    ],
    100_000
  );

  const responseText = extractResponseText(stdout);
  const svg = sanitizeSvg(responseText) || sanitizeSvg(stdout);
  if (!svg) {
    console.warn("[agy SVG] invalid response preview:", responseText.slice(0, 300));
    throw new Error(
      `agy no devolvió un SVG válido. Respuesta: ${responseText.slice(0, 220)}`
    );
  }

  console.log(
    `[agy SVG] ok (${svg.length} chars): ${svg.slice(0, 90).replace(/\n/g, " ")}...`
  );
  const b64 = Buffer.from(svg, "utf-8").toString("base64");
  return `data:image/svg+xml;base64,${b64}`;
}

export async function generateIllustrationWithAgy(params: {
  prompt: string;
  artStyle: ArtStyle;
}): Promise<{ imageUrl: string; usedFallbackSvg: boolean; notice?: string }> {
  const styleDirective = ART_STYLE_META[params.artStyle].promptDirective;
  const brief = `${params.prompt}. Art style: ${styleDirective}. Landscape 4:3 composition. Strictly NO text, NO letters, NO words, NO numbers, NO watermarks anywhere in the image.`;

  // Step 1: Try raster image-generator unless it recently failed with 503 capacity error
  if (Date.now() > rasterUnavailableUntil) {
    const schemaPath = await writeTempSchema(
      "lumen-img",
      ILLUSTRATE_RASTER_SCHEMA
    );

    try {
      const rasterPrompt = `Use your "image-generator" subagent (via invoke_subagent with TypeName "image-generator") to generate ONE 4:3 children's book illustration for:
${brief}

Wait for the subagent's reply. Return JSON matching the schema:
- If succeeded: set "imagePath" to the exact absolute saved file path and "error" to "".
- If failed: set "imagePath" to "" and "error" to the exact error message.`;

      const stdout = await runAgyCommand(
        [
          "-p",
          rasterPrompt,
          "--output-format",
          "json",
          "--json-schema",
          schemaPath,
          "--dangerously-skip-permissions",
          "--disable-slash-commands",
          "--effort",
          "low",
          "--print-timeout",
          "45s",
        ],
        55_000
      );

      const parsed = extractJsonPayload<{
        imagePath?: string;
        error?: string;
      }>(stdout);

      let filePath = (parsed.imagePath || "").trim();
      if (!filePath && !parsed.error) {
        const pathMatch = stdout.match(
          /(\/[^\s"'\\]+\.(?:png|jpg|jpeg|webp))/i
        );
        if (pathMatch?.[1]) filePath = pathMatch[1];
      }

      if (filePath && existsSync(filePath)) {
        const bytes = await fs.readFile(filePath);
        const ext = path.extname(filePath).toLowerCase();
        const mime =
          ext === ".jpg" || ext === ".jpeg"
            ? "image/jpeg"
            : ext === ".webp"
              ? "image/webp"
              : "image/png";

        return {
          imageUrl: `data:${mime};base64,${bytes.toString("base64")}`,
          usedFallbackSvg: false,
        };
      }

      const errReason = parsed.error || "image-generator no devolvió imagen";
      console.warn("agy raster image-generator failed, falling back to SVG:", errReason);
      if (/503|capacity|unavailable/i.test(errReason)) {
        rasterUnavailableUntil = Date.now() + 30 * 60 * 1000;
      }
    } catch (rasterErr) {
      const msg =
        rasterErr instanceof Error ? rasterErr.message : String(rasterErr);
      console.warn("agy raster step threw, falling back to SVG:", msg);
      if (/503|capacity|unavailable|timeout/i.test(msg)) {
        rasterUnavailableUntil = Date.now() + 30 * 60 * 1000;
      }
    } finally {
      await fs.unlink(schemaPath).catch(() => {});
    }
  }

  // Step 2: Fast, reliable bespoke SVG illustration directly from agy (no subagent, no --json-schema)
  const svgDataUrl = await generateSvgWithAgy(brief);
  return {
    imageUrl: svgDataUrl,
    usedFallbackSvg: true,
    notice:
      "El servidor de pintura IA devolvió 503 (sin capacidad), así que se dibujó una ilustración vectorial a medida con agy.",
  };
}
