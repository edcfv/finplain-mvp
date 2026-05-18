import type { FinanceCategory } from "@/lib/categories";
import { getCategoryLabel } from "@/lib/categories";
import type { AnalysisReport } from "@/lib/analysis-types";
import {
  getDefaultExample,
  getExampleById,
  resolveExampleIdFromText,
} from "@/lib/example-catalog";
import { buildFallbackAnalysisReport } from "@/lib/fallback-reports";

export function resolveFallbackReport(params: {
  category: FinanceCategory;
  text: string;
  exampleId?: string | null;
}): AnalysisReport {
  const { category, text, exampleId } = params;
  const resolvedId = resolveExampleIdFromText(text, category, exampleId);
  const example = getExampleById(resolvedId) ?? getDefaultExample(category);
  const excerpt =
    text.length > 80 ? `${text.slice(0, 80).trim()}…` : text.trim();

  return buildFallbackAnalysisReport(resolvedId, {
    categoryLabel: getCategoryLabel(category),
    analysisTypeLabel: example.analysisTypeLabel,
    sourceText: excerpt,
    exampleId: resolvedId,
  });
}
