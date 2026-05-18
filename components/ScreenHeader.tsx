import { ArrowLeft } from "lucide-react";

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack: () => void;
}

export function ScreenHeader({ title, subtitle, onBack }: ScreenHeaderProps) {
  return (
    <header className="safe-pt sticky top-0 z-10 flex items-center gap-3 border-b border-slate-100/80 bg-white/95 px-4 py-3.5 backdrop-blur-sm">
      <button
        type="button"
        onClick={onBack}
        className="rounded-xl p-2 text-slate-600 transition-colors hover:bg-slate-100 active:scale-95"
        aria-label="뒤로 가기"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>
      <div className="min-w-0 flex-1">
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        {subtitle ? (
          <p className="truncate text-xs font-medium text-[#1e3a8a]">
            {subtitle}
          </p>
        ) : null}
      </div>
    </header>
  );
}
