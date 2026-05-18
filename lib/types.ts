export type { FinanceCategory } from "@/lib/example-catalog";
export type Screen = "home" | "input" | "analyzing" | "report";

export type NavigateFn = (screen: Screen) => void;
