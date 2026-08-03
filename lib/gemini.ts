import { GoogleGenerativeAI, SchemaType, type ObjectSchema } from "@google/generative-ai";
import type { AnalysisResult, GenerateResponsePayload } from "./types";
import { getModel } from "./models";

function client() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it to .env.local — see README.md."
    );
  }
  return new GoogleGenerativeAI(apiKey);
}

const analysisSchema: ObjectSchema = {
  type: SchemaType.OBJECT,
  properties: {
    issuingOrganization: { type: SchemaType.STRING },
    rfpTitle: { type: SchemaType.STRING },
    dueDate: {
      type: SchemaType.STRING,
      description: "Submission deadline as written in the document, or 'Not specified'.",
    },
    summary: {
      type: SchemaType.STRING,
      description: "A 3-5 sentence plain-language brief of what the issuer wants and why.",
    },
    requirements: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          id: { type: SchemaType.STRING },
          category: {
            type: SchemaType.STRING,
            description: "e.g. Technical, Compliance, Timeline, Budget, Staffing, Security",
          },
          description: { type: SchemaType.STRING },
          priority: {
            type: SchemaType.STRING,
            format: "enum",
            enum: ["must", "should", "nice"],
          },
        },
        required: ["id", "category", "description", "priority"],
      },
    },
    questions: {
      type: SchemaType.ARRAY,
      description:
        "3-8 targeted clarifying questions a proposal writer would still need answered to write a compliant, compelling response.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          id: { type: SchemaType.STRING },
          question: { type: SchemaType.STRING },
          reason: {
            type: SchemaType.STRING,
            description: "One sentence on why this answer changes the response.",
          },
        },
        required: ["id", "question", "reason"],
      },
    },
  },
  required: [
    "issuingOrganization",
    "rfpTitle",
    "dueDate",
    "summary",
    "requirements",
    "questions",
  ],
};

const ANALYZE_PROMPT = `You are a proposal manager's assistant. Read the attached RFP (Request for
Proposal) document in full and produce a structured intake record:

- Identify the issuing organization and the RFP's title, exactly as named in the document.
- Find the submission deadline. If none is stated, say "Not specified".
- Write a short plain-language summary of what is being requested and the evaluation
  priorities, for someone who has not read the document.
- Extract the concrete requirements (technical, compliance, timeline, budget, staffing,
  security, format, etc.), each tagged with a priority: "must" for mandatory/shall
  requirements, "should" for strongly preferred, "nice" for optional or bonus items.
- Draft 3-8 targeted clarifying questions — the specific unknowns a proposal writer
  would need answered before they could draft a compliant, compelling response
  (e.g. team availability, past performance examples to cite, pricing strategy,
  subcontractor plans). Do not ask questions the document already answers.

Return only data that fits the response schema.`;

export async function analyzeRfp(
  pdfBase64: string,
  modelId: string
): Promise<AnalysisResult> {
  const genAI = client();
  const model = genAI.getGenerativeModel({
    model: getModel(modelId).apiModel,
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: analysisSchema,
    },
  });

  const result = await model.generateContent([
    { inlineData: { data: pdfBase64, mimeType: "application/pdf" } },
    { text: ANALYZE_PROMPT },
  ]);

  const text = result.response.text();
  return JSON.parse(text) as AnalysisResult;
}

export async function generateProposalResponse({
  analysis,
  answers,
  modelId,
}: GenerateResponsePayload): Promise<string> {
  const genAI = client();
  const model = genAI.getGenerativeModel({ model: getModel(modelId).apiModel });

  const answeredQuestions = analysis.questions
    .map((q) => `Q: ${q.question}\nA: ${answers[q.id]?.trim() || "(no answer provided)"}`)
    .join("\n\n");

  const requirementsList = analysis.requirements
    .map((r) => `- [${r.priority.toUpperCase()}] (${r.category}) ${r.description}`)
    .join("\n");

  const prompt = `You are drafting a compliant, persuasive proposal response to the RFP below.
Write in Markdown, structured with headings that mirror how an evaluator will score this
submission (e.g. Executive Summary, Understanding of Requirements, Technical Approach,
Timeline, Staffing, Compliance Matrix, Pricing Approach — adapt to what's relevant).
Address every "must" requirement explicitly. Weave in the answers below naturally;
do not just restate them as a Q&A transcript. Keep the tone confident and specific,
never generic filler.

RFP: "${analysis.rfpTitle}" issued by ${analysis.issuingOrganization}
Deadline: ${analysis.dueDate}

Summary of the request:
${analysis.summary}

Requirements to address:
${requirementsList}

Clarifying answers from the proposal team:
${answeredQuestions}

Write the full proposal response now.`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}
