import type { AnalysisReport } from "@/lib/analysis-types";
import type { ExampleFallbackEntry } from "@/lib/example-catalog";

const c = (
  tag: string,
  tagColor: string,
  title: string,
  description: string,
) => ({ tag, tagColor, title, description });

export const EXAMPLE_FALLBACK_REPORTS: Record<string, ExampleFallbackEntry> = {
  "loan-preferential-rate": {
    analysisTypeLabel: "대출 우대금리 조건",
    report: {
      summary: {
        title: "우대 조건을 못 맞추면 금리가 올라갈 수 있어요",
        description:
          "우대금리는 급여이체·카드실적 등 은행이 정한 조건을 계속 유지할 때만 적용됩니다. 조건이 깨지면 기존보다 높은 약정금리가 적용될 수 있습니다.",
      },
      keyConditions: [
        c("금리", "bg-blue-50 text-blue-700", "우대금리 유지 조건", "정해진 이체·실적 조건을 매달 충족해야 우대금리가 유지됩니다."),
        c("변동", "bg-indigo-50 text-indigo-700", "약정금리 전환", "우대 조건 미충족 시 기존보다 높은 금리로 바뀔 수 있습니다."),
      ],
      reviewConditions: [
        { title: "조건 중단 시 즉시 반영 여부", description: "급여이체나 실적 조건을 하루만 놓쳐도 우대가 사라지는지 약관에서 확인이 필요합니다." },
      ],
      checklist: [
        { category: "우대금리", items: ["우대금리가 사라지는 경우는 정확히 언제인가요?", "약정금리는 최대 얼마나 오를 수 있나요?"] },
        { category: "유지 조건", items: ["우대 조건에 포함·제외되는 항목은 무엇인가요?", "조건 변경 시 사전 안내가 오나요?"] },
      ],
    },
  },
  "loan-prepayment-fee": {
    analysisTypeLabel: "대출 중도상환수수료",
    report: {
      summary: {
        title: "일찍 갚아도 수수료가 붙을 수 있어요",
        description:
          "약정 기간이 끝나기 전에 대출을 일부 또는 전부 상환하면 중도상환수수료가 부과될 수 있습니다. 수수료율·적용 기간·면제 조건을 꼭 확인해야 합니다.",
      },
      keyConditions: [
        c("수수료", "bg-blue-50 text-blue-700", "중도상환수수료", "일부 상환 시에도 잔액 기준으로 수수료가 계산될 수 있습니다."),
        c("기간", "bg-indigo-50 text-indigo-700", "적용 기간", "대출 실행 후 일정 기간 동안만 부과되는 경우가 많습니다."),
      ],
      reviewConditions: [
        { title: "일부 상환 시 수수료", description: "전액이 아니라 일부만 갚아도 수수료가 발생하는지 확인이 필요합니다." },
      ],
      checklist: [
        { category: "수수료", items: ["중도상환수수료율은 얼마인가요?", "수수료가 면제되는 시점이 있나요?"] },
        { category: "상환", items: ["일부 상환과 전액 상환의 수수료 계산이 다른가요?", "우대금리와 함께 적용되는 다른 불이익이 있나요?"] },
      ],
    },
  },
  "loan-lease-review": {
    analysisTypeLabel: "대출 조건 재심사",
    report: {
      summary: {
        title: "집 계약이 바뀌면 대출 조건도 달라질 수 있어요",
        description:
          "임대차계약이 끝나거나 보증금이 크게 바뀌면 은행이 대출 조건을 다시 검토할 수 있습니다. 금리·한도·상환 조건이 변경될 수 있습니다.",
      },
      keyConditions: [
        c("계약", "bg-blue-50 text-blue-700", "임대차 변경", "계약 갱신·종료·보증금 증액 시 은행에 통지해야 할 수 있습니다."),
        c("심사", "bg-indigo-50 text-indigo-700", "재심사 결과", "재심사 후 금리 인상·일부 상환 요구 등이 있을 수 있습니다."),
      ],
      reviewConditions: [
        { title: "재심사 시 불이익", description: "조건 변경을 통지하지 않으면 약정 위반으로 불이익이 생길 수 있습니다." },
      ],
      checklist: [
        { category: "재심사", items: ["어떤 경우에 재심사가 진행되나요?", "재심사 시 금리·한도가 어떻게 바뀔 수 있나요?"] },
        { category: "통지", items: ["임대차 변경 시 은행에 알려야 하는 기한이 있나요?", "보증금 증액만으로도 재심사 대상인가요?"] },
      ],
    },
  },
  "card-monthly-performance": {
    analysisTypeLabel: "카드 실적 조건",
    report: {
      summary: {
        title: "실적을 채워야 통신비 할인을 받을 수 있어요",
        description:
          "전월에 30만원 이상 카드를 사용해야 이번 달 통신비 할인 혜택이 적용됩니다. 실적에 포함되지 않는 결제가 있으면 할인이 빠질 수 있습니다.",
      },
      keyConditions: [
        c("실적", "bg-blue-50 text-blue-700", "전월 실적 30만원", "전월 1일~말일 사용 금액 합계가 기준을 넘어야 합니다."),
        c("혜택", "bg-indigo-50 text-indigo-700", "통신비 할인", "할인 한도·적용 통신사·자동이체 조건을 확인해야 합니다."),
      ],
      reviewConditions: [
        { title: "실적 제외 결제", description: "세금·공과금·상품권 등은 실적에서 빠질 수 있어 목표 금액에 못 미칠 수 있습니다." },
      ],
      checklist: [
        { category: "실적", items: ["전월 실적에 포함되지 않는 결제는 무엇인가요?", "가족카드 사용액도 합산되나요?"] },
        { category: "할인", items: ["통신비 할인 한도는 얼마인가요?", "실적 미달 시 할인이 자동으로 중단되나요?"] },
      ],
    },
  },
  "card-overseas-fee": {
    analysisTypeLabel: "카드 해외결제 수수료",
    report: {
      summary: {
        title: "해외에서 쓰면 수수료가 두 번 붙을 수 있어요",
        description:
          "해외 결제 시 국제 브랜드(Visa·Master 등) 수수료와 카드사 자체 수수료가 각각 부과될 수 있습니다. 환율·현지 통화 결제 방식도 확인이 필요합니다.",
      },
      keyConditions: [
        c("수수료", "bg-blue-50 text-blue-700", "브랜드 수수료", "국제 브랜드 이용 수수료가 결제 금액에 더해질 수 있습니다."),
        c("수수료", "bg-indigo-50 text-indigo-700", "카드사 수수료", "카드사가 정한 해외 이용 수수료율이 별도 적용될 수 있습니다."),
      ],
      reviewConditions: [
        { title: "환율·원화 결제", description: "현지 통화 결제(DCC) 선택 시 불리한 환율이 적용될 수 있습니다." },
      ],
      checklist: [
        { category: "해외 이용", items: ["브랜드 수수료와 카드사 수수료율은 각각 얼마인가요?", "원화 결제 시 추가 비용이 있나요?"] },
        { category: "절약", items: ["해외 이용 수수료 면제 프로모션이 있나요?", "공항 라운지·여행 보험은 별도 조건인가요?"] },
      ],
    },
  },
  "card-installment-points": {
    analysisTypeLabel: "카드 포인트 적립 제외",
    report: {
      summary: {
        title: "할부로 결제하면 포인트가 안 쌓일 수 있어요",
        description:
          "무이자 할부로 결제한 금액은 포인트·마일리지 적립 대상에서 제외될 수 있습니다. 일시불과 할부의 적립률 차이를 확인해야 합니다.",
      },
      keyConditions: [
        c("적립", "bg-blue-50 text-blue-700", "할부 적립 제외", "무이자 할부 금액은 포인트 적립이 되지 않을 수 있습니다."),
        c("혜택", "bg-indigo-50 text-indigo-700", "일시불 대비", "일시불 결제 시에만 기본 적립률이 적용되는 경우가 많습니다."),
      ],
      reviewConditions: [
        { title: "부분 할부", description: "일부만 할부해도 해당 금액 전체가 적립 제외되는지 확인이 필요합니다." },
      ],
      checklist: [
        { category: "포인트", items: ["무이자 할부 금액도 적립 제외인가요?", "유이자 할부는 적립되나요?"] },
        { category: "대안", items: ["적립을 받으려면 몇 개월 할부까지 가능한가요?", "할부 대신 일시불 후 분할상환 방식이 있나요?"] },
      ],
    },
  },
  "insurance-disclosure-duty": {
    analysisTypeLabel: "보험 고지 의무",
    report: {
      summary: {
        title: "가입 전에 말하지 않으면 보험금을 못 받을 수 있어요",
        description:
          "계약 전 알릴 의무는 과거 병력·치료 이력 등을 보험사에 사실대로 알려야 한다는 뜻입니다. 위반 시 보험금 지급이 거절되거나 보장이 제한될 수 있습니다.",
      },
      keyConditions: [
        c("고지", "bg-blue-50 text-blue-700", "알릴 의무 범위", "질문서에 적은 질병·검사·투약 이력을 빠짐없이 알려야 합니다."),
        c("보장", "bg-indigo-50 text-indigo-700", "지급 제한", "고의·중대한 과실로 누락 시 보험금 지급이 제한될 수 있습니다."),
      ],
      reviewConditions: [
        { title: "추가 고지", description: "계약 후 새로운 진단·수술이 생기면 알릴 의무가 다시 발생할 수 있습니다." },
      ],
      checklist: [
        { category: "고지 의무", items: ["어떤 병력·치료 이력을 알려야 하나요?", "작은 검사·약 복용도 알려야 하나요?"] },
        { category: "불이익", items: ["고지 누락 시 계약이 해지되나요?", "일부 보장만 제외될 수도 있나요?"] },
      ],
    },
  },
  "insurance-coverage-exclusion": {
    analysisTypeLabel: "보험 보장 제외",
    report: {
      summary: {
        title: "약관에 빠진 병·사고는 보험금이 안 나와요",
        description:
          "보장 제외 조항에 해당하는 질병이나 사고는 보험금 지급 대상이 아닙니다. 가입 전 보장 범위와 제외 사유를 꼼꼼히 확인해야 합니다.",
      },
      keyConditions: [
        c("보장", "bg-blue-50 text-blue-700", "보장 제외 항목", "특정 암·질환·사고 유형은 보장에서 제외될 수 있습니다."),
        c("기간", "bg-indigo-50 text-indigo-700", "면책·감액 기간", "가입 직후 일정 기간은 보장이 제한되는 경우가 있습니다."),
      ],
      reviewConditions: [
        { title: "유사 질환", description: "제외 질환과 증상이 비슷한 경우 지급 거절 분쟁이 생길 수 있습니다." },
      ],
      checklist: [
        { category: "보장 범위", items: ["이 상품에서 보장하지 않는 질병·사고는 무엇인가요?", "면책 기간은 얼마나 되나요?"] },
        { category: "분쟁", items: ["제외 조항 해석이 애매할 때 기준은 무엇인가요?", "추가 특약으로 보장을 넓힐 수 있나요?"] },
      ],
    },
  },
  "insurance-renewal-premium": {
    analysisTypeLabel: "보험료 갱신 인상",
    report: {
      summary: {
        title: "갱신할 때마다 보험료가 오를 수 있어요",
        description:
          "갱신형 보험은 일정 주기마다 계약이 갱신되며, 이때 나이·위험률·손해율 등에 따라 보험료가 인상될 수 있습니다. 장기 부담을 미리 계산해 보는 것이 좋습니다.",
      },
      keyConditions: [
        c("갱신", "bg-blue-50 text-blue-700", "갱신 주기", "1년·3년·5년 등 갱신 단위마다 보험료가 재산정됩니다."),
        c("인상", "bg-indigo-50 text-indigo-700", "인상 요인", "나이 증가·상품 손해율·의료비 상승 등이 반영될 수 있습니다."),
      ],
      reviewConditions: [
        { title: "갱신 거절·해지", description: "보험료 인상이 크면 갱신을 거절할 수 있으나, 그때 보장이 끊깁니다." },
      ],
      checklist: [
        { category: "갱신", items: ["갱신 시 보험료 인상 상한이 있나요?", "몇 회까지 인상 이력을 확인할 수 있나요?"] },
        { category: "대안", items: ["비갱신형과 보험료 차이는 얼마나 나나요?", "갱신을 거절하면 어떤 불이익이 있나요?"] },
      ],
    },
  },
};

export function getFallbackReportByExampleId(
  exampleId: string,
): ExampleFallbackEntry | undefined {
  return EXAMPLE_FALLBACK_REPORTS[exampleId];
}

export function buildFallbackAnalysisReport(
  exampleId: string,
  meta: NonNullable<AnalysisReport["meta"]>,
): AnalysisReport {
  const entry = EXAMPLE_FALLBACK_REPORTS[exampleId];
  if (!entry) {
    throw new Error(`Unknown exampleId: ${exampleId}`);
  }
  return {
    ...entry.report,
    meta: {
      ...meta,
      analysisTypeLabel: entry.analysisTypeLabel,
    },
  };
}
