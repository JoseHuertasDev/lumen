import { NextResponse } from "next/server";
import { findAgyBinary } from "@/lib/agy";

export const dynamic = "force-dynamic";

export async function GET() {
  const hasServerKey = Boolean(process.env.GEMINI_API_KEY?.trim());
  let agyPath: string | null = null;
  try {
    agyPath = findAgyBinary();
  } catch {
    agyPath = null;
  }

  return NextResponse.json({
    status: "ok",
    mode: hasServerKey ? "shared-key" : "byok",
    hasServerKey,
    hasAgyCli: Boolean(agyPath),
    agyPath,
  });
}
