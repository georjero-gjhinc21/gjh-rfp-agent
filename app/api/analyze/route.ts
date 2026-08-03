import { NextRequest, NextResponse } from "next/server";
import { analyzeRfp } from "@/lib/gemini";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const modelId = formData.get("modelId");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file was attached to the request." }, { status: 400 });
    }
    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "Only PDF files are accepted." }, { status: 400 });
    }
    if (typeof modelId !== "string") {
      return NextResponse.json({ error: "Missing modelId." }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base64 = buffer.toString("base64");

    const analysis = await analyzeRfp(base64, modelId);
    return NextResponse.json({ analysis });
  } catch (err) {
    console.error("[/api/analyze]", err);
    const message = err instanceof Error ? err.message : "Analysis failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
