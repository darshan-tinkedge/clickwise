/**
 * EXPLANATION PROVIDER INTERFACE
 * -------------------------------
 * The UI talks only to this interface. Version 1 ships a LOCAL, rule/template-based
 * provider that works fully offline with no API key.
 *
 * To integrate an AI/NLP model in future, implement `ExplanationProvider`
 * (see `aiProvider.example.ts`) and register it in `getExplanationProvider()`.
 * The app must keep working with the local provider when no key is configured.
 */
import type { AnalysisResult, IndicatorResult } from '../../types';
import { CATEGORY_INFO, INDICATOR_EXPLANATIONS } from './library';

export interface ExplainedFinding {
  indicatorId: IndicatorResult['id'];
  title: string;
  technical: string;
  simple: string;
  tip: string;
  evidence: IndicatorResult['evidence'];
  points: number;
  weight: number;
  strength: IndicatorResult['strength'];
}

export interface ExplanationReport {
  providerName: string;
  isAI: boolean;
  headline: string;
  summary: string;
  recommendedAction: string;
  findings: ExplainedFinding[];
}

export interface ExplanationProvider {
  readonly name: string;
  /** Must be false for rule-based providers — we never claim a rule engine is AI. */
  readonly isAI: boolean;
  explain(result: AnalysisResult): Promise<ExplanationReport>;
}

export class LocalExplanationProvider implements ExplanationProvider {
  readonly name = 'CLICKWISE Local Explanation Engine (rule & template based)';
  readonly isAI = false;

  async explain(result: AnalysisResult): Promise<ExplanationReport> {
    return explainSync(result, this.name);
  }
}

export function explainSync(result: AnalysisResult, providerName = 'CLICKWISE Local Explanation Engine (rule & template based)'): ExplanationReport {
  const info = CATEGORY_INFO[result.category];
  const findings: ExplainedFinding[] = result.indicators.map((ind) => {
    const e = INDICATOR_EXPLANATIONS[ind.id];
    return { indicatorId: ind.id, title: ind.name, technical: e.technical, simple: e.simple, tip: e.tip, evidence: ind.evidence, points: ind.points, weight: ind.weight, strength: ind.strength };
  });
  let summary = info.summary;
  if (findings.length) {
    const top = findings.slice(0, 3).map((f) => f.title.toLowerCase());
    summary += ` Main concerns: ${top.join(', ')}.`;
  }
  return { providerName, isAI: false, headline: info.label, summary, recommendedAction: info.action, findings };
}

let provider: ExplanationProvider = new LocalExplanationProvider();

export function getExplanationProvider(): ExplanationProvider {
  return provider;
}

/** Swap in another provider (e.g. an AI provider) at runtime. */
export function setExplanationProvider(p: ExplanationProvider) {
  provider = p;
}
