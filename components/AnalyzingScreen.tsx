"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { NavigateFn } from "@/lib/types";

interface AnalyzingScreenProps {
  categoryLabel: string;
  sourceText: string;
  onNavigate: NavigateFn;
  analysisDone: boolean;
  analysisError: string | null;
}

const STEPS = [
  { label: "핵심 조건 찾는 중", keyword: "조건" },
  { label: "쉬운 말로 바꾸는 중", keyword: "쉬운 말" },
  { label: "확인할 질문 정리 중", keyword: "질문" },
] as const;

const STEP_MS = 550;
const FINAL_DELAY_MS = 350;

function extractKeywords(text: string): string[] {
  const patterns = [
    "우대금리",
    "중도상환",
    "전월 실적",
    "해외 결제",
    "무이자 할부",
    "알릴 의무",
    "보장 제외",
    "갱신형",
    "수수료",
    "보험금",
  ];
  return patterns.filter((p) => text.includes(p)).slice(0, 3);
}

interface AnalyzingStepRunnerProps {
  onAnimationComplete: () => void;
  children: (step: number) => ReactNode;
}

/** 마운트 시 step=0부터 타이머만으로 진행 (effect 내 동기 setState 없음) */
function AnalyzingStepRunner({
  onAnimationComplete,
  children,
}: AnalyzingStepRunnerProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    for (let i = 1; i < STEPS.length; i += 1) {
      timers.push(setTimeout(() => setStep(i), i * STEP_MS));
    }

    timers.push(
      setTimeout(
        () => onAnimationComplete(),
        (STEPS.length - 1) * STEP_MS + FINAL_DELAY_MS,
      ),
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [onAnimationComplete]);

  return <>{children(step)}</>;
}

export function AnalyzingScreen({
  categoryLabel,
  sourceText,
  onNavigate,
  analysisDone,
  analysisError,
}: AnalyzingScreenProps) {
  const [animationDone, setAnimationDone] = useState(false);
  const keywords = useMemo(() => extractKeywords(sourceText), [sourceText]);

  const handleAnimationComplete = useCallback(() => {
    setAnimationDone(true);
  }, []);

  useEffect(() => {
    if (!animationDone || analysisError || !analysisDone) return;

    const timer = setTimeout(() => onNavigate("report"), 250);
    return () => clearTimeout(timer);
  }, [animationDone, analysisDone, analysisError, onNavigate]);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-b from-[#172554] to-[#1e40af] safe-pt">
      <div className="flex flex-1 flex-col items-center justify-center px-5 pb-[max(calc(env(safe-area-inset-bottom)+1rem),1.5rem)]">
        <AnalyzingStepRunner onAnimationComplete={handleAnimationComplete}>
          {(step) => (
            <>
              <div className="mb-6 h-1 w-12 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white transition-all duration-500 ease-out"
                  style={{
                    width: `${((step + 1) / STEPS.length) * 100}%`,
                  }}
                />
              </div>

              <h2 className="mb-2 text-center text-lg font-bold text-white">
                문서를 이해하기 쉽게 바꾸고 있어요
              </h2>
              <p className="mb-6 text-center text-sm text-blue-100/90">
                {categoryLabel}
                {keywords.length > 0 && (
                  <span className="mt-1 block text-xs text-blue-200/80">
                    확인 중: {keywords.join(" · ")}
                  </span>
                )}
              </p>

              {!analysisError && (
                <div className="w-full max-w-sm space-y-2">
                  {STEPS.map((item, index) => (
                    <div
                      key={item.label}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                        index === step
                          ? "bg-white/15"
                          : index < step
                            ? "bg-white/8"
                            : "opacity-40"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          index < step
                            ? "bg-white text-[#1e3a8a]"
                            : index === step
                              ? "border border-white/40 text-white"
                              : "border border-white/20 text-white/50"
                        }`}
                      >
                        {index < step ? "✓" : index + 1}
                      </span>
                      <span className="text-sm font-medium text-white">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {analysisError ? (
                <div className="mt-6 w-full max-w-sm space-y-3">
                  <p className="rounded-xl bg-red-500/20 px-4 py-3 text-center text-sm text-white">
                    {analysisError}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate("input")}
                    className="w-full rounded-xl bg-white py-3 text-sm font-semibold text-[#1e3a8a]"
                  >
                    다시 시도
                  </button>
                </div>
              ) : (
                <p className="mt-8 text-center text-xs text-blue-200/60">
                  {analysisDone && !animationDone
                    ? "거의 다 됐어요"
                    : "잠시만 기다려 주세요"}
                </p>
              )}
            </>
          )}
        </AnalyzingStepRunner>
      </div>
    </div>
  );
}
