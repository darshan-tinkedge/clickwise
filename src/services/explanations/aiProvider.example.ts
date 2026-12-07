/**
 * EXAMPLE ONLY — NOT ACTIVE IN VERSION 1.
 *
 * Shows how a future AI/NLP explanation provider could plug into CLICKWISE.
 * It is never imported by the app, so no network calls are ever made.
 *
 * Rules for any future AI provider:
 *  1. Never send personal data. Send only the detected indicators/evidence, or
 *     a redacted message (mask numbers, names, emails, links).
 *  2. Always fall back to LocalExplanationProvider when there is no key,
 *     no internet, or an error.
 *  3. Set `isAI = true` so the UI labels AI-generated text honestly.
 *  4. Keep the rule-based score as the source of truth; AI only explains.
 */
import type { AnalysisResult } from '../../types';
import { explainSync, type ExplanationProvider, type ExplanationReport } from './provider';

export class ExampleAIExplanationProvider implements ExplanationProvider {
  readonly name = 'Example AI explanation provider';
  readonly isAI = true;

  constructor(private readonly endpoint: string, private readonly apiKey: string) {}

  async explain(result: AnalysisResult): Promise<ExplanationReport> {
    const local = explainSync(result);
    if (!this.apiKey || !this.endpoint) return local;
    try {
      // Only anonymous indicator data is sent — never the original message.
      const payload = { category: result.category, score: result.score, findings: local.findings.map((f) => ({ id: f.indicatorId, technical: f.technical })) };
      const res = await fetch(this.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${this.apiKey}` },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return local;
      const data = (await res.json()) as { summary?: string };
      return { ...local, providerName: this.name, isAI: true, summary: typeof data.summary === 'string' ? data.summary : local.summary };
    } catch {
      return local;
    }
  }
}
