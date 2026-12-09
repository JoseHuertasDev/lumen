import { NextRequest, NextResponse } from "next/server";
import { adaptChapterWithGemini, resolveGeminiKey } from "@/lib/gemini";
import { adaptChapterWithAgy, findAgyBinary } from "@/lib/agy";
import { isLocale } from "@/lib/i18n";
import type {
  AgeGroup,
  AiProvider,
  ArtStyle,
  ChapterLength,
  Locale,
  NarrativeStyle,
} from "@/types/book";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      provider?: AiProvider;
      bookTitle?: string;
      author?: string;
      chapterTitle?: string;
      sourceText?: string;
      ageGroup?: AgeGroup;
      narrativeStyle?: NarrativeStyle;
      artStyle?: ArtStyle;
      chapterLength?: ChapterLength;
      language?: Locale;
    };

    const sourceText = body.sourceText?.trim() || "";
    if (sourceText.length < 80) {
      return NextResponse.json(
        {
          error:
            "Pegá al menos un par de párrafos (mínimo 80 caracteres) del libro o capítulo para poder adaptarlo.",
        },
        { status: 400 }
      );
    }

    const hasAgy = Boolean(findAgyBinary());
    const provider: AiProvider = body.provider || (hasAgy ? "agy" : "gemini");
    const language: Locale = isLocale(body.language) ? body.language : "es";

    const commonParams = {
      bookTitle: body.bookTitle?.trim() || "Libro de Ciencia",
      author: body.author?.trim() || "",
      chapterTitle: body.chapterTitle?.trim() || "Capítulo adaptado",
      sourceText,
      ageGroup: body.ageGroup || "8-10",
      narrativeStyle: body.narrativeStyle || "cuento",
      artStyle: body.artStyle || "acuarela",
      chapterLength: body.chapterLength,
      language,
    };

    if (provider === "agy") {
      const chapter = await adaptChapterWithAgy(commonParams);
      return NextResponse.json({ chapter, provider: "agy" });
    }

    const apiKey = resolveGeminiKey(request.headers.get("x-gemini-api-key"));
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Falta la clave de Gemini API. Configurala en 'Motor IA' arriba a la derecha o cambiá a Antigravity CLI (agy).",
        },
        { status: 401 }
      );
    }

    const chapter = await adaptChapterWithGemini({
      apiKey,
      ...commonParams,
    });

    return NextResponse.json({ chapter, provider: "gemini" });
  } catch (error) {
    console.error("Error in /api/adapt:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Ocurrió un error al adaptar el capítulo.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
