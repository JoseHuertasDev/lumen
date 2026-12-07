import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";
import type { ExtractedSection } from "@/types/book";

function cleanWhitespace(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function stripHtml(html: string): string {
  return cleanWhitespace(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<\/(p|div|h1|h2|h3|h4|li|br|section|article)>/gi, "\n\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/[ \t]{2,}/g, " ")
  );
}

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function splitIntoChapters(fullText: string): ExtractedSection[] {
  const cleaned = cleanWhitespace(fullText);
  if (!cleaned) return [];

  // Detect chapter headings like "Capítulo 1", "Chapter 1", "CAPÍTULO I", etc.
  const headingRegex =
    /(?:^|\n)((?:cap[ií]tulo|chapter|parte|secci[oó]n)\s+(?:\d+|[ivxlcdm]+|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)[^\n]*)/gi;
  const matches = [...cleaned.matchAll(headingRegex)];

  if (matches.length >= 2) {
    const sections: ExtractedSection[] = [];
    for (let i = 0; i < matches.length; i++) {
      const start = matches[i].index ?? 0;
      const end =
        i + 1 < matches.length ? (matches[i + 1].index ?? cleaned.length) : cleaned.length;
      const chunk = cleaned.slice(start, end).trim();
      const firstLine = matches[i][1].trim();
      if (wordCount(chunk) >= 35) {
        sections.push({
          id: `sec-${i + 1}`,
          title: firstLine.slice(0, 90),
          preview: chunk.slice(0, 180).replace(/\n/g, " ") + "...",
          text: chunk,
          wordCount: wordCount(chunk),
        });
      }
    }
    if (sections.length > 0) return sections.slice(0, 30);
  }

  // Fallback: chunk by ~1,800 words so large PDFs are still easy to adapt chapter by chapter
  const paragraphs = cleaned.split(/\n\n+/);
  const sections: ExtractedSection[] = [];
  let buffer: string[] = [];
  let count = 0;

  for (const para of paragraphs) {
    const wc = wordCount(para);
    if (count + wc > 1800 && buffer.length > 0) {
      const text = buffer.join("\n\n");
      sections.push({
        id: `part-${sections.length + 1}`,
        title: `Sección ${sections.length + 1}`,
        preview: text.slice(0, 180).replace(/\n/g, " ") + "...",
        text,
        wordCount: count,
      });
      buffer = [];
      count = 0;
    }
    buffer.push(para);
    count += wc;
  }

  if (buffer.length > 0) {
    const text = buffer.join("\n\n");
    sections.push({
      id: `part-${sections.length + 1}`,
      title:
        sections.length === 0
          ? "Texto completo"
          : `Sección ${sections.length + 1}`,
      preview: text.slice(0, 180).replace(/\n/g, " ") + "...",
      text,
      wordCount: count,
    });
  }

  return sections.slice(0, 30);
}

async function extractEpub(buffer: Buffer): Promise<{
  title: string;
  sections: ExtractedSection[];
}> {
  const zip = await JSZip.loadAsync(buffer);
  const htmlFiles = Object.keys(zip.files)
    .filter((name) => /\.(xhtml|html|htm)$/i.test(name) && !zip.files[name].dir)
    .sort();

  const sections: ExtractedSection[] = [];
  let detectedTitle = "";

  // Try to read OPF title if present
  const opfFile = Object.keys(zip.files).find((name) => /\.opf$/i.test(name));
  if (opfFile) {
    const opfXml = await zip.files[opfFile].async("string");
    const titleMatch = opfXml.match(/<dc:title[^>]*>([\s\S]*?)<\/dc:title>/i);
    if (titleMatch?.[1]) {
      detectedTitle = stripHtml(titleMatch[1]);
    }
  }

  for (let i = 0; i < htmlFiles.length; i++) {
    const raw = await zip.files[htmlFiles[i]].async("string");
    const headingMatch = raw.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i);
    const heading = headingMatch ? stripHtml(headingMatch[1]) : "";
    const text = stripHtml(raw);
    const wc = wordCount(text);

    if (wc >= 60) {
      sections.push({
        id: `epub-${sections.length + 1}`,
        title: heading || `Sección ${sections.length + 1}`,
        preview: text.slice(0, 180).replace(/\n/g, " ") + "...",
        text,
        wordCount: wc,
      });
    }
  }

  return { title: detectedTitle, sections: sections.slice(0, 35) };
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No se recibió ningún archivo." },
        { status: 400 }
      );
    }

    const fileName = file.name.toLowerCase();
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let suggestedTitle = file.name.replace(/\.(pdf|epub|txt|md)$/i, "");
    let sections: ExtractedSection[] = [];

    if (fileName.endsWith(".pdf")) {
      // Dynamic import avoids pdf-parse's test file side-effect at build time
      const pdfParseModule = await import("pdf-parse/lib/pdf-parse.js");
      const pdfParse = pdfParseModule.default ?? pdfParseModule;
      const pdfData = await pdfParse(buffer);
      if (pdfData.info?.Title) {
        suggestedTitle = String(pdfData.info.Title);
      }
      sections = splitIntoChapters(pdfData.text || "");
    } else if (fileName.endsWith(".epub")) {
      const epub = await extractEpub(buffer);
      if (epub.title) suggestedTitle = epub.title;
      sections = epub.sections;
    } else if (fileName.endsWith(".txt") || fileName.endsWith(".md")) {
      const text = buffer.toString("utf-8");
      sections = splitIntoChapters(text);
    } else {
      return NextResponse.json(
        { error: "Formato no soportado. Usá PDF, EPUB, TXT o Markdown (.md)." },
        { status: 400 }
      );
    }

    if (sections.length === 0) {
      return NextResponse.json(
        {
          error:
            "No pudimos extraer texto legible del archivo (si es un PDF escaneado como imagen, pegá el texto directamente).",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      suggestedTitle,
      sections,
      totalWords: sections.reduce((acc, s) => acc + s.wordCount, 0),
    });
  } catch (error) {
    console.error("Error in /api/extract:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? `No se pudo leer el archivo: ${error.message}`
            : "Error al procesar el archivo.",
      },
      { status: 500 }
    );
  }
}
