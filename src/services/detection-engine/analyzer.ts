/**
 * CLICKWISE THREAT ANALYZER — transparent weighted scoring.
 *
 *   indicatorPoints = weight            (strong evidence)
 *                   = weight × factor   (single/weak evidence, default factor 0.6)
 *   bonus           = combination.bonus if ≥ combination.minIndicators indicators fired
 *   riskScore       = min(100, round(Σ indicatorPoints + bonus))
 *
 * The analyser only reads text. It never opens, fetches or renders URLs.
 */
import type { AnalysisResult, EngineConfig, IndicatorResult, InputType, RiskCategory } from '../../types';
import { DEFAULT_ENGINE_CONFIG, INDICATOR_ORDER } from './config';
import { DETECTORS } from './indicators';
import { extractUrls, parseUrl } from './url';

export interface AnalyseOptions {
  inputType: InputType;
  sender?: string;
  config?: EngineConfig;
}

export const MIN_ANALYSABLE_LENGTH = 8;

export function categorise(score: number, config: EngineConfig = DEFAULT_ENGINE_CONFIG): RiskCategory {
  if (score >= config.thresholds.phishing) return 'phishing';
  if (score >= config.thresholds.suspicious) return 'suspicious';
  return 'low';
}

export function analyseMessage(rawText: string, opts: AnalyseOptions): AnalysisResult {
  const config = opts.config ?? DEFAULT_ENGINE_CONFIG;
  const text = (rawText ?? '').slice(0, 5000); // hard limit — treat input as untrusted
  const trimmed = text.trim();
  const base: AnalysisResult = {
    score: 0, category: 'inconclusive', indicators: [], urls: [], reassurances: [], inputType: opts.inputType, analysedAt: Date.now(), rawTotal: 0, combinationBonus: 0,
  };
  if (trimmed.length < MIN_ANALYSABLE_LENGTH) return base;

  // In URL mode, treat the whole input as one address even without "http".
  let urlStrings = extractUrls(text);
  if (opts.inputType === 'url' && urlStrings.length === 0 && !/\s/.test(trimmed)) urlStrings = [trimmed];
  const urls = urlStrings.map(parseUrl);
  let textWithoutUrls = text;
  for (const u of urlStrings) textWithoutUrls = textWithoutUrls.split(u).join(' ');

  const input = { text, textWithoutUrls, sender: opts.sender ?? '', urls };
  const indicators: IndicatorResult[] = [];
  const reassurances: string[] = [];
  let rawTotal = 0;

  for (const id of INDICATOR_ORDER) {
    const cfg = config.indicators[id];
    const out = DETECTORS[id](input);
    if (out?.reassurances) reassurances.push(...out.reassurances);
    if (!cfg.enabled || !out || out.evidence.length === 0) continue;
    const points = out.strong ? cfg.weight : cfg.weight * config.singleEvidenceFactor;
    rawTotal += points;
    indicators.push({ id, name: cfg.name, weight: cfg.weight, points: Math.round(points * 10) / 10, strength: out.strong ? 'strong' : 'partial', evidence: out.evidence });
  }

  indicators.sort((a, b) => b.points - a.points);
  const combinationBonus = config.combination.bonus > 0 && indicators.length >= config.combination.minIndicators ? config.combination.bonus : 0;
  rawTotal += combinationBonus;
  const score = Math.min(100, Math.round(rawTotal));
  if (urls.length === 0 && opts.inputType !== 'url') reassurances.push('No web links were found in the message.');
  return { ...base, score, category: categorise(score, config), indicators, urls: urlStrings, reassurances: [...new Set(reassurances)], rawTotal: Math.round(rawTotal * 10) / 10, combinationBonus };
}
