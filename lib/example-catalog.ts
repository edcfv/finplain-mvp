import type { AnalysisReport } from "@/lib/analysis-types";

export type FinanceCategory = "jeonse-loan" | "card" | "insurance";

export interface CategoryExample {
  id: string;
  text: string;
  analysisTypeLabel: string;
}

export const CATEGORY_EXAMPLES: Record<FinanceCategory, CategoryExample[]> = {
  "jeonse-loan": [
    {
      id: "loan-preferential-rate",
      text: "우대금리 조건을 충족하지 못하면 기존보다 높은 금리가 적용될 수 있음",
      analysisTypeLabel: "대출 우대금리 조건",
    },
    {
      id: "loan-prepayment-fee",
      text: "계약 기간 중 일부 상환 시 중도상환수수료가 부과될 수 있음",
      analysisTypeLabel: "대출 중도상환수수료",
    },
    {
      id: "loan-lease-review",
      text: "임대차계약이 종료되거나 보증금이 변경되면 대출 조건이 재심사될 수 있음",
      analysisTypeLabel: "대출 조건 재심사",
    },
  ],
  card: [
    {
      id: "card-monthly-performance",
      text: "전월 실적 30만원 이상 사용 시에만 통신비 할인이 제공됨",
      analysisTypeLabel: "카드 실적 조건",
    },
    {
      id: "card-overseas-fee",
      text: "해외 결제 시 국제 브랜드 수수료와 카드사 수수료가 별도로 부과될 수 있음",
      analysisTypeLabel: "카드 해외결제 수수료",
    },
    {
      id: "card-installment-points",
      text: "무이자 할부 이용 금액은 포인트 적립 대상에서 제외될 수 있음",
      analysisTypeLabel: "카드 포인트 적립 제외",
    },
  ],
  insurance: [
    {
      id: "insurance-disclosure-duty",
      text: "계약 전 알릴 의무를 위반한 경우 보험금 지급이 제한될 수 있음",
      analysisTypeLabel: "보험 고지 의무",
    },
    {
      id: "insurance-coverage-exclusion",
      text: "보장 제외 조항에 해당하는 질병이나 사고는 보험금 지급 대상이 아닐 수 있음",
      analysisTypeLabel: "보험 보장 제외",
    },
    {
      id: "insurance-renewal-premium",
      text: "갱신형 보험은 갱신 시 보험료가 인상될 수 있음",
      analysisTypeLabel: "보험료 갱신 인상",
    },
  ],
};

export function getExamplesForCategory(
  category: FinanceCategory,
): CategoryExample[] {
  return CATEGORY_EXAMPLES[category];
}

export function getExampleById(
  exampleId: string,
): CategoryExample | undefined {
  for (const examples of Object.values(CATEGORY_EXAMPLES)) {
    const found = examples.find((e) => e.id === exampleId);
    if (found) return found;
  }
  return undefined;
}

export function getDefaultExample(
  category: FinanceCategory,
): CategoryExample {
  return CATEGORY_EXAMPLES[category][0];
}

/** keyword → exampleId (more specific patterns first) */
const KEYWORD_RULES: { pattern: RegExp; exampleId: string }[] = [
  { pattern: /중도상환/, exampleId: "loan-prepayment-fee" },
  { pattern: /우대금리/, exampleId: "loan-preferential-rate" },
  { pattern: /임대차|보증금|재심사/, exampleId: "loan-lease-review" },
  { pattern: /전월\s*실적|실적\s*30/, exampleId: "card-monthly-performance" },
  { pattern: /해외\s*결제|브랜드\s*수수료/, exampleId: "card-overseas-fee" },
  { pattern: /무이자\s*할부|포인트\s*적립/, exampleId: "card-installment-points" },
  { pattern: /알릴\s*의무/, exampleId: "insurance-disclosure-duty" },
  { pattern: /보장\s*제외/, exampleId: "insurance-coverage-exclusion" },
  { pattern: /갱신형|갱신\s*시/, exampleId: "insurance-renewal-premium" },
];

export function resolveExampleIdFromText(
  text: string,
  category: FinanceCategory,
  exampleId?: string | null,
): string {
  if (exampleId) {
    const byId = getExampleById(exampleId);
    if (byId) return byId.id;
  }

  const normalized = text.replace(/\s+/g, " ").trim();
  for (const { pattern, exampleId: id } of KEYWORD_RULES) {
    if (pattern.test(normalized)) {
      const ex = getExampleById(id);
      if (ex && CATEGORY_EXAMPLES[category].some((e) => e.id === id)) {
        return id;
      }
    }
  }

  const exact = CATEGORY_EXAMPLES[category].find((e) => e.text === normalized);
  if (exact) return exact.id;

  return getDefaultExample(category).id;
}

export type ExampleFallbackEntry = {
  report: Omit<AnalysisReport, "meta">;
  analysisTypeLabel: string;
};
