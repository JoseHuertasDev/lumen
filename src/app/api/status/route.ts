import { NextResponse } from "next/server";
import { findAgyBinary } from "@/lib/agy";

export async function GET() {
  const hasServerKey = Boolean(process.env.GEMINI_API_KEY?.trim());
  const agyPath = findAgyBinary();
  return NextResponse.json({
    hasServerKey,
    hasAgyCli: Boolean(agyPath),
    agyPath,
  });
}
