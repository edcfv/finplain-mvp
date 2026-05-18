"use client";

import { useCallback, useEffect, useState } from "react";
import { AnalyzingScreen } from "@/components/AnalyzingScreen";
import { HomeScreen } from "@/components/HomeScreen";
import { InputScreen } from "@/components/InputScreen";
import { ReportScreen } from "@/components/ReportScreen";
import {
  DEFAULT_CATEGORY,
  getCategoryConfig,
  getDefaultExample,
  type FinanceCategory,
} from "@/lib/categories";
import type { AnalysisReport } from "@/lib/analysis-types";
import type { Screen } from "@/lib/types";

export default function Page() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedCategory, setSelectedCategory] =
    useState<FinanceCategory>(DEFAULT_CATEGORY);
  const [selectedExampleId, setSelectedExampleId] = useState<string | null>(
    null,
  );
  const [inputText, setInputText] = useState("");
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [analysisDone, setAnalysisDone] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisRunId, setAnalysisRunId] = useState(0);

  const categoryConfig = getCategoryConfig(selectedCategory);

  const selectCategory = useCallback((category: FinanceCategory) => {
    const example = getDefaultExample(category);
    setSelectedCategory(category);
    setSelectedExampleId(example.id);
    setInputText(example.text);
  }, []);

  const goToInput = useCallback(() => {
    setScreen("input");
  }, []);

  const handleSelectCategory = useCallback(
    (category: FinanceCategory) => {
      selectCategory(category);
      goToInput();
    },
    [selectCategory, goToInput],
  );

  const handleStartFromHome = useCallback(() => {
    const example = getDefaultExample(selectedCategory);
    setInputText((prev) => prev.trim() || example.text);
    setSelectedExampleId((prev) => prev ?? example.id);
    goToInput();
  }, [selectedCategory, goToInput]);

  const handleInputChange = useCallback((text: string) => {
    setInputText(text);
    setSelectedExampleId(null);
  }, []);

  const handleSelectExample = useCallback((exampleId: string, text: string) => {
    setSelectedExampleId(exampleId);
    setInputText(text);
  }, []);

  const startAnalysis = useCallback(() => {
    setReport(null);
    setAnalysisDone(false);
    setAnalysisError(null);
    setAnalysisRunId((id) => id + 1);
    setScreen("analyzing");
  }, []);

  useEffect(() => {
    if (screen !== "analyzing") return;

    let cancelled = false;

    const run = async () => {
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: inputText.trim(),
            category: selectedCategory,
            exampleId: selectedExampleId,
          }),
        });

        const data = await response.json();

        if (cancelled) return;

        if (!response.ok) {
          throw new Error(
            typeof data.error === "string"
              ? data.error
              : "분석에 실패했습니다.",
          );
        }

        setReport(data as AnalysisReport);
        setAnalysisDone(true);
      } catch (error) {
        if (cancelled) return;
        setAnalysisError(
          error instanceof Error ? error.message : "분석에 실패했습니다.",
        );
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [screen, inputText, selectedCategory, selectedExampleId]);

  const renderScreen = () => {
    switch (screen) {
      case "home":
        return (
          <HomeScreen
            onSelectCategory={handleSelectCategory}
            onStart={handleStartFromHome}
          />
        );
      case "input":
        return (
          <InputScreen
            categoryLabel={categoryConfig.label}
            categoryDescription={categoryConfig.description}
            categoryExamples={categoryConfig.examples}
            selectedExampleId={selectedExampleId}
            placeholder={categoryConfig.placeholder}
            inputText={inputText}
            onInputChange={handleInputChange}
            onSelectExample={handleSelectExample}
            onNavigate={setScreen}
            onStartAnalysis={startAnalysis}
          />
        );
      case "analyzing":
        return (
          <AnalyzingScreen
            key={analysisRunId}
            categoryLabel={categoryConfig.label}
            sourceText={inputText.trim()}
            onNavigate={setScreen}
            analysisDone={analysisDone}
            analysisError={analysisError}
          />
        );
      case "report":
        return (
          <ReportScreen
            report={report}
            categoryLabel={categoryConfig.label}
            sourceText={inputText.trim()}
            onNavigate={setScreen}
            onRetry={startAnalysis}
          />
        );
      default:
        return (
          <HomeScreen
            onSelectCategory={handleSelectCategory}
            onStart={handleStartFromHome}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen min-h-dvh justify-center bg-slate-200/60">
      <main className="flex min-h-screen min-h-dvh w-full max-w-md flex-col overflow-hidden bg-white shadow-[0_0_40px_rgba(30,58,138,0.12)] safe-px">
        {renderScreen()}
      </main>
    </div>
  );
}
