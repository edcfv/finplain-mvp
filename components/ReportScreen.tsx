"use client";

import { useState } from "react";
import { AlertCircle, MessageCircleQuestion } from "lucide-react";
import { BeforeAfterCard } from "@/components/BeforeAfterCard";
import { ScreenHeader } from "@/components/ScreenHeader";
import type { AnalysisReport } from "@/lib/analysis-types";
import type { NavigateFn } from "@/lib/types";

interface ReportScreenProps {
  report: AnalysisReport | null;
  categoryLabel: string;
  sourceText: string;
  onNavigate: NavigateFn;
  onRetry: () => void;
}

export function ReportScreen({
  report,
  categoryLabel,
  sourceText,
  onNavigate,
  onRetry,
}: ReportScreenProps) {
  const analysisTypeLabel =
    report?.meta?.analysisTypeLabel ?? `${categoryLabel} 분석`;
  const originalText = sourceText.trim() || report?.meta?.sourceText || "";
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index],
    );
  };

  if (!report) {
    return (
      <div className="flex min-h-0 flex-1 flex-col bg-[var(--fin-surface)]">
        <ScreenHeader
          title="분석 결과"
          subtitle={categoryLabel}
          onBack={() => onNavigate("home")}
        />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6">
          <p className="text-center text-sm text-slate-600">
            분석 결과를 불러오지 못했습니다.
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="rounded-2xl bg-[#1e3a8a] px-6 py-3 text-sm font-semibold text-white"
          >
            다시 분석하기
          </button>
        </div>
      </div>
    );
  }

  let questionIndex = 0;
  const checkedCount = checkedItems.length;

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[var(--fin-surface)]">
      <ScreenHeader
        title="쉬운 말 리포트"
        subtitle={categoryLabel}
        onBack={() => onNavigate("home")}
      />

      <div className="safe-scroll-pb flex-1 space-y-5 overflow-auto px-4 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#1e3a8a] px-3 py-1 text-xs font-semibold text-white">
            {categoryLabel}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {analysisTypeLabel}
          </span>
        </div>

        {originalText ? (
          <BeforeAfterCard
            originalText={originalText}
            easyTitle={report.summary.title}
            easyDescription={report.summary.description}
          />
        ) : (
          <section className="fin-glow-navy rounded-2xl bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] p-5 text-white">
            <p className="mb-2 text-[11px] font-semibold tracking-wide text-blue-100 uppercase">
              쉬운 말 요약
            </p>
            <h2 className="text-hero mb-3 text-white">{report.summary.title}</h2>
            <p className="text-sm leading-relaxed text-blue-50/95">
              {report.summary.description}
            </p>
          </section>
        )}

        {report.keyConditions.length > 0 && (
          <section className="fin-card p-4">
            <h3 className="mb-3 text-sm font-bold text-slate-900">
              꼭 알아두면 좋은 조건
            </h3>
            <div className="space-y-3">
              {report.keyConditions.map((condition) => (
                <div
                  key={condition.title}
                  className="flex items-start gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0"
                >
                  <span
                    className={`shrink-0 rounded-lg px-2 py-1 text-[11px] font-bold ${condition.tagColor}`}
                  >
                    {condition.tag}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold text-slate-900">
                      {condition.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {condition.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {report.reviewConditions.length > 0 && (
          <section className="rounded-2xl border-2 border-amber-200/80 bg-amber-50 p-4">
            <div className="mb-3 flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                aria-hidden
              />
              <div>
                <h3 className="text-sm font-bold text-amber-950">
                  놓치면 손해 볼 수 있는 조건
                </h3>
                <p className="mt-0.5 text-xs text-amber-800/90">
                  결정 전에 반드시 확인하세요
                </p>
              </div>
            </div>
            <div className="space-y-2.5">
              {report.reviewConditions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-amber-100 bg-white p-3.5"
                >
                  <p className="text-[15px] font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {report.checklist.length > 0 && (
          <section className="fin-card-elevated p-4">
            <div className="mb-4 flex items-start gap-3">
              <div className="rounded-xl bg-indigo-50 p-2">
                <MessageCircleQuestion
                  className="h-5 w-5 text-indigo-600"
                  aria-hidden
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  상담 전, 이렇게 물어보세요
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  FinPlain은 상품을 추천하지 않아요.
                  <br />
                  <span className="font-medium text-slate-800">
                    내가 확인해야 할 질문
                  </span>
                  을 정리해 드립니다.
                </p>
              </div>
            </div>

            {checkedCount > 0 && (
              <p className="mb-3 text-xs font-medium text-indigo-600">
                {checkedCount}개 질문 확인 완료
              </p>
            )}

            {report.checklist.map((section) => (
              <div key={section.category} className="mb-5 last:mb-0">
                <p className="mb-2.5 text-xs font-bold tracking-wide text-indigo-700 uppercase">
                  {section.category}
                </p>
                <div className="space-y-2.5">
                  {section.items.map((question) => {
                    const currentIndex = questionIndex++;
                    const isChecked = checkedItems.includes(currentIndex);

                    return (
                      <button
                        key={currentIndex}
                        type="button"
                        onClick={() => toggleCheck(currentIndex)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors active:scale-[0.99] ${
                          isChecked
                            ? "border-slate-200 bg-slate-50"
                            : "border-slate-200/80 bg-white hover:border-indigo-200 hover:bg-indigo-50/30"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                            isChecked
                              ? "border-[#1e3a8a] bg-[#1e3a8a]"
                              : "border-slate-300"
                          }`}
                        >
                          {isChecked && (
                            <svg
                              className="h-3 w-3 text-white"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              aria-hidden
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                        </span>
                        <span
                          className={`text-sm leading-relaxed ${
                            isChecked
                              ? "text-slate-400 line-through"
                              : "font-medium text-slate-800"
                          }`}
                        >
                          {question}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>
        )}

        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          다른 문서도 분석하기
        </button>
      </div>
    </div>
  );
}
