"use client";

import { FileText } from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import type { CategoryExample } from "@/lib/categories";
import type { NavigateFn } from "@/lib/types";

interface InputScreenProps {
  categoryLabel: string;
  categoryDescription: string;
  categoryExamples: CategoryExample[];
  selectedExampleId: string | null;
  placeholder: string;
  inputText: string;
  onInputChange: (text: string) => void;
  onSelectExample: (exampleId: string, text: string) => void;
  onNavigate: NavigateFn;
  onStartAnalysis: () => void;
}

export function InputScreen({
  categoryLabel,
  categoryDescription,
  categoryExamples,
  selectedExampleId,
  placeholder,
  inputText,
  onInputChange,
  onSelectExample,
  onNavigate,
  onStartAnalysis,
}: InputScreenProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[var(--fin-surface)]">
      <ScreenHeader
        title="문서 입력"
        subtitle={categoryLabel}
        onBack={() => onNavigate("home")}
      />

      <div className="safe-scroll-pb flex-1 space-y-5 overflow-auto px-4 py-5">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-800">
            읽어도 바로 이해되지 않는 문장이 있나요?
          </p>
          <p className="text-xs leading-relaxed text-slate-500">
            {categoryDescription}
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="finance-input"
            className="flex items-center gap-2 text-sm font-semibold text-slate-800"
          >
            <FileText className="h-4 w-4 text-[#1e3a8a]" aria-hidden />
            붙여넣을 문장
          </label>
          <textarea
            id="finance-input"
            value={inputText}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder={placeholder}
            className="min-h-[140px] w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-[15px] leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-[#1e3a8a]/30 focus:ring-2 focus:ring-[#1e3a8a]/15 focus:outline-none"
          />
        </div>

        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-600">
            예시 문장으로 빠르게 체험
          </p>
          <div className="space-y-2">
            {categoryExamples.map((example) => {
              const isSelected = selectedExampleId === example.id;
              return (
                <button
                  key={example.id}
                  type="button"
                  onClick={() => onSelectExample(example.id, example.text)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors active:scale-[0.99] ${
                    isSelected
                      ? "border-[#1e3a8a] bg-blue-50/80 ring-1 ring-[#1e3a8a]/20"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <p
                    className={`text-[13px] leading-relaxed ${
                      isSelected
                        ? "font-medium text-[#1e3a8a]"
                        : "text-slate-600"
                    }`}
                  >
                    {example.text}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-center text-[11px] text-slate-400">
          개인정보(주민번호·계좌번호)는 입력하지 마세요
        </p>
      </div>

      <div className="safe-footer border-t border-slate-100 bg-white px-4 pt-3">
        <button
          type="button"
          onClick={onStartAnalysis}
          disabled={!inputText.trim()}
          className="w-full rounded-2xl bg-[#1e3a8a] py-4 text-base font-semibold text-white transition-opacity active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          쉬운 말로 바꾸기
        </button>
      </div>
    </div>
  );
}
