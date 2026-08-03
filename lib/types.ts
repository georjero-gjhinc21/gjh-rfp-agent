export type StageId = "intake" | "analysis" | "inquiry" | "response";

export interface RequirementItem {
  id: string;
  category: string;
  description: string;
  priority: "must" | "should" | "nice";
}

export interface ClarifyingQuestion {
  id: string;
  question: string;
  reason: string;
}

export interface AnalysisResult {
  issuingOrganization: string;
  rfpTitle: string;
  dueDate: string;
  summary: string;
  requirements: RequirementItem[];
  questions: ClarifyingQuestion[];
}

export interface GenerateResponsePayload {
  analysis: AnalysisResult;
  answers: Record<string, string>;
  modelId: string;
}
