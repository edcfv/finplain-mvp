import { ArrowDown } from "lucide-react";

interface BeforeAfterCardProps {
  originalText: string;
  easyTitle: string;
  easyDescription: string;
}

export function BeforeAfterCard({
  originalText,
  easyTitle,
  easyDescription,
}: BeforeAfterCardProps) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
          Before · 원문
        </p>
        <p className="text-sm leading-relaxed text-slate-600">{originalText}</p>
        <p className="mt-2 text-xs text-slate-400">
          읽어도 무슨 뜻인지 바로 이해되지 않는 문장
        </p>
      </div>

      <div className="flex justify-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1e3a8a]/10">
          <ArrowDown className="h-4 w-4 text-[#1e3a8a]" aria-hidden />
        </div>
      </div>

      <div className="fin-glow-navy rounded-2xl bg-gradient-to-br from-[#1e3a8a] to-[#2563eb] p-5 text-white">
        <p className="mb-3 text-[11px] font-semibold tracking-wide text-blue-100 uppercase">
          After · 쉬운 말
        </p>
        <h2 className="text-hero mb-3 text-white">{easyTitle}</h2>
        <p className="text-sm leading-relaxed text-blue-50/95">
          {easyDescription}
        </p>
      </div>
    </div>
  );
}
