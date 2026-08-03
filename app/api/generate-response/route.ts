import { NextRequest, NextResponse } from "next/server";
import { generateProposalResponse } from "@/lib/gemini";
import type { GenerateResponsePayload } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json()) as GenerateResponsePayload;

    if (!payload.analysis || !payload.modelId) {
      return NextResponse.json({ error: "Missing analysis or modelId." }, { status: 400 });
    }

    const response = await generateProposalResponse(payload);
    return NextResponse.json({ response });
  } catch (err) {
    console.error("[/api/generate-response]", err);
    const message = err instanceof Error ? err.message : "Draft generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
