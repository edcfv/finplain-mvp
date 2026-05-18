/** OpenAI API raw JSON shape */
export interface AnalyzeApiResponse {
  summary: string | { title: string; description: string };
  conditions: AnalyzeCondition[];
  warnings: AnalyzeWarning[];
  questions: AnalyzeQuestion[] | string[];
}

export interface AnalyzeCondition {
  tag: string;
  title: string;
  description: string;
}

export interface AnalyzeWarning {
  title: string;
  description: string;
}

export interface AnalyzeQuestion {
  category: string;
  items: string[];
}

export interface AnalysisReportMeta {
  categoryLabel: string;
  analysisTypeLabel: string;
  sourceText: string;
  exampleId?: string;
}

/** UI report model (ReportScreen) */
export interface AnalysisReport {
  summary: {
    title: string;
    description: string;
  };
  keyConditions: {
    tag: string;
    tagColor: string;
    title: string;
    description: string;
  }[];
  reviewConditions: {
    title: string;
    description: string;
  }[];
  checklist: {
    category: string;
    items: string[];
  }[];
  meta?: AnalysisReportMeta;
}
