export interface ModelSpec {
  id: string;
  /** Actual model string sent to the Gemini API. Google rotates preview
   * suffixes fairly often — if a call 404s, check
   * https://ai.google.dev/gemini-api/docs/models and update this string. */
  apiModel: string;
  label: string;
  tagline: string;
  inputPrice: number;
  outputPrice: number;
  recommended?: boolean;
}

export const MODELS: ModelSpec[] = [
  {
    id: "gemini-2-5-pro",
    apiModel: "gemini-2.5-pro",
    label: "Gemini 2.5 Pro",
    tagline: "Deep reasoning with extended context — best output quality",
    inputPrice: 1.25,
    outputPrice: 10.0,
  },
  {
    id: "gemini-2-5-flash",
    apiModel: "gemini-2.5-flash",
    label: "Gemini 2.5 Flash",
    tagline: "Hybrid reasoning with 1M context — great balance",
    inputPrice: 0.3,
    outputPrice: 2.5,
    recommended: true,
  },
  {
    id: "gemini-2-0-flash",
    apiModel: "gemini-2.0-flash",
    label: "Gemini 2.0 Flash",
    tagline: "Frontier intelligence built for speed",
    inputPrice: 0.1,
    outputPrice: 0.4,
  },
  {
    id: "gemini-2-0-flash-lite",
    apiModel: "gemini-2.0-flash-lite",
    label: "Gemini 2.0 Flash Lite",
    tagline: "Most cost-efficient — for high-volume or budget use",
    inputPrice: 0.075,
    outputPrice: 0.3,
  },
  {
    id: "gemini-1-5-pro",
    apiModel: "gemini-1.5-pro",
    label: "Gemini 1.5 Pro",
    tagline: "Previous-gen reasoning model — reliable and proven",
    inputPrice: 1.25,
    outputPrice: 10.0,
  },
];

export const DEFAULT_MODEL_ID = MODELS.find((m) => m.recommended)?.id ?? MODELS[0].id;

export function getModel(id: string): ModelSpec {
  return MODELS.find((m) => m.id === id) ?? MODELS[0];
}
