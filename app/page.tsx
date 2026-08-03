"use client";

import { useMemo, useState, useEffect } from "react";
import StageTracker from "@/components/StageTracker";
import UploadStage from "@/components/UploadStage";
import AnalysisStage from "@/components/AnalysisStage";
import QuestionsStage from "@/components/QuestionsStage";
import ResponseStage from "@/components/ResponseStage";
import { DEFAULT_MODEL_ID } from "@/lib/models";
import type { AnalysisResult, StageId } from "@/lib/types";

function generateDocketNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(Math.random() * 900 + 100);
  return `RFP-${y}${m}${d}-${rand}`;
}

export default function Home() {
  const [docket, setDocket] = useState<string>("");
  useEffect(() => {
    setDocket(generateDocketNumber());
  }, []);
  const [stage, setStage] = useState<StageId>("intake");
  const [reached, setReached] = useState<StageId[]>(["intake"]);

  const [modelId, setModelId] = useState(DEFAULT_MODEL_ID);
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [draft, setDraft] = useState<string | null>(null);

  const goTo = (id: StageId) => {
    if (reached.includes(id)) setStage(id);
  };

  const advance = (id: StageId) => {
    setStage(id);
    setReached((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setAnalyzing(true);
    setAnalyzeError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("modelId", modelId);
      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed.");
      setAnalysis(data.analysis as AnalysisResult);
      advance("analysis");
    } catch (err) {
      setAnalyzeError(err instanceof Error ? err.message : "Analysis failed.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleGenerate = async () => {
    if (!analysis) return;
    setGenerating(true);
    setGenerateError(null);
    try {
      const res = await fetch("/api/generate-response", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ analysis, answers, modelId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Draft generation failed.");
      setDraft(data.response as string);
      advance("response");
    } catch (err) {
      setGenerateError(err instanceof Error ? err.message : "Draft generation failed.");
    } finally {
      setGenerating(false);
    }
  };

  const handleStartOver = () => {
    setStage("intake");
    setReached(["intake"]);
    setFile(null);
    setAnalysis(null);
    setAnswers({});
    setDraft(null);
    setAnalyzeError(null);
    setGenerateError(null);
  };

  const stageLabel = useMemo(() => {
    switch (stage) {
      case "intake":
        return "Awaiting document";
      case "analysis":
        return "Under review";
      case "inquiry":
        return "Pending answers";
      case "response":
        return "Complete";
    }
  }, [stage]);

  return (
    <div className="flex-1 flex flex-col items-center px-4 py-10 sm:py-16">
      <header className="w-full max-w-3xl mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/50 mb-2">
            Docket No. {docket} &middot; {stageLabel}
          </p>
          <h1 className="font-display italic text-3xl sm:text-4xl font-semibold text-paper">
            RFP Response Agent
          </h1>
        </div>
      </header>

      <main className="w-full max-w-3xl rounded-md overflow-hidden bg-paper paper-shadow">
        <StageTracker current={stage} reached={reached} onSelect={goTo} />

        {stage === "intake" && (
          <UploadStage
            modelId={modelId}
            onModelChange={setModelId}
            file={file}
            onFileChange={setFile}
            onAnalyze={handleAnalyze}
            analyzing={analyzing}
            error={analyzeError}
          />
        )}

        {stage === "analysis" && analysis && (
          <AnalysisStage analysis={analysis} onContinue={() => advance("inquiry")} />
        )}

        {stage === "inquiry" && analysis && (
          <QuestionsStage
            analysis={analysis}
            answers={answers}
            onAnswerChange={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
            onGenerate={handleGenerate}
            generating={generating}
            error={generateError}
          />
        )}

        {stage === "response" && draft && analysis && (
          <ResponseStage draft={draft} rfpTitle={analysis.rfpTitle} onStartOver={handleStartOver} />
        )}
      </main>

      <p className="w-full max-w-3xl mt-4 font-mono text-[11px] text-paper/35">
        Every draft is a starting point — review against the source RFP before submission.
      </p>
    </div>
  );
}
