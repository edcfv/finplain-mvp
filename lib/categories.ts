import type { FinanceCategory } from "@/lib/example-catalog";
import {
  CATEGORY_EXAMPLES,
  getDefaultExample,
  getExamplesForCategory,
  type CategoryExample,
} from "@/lib/example-catalog";

export type { FinanceCategory, CategoryExample };

export interface CategoryConfig {
  id: FinanceCategory;
  label: string;
  description: string;
  placeholder: string;
  examples: CategoryExample[];
}

export const CATEGORY_CONFIG: Record<FinanceCategory, CategoryConfig> = {
  "jeonse-loan": {
    id: "jeonse-loan",
    label: "전세대출",
    description: "금리·상환·수수료·계약 변경 조건 중심으로 분석합니다.",
    placeholder: "대출 약관, 금리·상환·수수료 관련 문장을 입력해 주세요.",
    examples: CATEGORY_EXAMPLES["jeonse-loan"],
  },
  card: {
    id: "card",
    label: "카드",
    description: "실적·혜택·해외결제·적립 조건 중심으로 분석합니다.",
    placeholder: "카드 혜택, 실적, 수수료 관련 문장을 입력해 주세요.",
    examples: CATEGORY_EXAMPLES.card,
  },
  insurance: {
    id: "insurance",
    label: "보험",
    description: "고지 의무·보장 제외·갱신 조건 중심으로 분석합니다.",
    placeholder: "보장 범위, 고지·갱신 조건 관련 문장을 입력해 주세요.",
    examples: CATEGORY_EXAMPLES.insurance,
  },
};

export const DEFAULT_CATEGORY: FinanceCategory = "jeonse-loan";

export function isFinanceCategory(value: unknown): value is FinanceCategory {
  return (
    value === "jeonse-loan" || value === "card" || value === "insurance"
  );
}

export function getCategoryConfig(category: FinanceCategory): CategoryConfig {
  return CATEGORY_CONFIG[category];
}

export function getCategoryLabel(category: FinanceCategory): string {
  return CATEGORY_CONFIG[category].label;
}

export { getDefaultExample, getExamplesForCategory };
