import type { FinanceCategory } from "@/lib/example-catalog";
import { getCategoryLabel } from "@/lib/categories";
import type { AnalysisReport } from "@/lib/analysis-types";
import {
  getExampleById,
  resolveExampleIdFromText,
} from "@/lib/example-catalog";
import { normalizeAnalysis } from "@/lib/normalize-analysis";
import type { AnalyzeApiResponse } from "@/lib/analysis-types";

export function attachReportMeta(
  report: Omit<AnalysisReport, "meta">,
  params: {
    category: FinanceCategory;
    text: string;
    exampleId?: string | null;
    analysisTypeLabel?: string;
  },
): AnalysisReport {
  const resolvedId = resolveExampleIdFromText(
    params.text,
    params.category,
    params.exampleId,
  );
  const example = getExampleById(resolvedId);
  const excerpt =
    params.text.length > 80
      ? `${params.text.slice(0, 80).trim()}…`
      : params.text.trim();

  return {
    ...report,
    meta: {
      categoryLabel: getCategoryLabel(params.category),
      analysisTypeLabel:
        params.analysisTypeLabel ??
        example?.analysisTypeLabel ??
        "금융 문서 분석",
      sourceText: excerpt,
      exampleId: resolvedId,
    },
  };
}

export function buildAnalysisFromApi(
  parsed: AnalyzeApiResponse,
  params: {
    category: FinanceCategory;
    text: string;
    exampleId?: string | null;
  },
): AnalysisReport {
  const normalized = normalizeAnalysis(parsed);
  return attachReportMeta(normalized, params);
}
