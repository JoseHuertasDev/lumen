import { NextRequest, NextResponse } from "next/server";
import { generateIllustrationWithGemini, resolveGeminiKey } from "@/lib/gemini";
import { findAgyBinary, generateSvgWithAgy } from "@/lib/agy";
import { ART_STYLE_META, type AiProvider, type ArtStyle } from "@/types/book";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      provider?: AiProvider;
      prompt?: string;
      artStyle?: ArtStyle;
    };

    const prompt = body.prompt?.trim();
    if (!prompt) {
      return NextResponse.json(
        { error: "Falta la descripción de la ilustración." },
        { status: 400 }
      );
    }

    const artStyle: ArtStyle = body.artStyle || "acuarela";
    const hasAgy = Boolean(findAgyBinary());
    const provider: AiProvider = body.provider || (hasAgy ? "agy" : "gemini");

    // 1. Gemini API mode (if user explicitly selected Gemini API and has a key)
    const apiKey = resolveGeminiKey(request.headers.get("x-gemini-api-key"));
    if (provider === "gemini") {
      if (!apiKey) {
        return NextResponse.json(
          {
            error:
              "Falta la clave de Gemini API para generar ilustraciones (o cambiá a Antigravity CLI).",
          },
          { status: 401 }
        );
      }
      const imageUrl = await generateIllustrationWithGemini({
        apiKey,
        prompt,
        artStyle,
      });
      return NextResponse.json({ imageUrl, provider: "gemini" });
    }

    // 2. Antigravity CLI (agy): fast direct storybook SVG illustration (avoids 503 on gemini-3.1-flash-image)
    if (hasAgy) {
      const styleDirective = ART_STYLE_META[artStyle].promptDirective;
      const brief = `${prompt}. Art style: ${styleDirective}. Landscape 4:3 composition. Strictly NO text, NO letters, NO words, NO numbers, NO watermarks anywhere in the image.`;
      const imageUrl = await generateSvgWithAgy(brief);
      return NextResponse.json({
        imageUrl,
        provider: "agy-svg",
      });
    }

    return NextResponse.json(
      {
        error:
          "No se encontró agy CLI ni una clave de Gemini API configurada.",
      },
      { status: 400 }
    );
  } catch (error) {
    console.error("Error in /api/illustrate:", error);
    const message =
      error instanceof Error
        ? error.message
        : "No se pudo generar la ilustración.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
