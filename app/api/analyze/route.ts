import OpenAI from "openai";
import { buildAnalysisFromApi } from "@/lib/build-analysis-result";
import {
  CATEGORY_CONFIG,
  DEFAULT_CATEGORY,
  getCategoryLabel,
  isFinanceCategory,
  type FinanceCategory,
} from "@/lib/categories";
import {
  getExampleById,
  resolveExampleIdFromText,
} from "@/lib/example-catalog";
import { resolveFallbackReport } from "@/lib/resolve-fallback";
import { validateAnalyzeResponse } from "@/lib/normalize-analysis";

const SYSTEM_PROMPT = `당신은 한국 금융 문서를 일반인이 이해하기 쉽게 설명하는 전문가입니다.
사용자가 입력한 금융 문장 ONE 건을 분석해 반드시 아래 JSON 형식만 출력하세요.

{
  "summary": {
    "title": "한 줄 핵심 요약 (입력 문장의 핵심만, 25자 내외)",
    "description": "쉬운 말 설명 (2~3문장, 입력에 등장한 키워드를 반드시 반영)"
  },
  "conditions": [
    { "tag": "금리|실적|수수료|보장|고지|갱신|계약|기타", "title": "조건 제목", "description": "쉬운 설명" }
  ],
  "warnings": [
    { "title": "주의할 점", "description": "불이익·리스크" }
  ],
  "questions": [
    { "category": "질문 주제", "items": ["상담 시 질문1", "질문2"] }
  ]
}

필수 규칙:
1. 반드시 입력 문장(text)의 핵심 주제에 맞춰 분석할 것. category는 참고만 하고 최종 내용은 text에 맞출 것.
2. 서로 다른 입력에는 서로 다른 summary·conditions·warnings·questions를 작성할 것.
3. "전월 실적" → 카드 실적·할인 조건 중심 / "해외 결제" → 해외 수수료 중심 / "무이자 할부" → 포인트 적립 제외 중심
4. "우대금리" → 우대 조건·금리 상승 / "중도상환수수료" → 조기상환 수수료 / "임대차·보증금" → 재심사
5. "알릴 의무" → 고지·보험금 제한 / "보장 제외" → 보장 안 되는 경우 / "갱신형" → 보험료 인상
6. 모든 입력에 동일한 우대금리·금리 템플릿을 쓰지 말 것. 입력에 없는 내용은 억지로 넣지 말 것.
7. 금융상품 추천·가입 권유·투자 조언 금지. 쉬운 한국어 사용.
8. 확실하지 않은 숫자는 추측하지 말고 "문서에서 확인 필요"라고 쓸 것.
9. conditions 2~4개, warnings 1~3개, questions 2~3개 주제·각 2~3개 질문.`;

function resolveCategory(body: unknown): FinanceCategory {
  const raw =
    typeof body === "object" && body !== null && "category" in body
      ? (body as { category?: unknown }).category
      : undefined;
  return isFinanceCategory(raw) ? raw : DEFAULT_CATEGORY;
}

function resolveExampleId(body: unknown): string | null {
  if (typeof body !== "object" || body === null) return null;
  const raw = (body as { exampleId?: unknown }).exampleId;
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  if (typeof raw === "number" && Number.isInteger(raw)) return String(raw);
  return null;
}

function shouldUseCategoryFallback(error: unknown): boolean {
  if (error instanceof OpenAI.APIError) {
    return (
      error.status === 429 ||
      error.code === "insufficient_quota" ||
      error.type === "insufficient_quota"
    );
  }
  return false;
}

function getOpenAiErrorMessage(error: unknown): string {
  if (error instanceof OpenAI.APIError) {
    if (error.status === 401) {
      return "OpenAI API 키가 유효하지 않습니다. .env.local을 확인해 주세요.";
    }
    if (error.status === 429 || error.code === "insufficient_quota") {
      return "OpenAI 사용 한도를 초과했습니다. 결제/크레딧 설정 후 다시 시도해 주세요.";
    }
    if (typeof error.message === "string" && error.message) {
      return error.message;
    }
  }
  return "분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
}

function buildUserPrompt(params: {
  text: string;
  category: FinanceCategory;
  exampleId: string | null;
}): string {
  const { text, category, exampleId } = params;
  const categoryLabel = getCategoryLabel(category);
  const categoryDescription = CATEGORY_CONFIG[category].description;
  const resolvedId = resolveExampleIdFromText(text, category, exampleId);
  const example = getExampleById(resolvedId);
  const typeHint = example?.analysisTypeLabel ?? "입력 문장 주제";

  return [
    `분석 카테고리(참고): ${categoryLabel}`,
    `카테고리 안내: ${categoryDescription}`,
    `분석 유형 힌트: ${typeHint}`,
    exampleId ? `선택된 예시 ID: ${exampleId}` : "",
    "",
    "아래 문장 한 줄만 분석하세요. 이 문장에 없는 우대금리·실적·고지 등 다른 주제로 답하지 마세요.",
    "---",
    text,
    "---",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function POST(request: Request) {
  let category: FinanceCategory = DEFAULT_CATEGORY;
  let text = "";
  let exampleId: string | null = null;

  try {
    const body = await request.json();
    text = typeof body?.text === "string" ? body.text.trim() : "";
    category = resolveCategory(body);
    exampleId = resolveExampleId(body);

    if (!text) {
      return Response.json(
        { error: "분석할 금융 문장을 입력해 주세요." },
        { status: 400 },
      );
    }

    if (text.length > 4000) {
      return Response.json(
        { error: "입력 문장이 너무 깁니다. 4000자 이하로 입력해 주세요." },
        { status: 400 },
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return Response.json(
        resolveFallbackReport({ category, text, exampleId }),
      );
    }

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      temperature: 0.55,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: buildUserPrompt({ text, category, exampleId }),
        },
      ],
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return Response.json(
        { error: "AI 응답을 받지 못했습니다." },
        { status: 502 },
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      return Response.json(
        { error: "AI 응답 형식이 올바르지 않습니다." },
        { status: 502 },
      );
    }

    if (!validateAnalyzeResponse(parsed)) {
      return Response.json(
        { error: "AI 응답 구조가 올바르지 않습니다." },
        { status: 502 },
      );
    }

    const report = buildAnalysisFromApi(parsed, {
      category,
      text,
      exampleId,
    });
    return Response.json(report);
  } catch (error) {
    console.error("[analyze]", error);

    if (shouldUseCategoryFallback(error)) {
      const fallback = resolveFallbackReport({
        category,
        text,
        exampleId,
      });
      console.warn(
        `[analyze] Using fallback for exampleId=${fallback.meta?.exampleId}`,
      );
      return Response.json(fallback, {
        headers: { "X-FinPlain-Fallback": "quota" },
      });
    }

    return Response.json(
      { error: getOpenAiErrorMessage(error) },
      { status: 500 },
    );
  }
}
