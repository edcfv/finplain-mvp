import { CreditCard, Home, Shield } from "lucide-react";
import type { FinanceCategory } from "@/lib/categories";

interface HomeScreenProps {
  onSelectCategory: (category: FinanceCategory) => void;
  onStart: () => void;
}

const categories: {
  id: FinanceCategory;
  icon: typeof Home;
  label: string;
  color: string;
}[] = [
  { id: "jeonse-loan", icon: Home, label: "전세대출", color: "bg-blue-500" },
  { id: "card", icon: CreditCard, label: "카드", color: "bg-indigo-500" },
  { id: "insurance", icon: Shield, label: "보험", color: "bg-violet-500" },
];

export function HomeScreen({ onSelectCategory, onStart }: HomeScreenProps) {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-gradient-to-b from-[#172554] via-[#1e3a8a] to-[#1e40af] safe-pt">
      <div
        className="pointer-events-none absolute -top-20 right-0 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl"
        aria-hidden
      />

      <div className="relative flex flex-1 flex-col justify-between px-5 pb-[max(calc(env(safe-area-inset-bottom)+0.75rem),1.25rem)] pt-2">
        <div className="space-y-5">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
            FinPlain
          </span>

          <div className="space-y-3">
            <p className="text-base font-medium leading-snug text-blue-100/95">
              이해하지 못한 채
              <br />
              금융 결정을 하고 있진 않나요?
            </p>
            <h1 className="text-[1.65rem] leading-[1.25] font-bold tracking-tight text-white">
              복잡한 금융 문서,
              <br />
              쉬운 말로 바꿔보세요.
            </h1>
          </div>

          <p className="max-w-[280px] text-sm leading-relaxed text-blue-100/80">
            약관 한 줄만 붙여넣어도
            <br />
            무엇을 확인해야 하는지 알 수 있어요.
          </p>
        </div>

        <div className="space-y-4 pt-6">
          <button
            type="button"
            onClick={onStart}
            className="w-full rounded-2xl bg-white px-4 py-4 text-base font-semibold text-[#1e3a8a] shadow-lg transition-transform active:scale-[0.98]"
          >
            문서 붙여넣고 시작하기
          </button>
          <p className="text-center text-xs text-blue-200/70">
            가입 없이 · 1분 안에 결과 확인
          </p>

          <div className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm">
            <p className="mb-3 text-xs font-medium text-white/85">
              이런 문서부터 시작해 보세요
            </p>
            <div className="grid grid-cols-1 gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-left transition-colors hover:bg-white/15 active:scale-[0.99]"
                  >
                    <div className={`${category.color} rounded-lg p-2`}>
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm font-medium text-white">
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
