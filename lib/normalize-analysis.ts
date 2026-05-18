import type {
  AnalysisReport,
  AnalyzeApiResponse,
  AnalyzeCondition,
  AnalyzeQuestion,
  AnalyzeWarning,
} from "@/lib/analysis-types";

const TAG_COLORS = [
  "bg-blue-50 text-blue-700",
  "bg-indigo-50 text-indigo-700",
  "bg-violet-50 text-violet-700",
  "bg-sky-50 text-sky-700",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseSummary(summary: AnalyzeApiResponse["summary"]): AnalysisReport["summary"] {
  if (typeof summary === "string") {
    const lines = summary.split("\n").filter(Boolean);
    return {
      title: lines[0] ?? summary,
      description: lines.slice(1).join(" ") || summary,
    };
  }
  return {
    title: summary.title.trim(),
    description: summary.description.trim(),
  };
}

function parseConditions(raw: unknown): AnalyzeCondition[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isRecord)
    .map((item) => ({
      tag: String(item.tag ?? "조건").trim(),
      title: String(item.title ?? "").trim(),
      description: String(item.description ?? "").trim(),
    }))
    .filter((item) => item.title && item.description);
}

function parseWarnings(raw: unknown): AnalyzeWarning[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isRecord)
    .map((item) => ({
      title: String(item.title ?? "").trim(),
      description: String(item.description ?? "").trim(),
    }))
    .filter((item) => item.title && item.description);
}

function parseQuestions(raw: unknown): AnalyzeQuestion[] {
  if (!Array.isArray(raw)) return [];

  if (raw.every((item) => typeof item === "string")) {
    return [{ category: "확인 질문", items: raw.map(String) }];
  }

  return raw
    .filter(isRecord)
    .map((item) => ({
      category: String(item.category ?? "확인 질문").trim(),
      items: Array.isArray(item.items)
        ? item.items.map(String).filter(Boolean)
        : [],
    }))
    .filter((section) => section.items.length > 0);
}

export function normalizeAnalysis(data: AnalyzeApiResponse): AnalysisReport {
  const keyConditions = parseConditions(data.conditions).map((item, index) => ({
    ...item,
    tagColor: TAG_COLORS[index % TAG_COLORS.length],
  }));

  return {
    summary: parseSummary(data.summary),
    keyConditions,
    reviewConditions: parseWarnings(data.warnings),
    checklist: parseQuestions(data.questions),
  };
}

export function validateAnalyzeResponse(data: unknown): data is AnalyzeApiResponse {
  if (!isRecord(data)) return false;
  if (data.summary === undefined) return false;
  if (!Array.isArray(data.conditions)) return false;
  if (!Array.isArray(data.warnings)) return false;
  if (!Array.isArray(data.questions)) return false;
  return true;
}
