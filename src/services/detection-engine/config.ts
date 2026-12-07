import type { EngineConfig, IndicatorId } from '../../types';

/**
 * DEFAULT DETECTION CONFIGURATION
 * --------------------------------
 * Each indicator adds up to `weight` points to the risk score.
 *  - Strong evidence (2+ matches, or a single high-confidence match) -> full weight.
 *  - Weak evidence (1 ordinary match) -> weight x singleEvidenceFactor.
 * If `combination.minIndicators` or more different indicators fire together, a
 * transparent combination bonus is added (many independent warning signs together
 * are much more convincing than one). The total is capped at 100.
 *
 * Categories:  LOW RISK 0-29 | SUSPICIOUS 30-59 | POTENTIAL PHISHING 60-100
 * All values can be changed in Settings (saved locally) or here in code.
 */
const ind = (id: IndicatorId, name: string, weight: number) => ({ id, name, weight, enabled: true });

export const DEFAULT_ENGINE_CONFIG: EngineConfig = {
  indicators: {
    unknown_sender: ind('unknown_sender', 'Unknown or suspicious sender', 10),
    suspicious_url: ind('suspicious_url', 'Suspicious URL pattern', 20),
    url_shortener: ind('url_shortener', 'URL shortener', 12),
    threat_language: ind('threat_language', 'Threatening / fear-based language', 15),
    credential_request: ind('credential_request', 'Request for OTP / password / PIN', 28),
    personal_details: ind('personal_details', 'Request for banking or personal details', 18),
    spelling_irregularities: ind('spelling_irregularities', 'Spelling & formatting irregularities', 8),
    unrealistic_offer: ind('unrealistic_offer', 'Unrealistic offer or prize claim', 16),
    suspicious_attachment: ind('suspicious_attachment', 'Suspicious attachment or app file', 20),
    misleading_domain: ind('misleading_domain', 'Misleading / look-alike domain', 22),
    payment_request: ind('payment_request', 'Unusual request for payment', 18),
    time_pressure: ind('time_pressure', 'Pressure to act immediately', 12),
  },
  thresholds: { suspicious: 30, phishing: 60 },
  singleEvidenceFactor: 0.6,
  combination: { minIndicators: 4, bonus: 10 },
};

export const INDICATOR_ORDER: IndicatorId[] = Object.keys(DEFAULT_ENGINE_CONFIG.indicators) as IndicatorId[];

export function cloneConfig(c: EngineConfig): EngineConfig {
  return JSON.parse(JSON.stringify(c)) as EngineConfig;
}

/** Merge a (possibly partial / outdated) saved config with defaults so new indicators are never lost. */
export function normaliseConfig(saved: Partial<EngineConfig> | null | undefined): EngineConfig {
  const base = cloneConfig(DEFAULT_ENGINE_CONFIG);
  if (!saved) return base;
  for (const id of INDICATOR_ORDER) {
    const s = saved.indicators?.[id];
    if (s) {
      base.indicators[id].weight = clamp(Number(s.weight) || 0, 0, 100);
      base.indicators[id].enabled = s.enabled !== false;
    }
  }
  if (saved.thresholds) {
    const sus = clamp(Number(saved.thresholds.suspicious) || 30, 1, 98);
    const ph = clamp(Number(saved.thresholds.phishing) || 60, sus + 1, 99);
    base.thresholds = { suspicious: sus, phishing: ph };
  }
  if (saved.combination) {
    base.combination = {
      minIndicators: clamp(Math.round(Number(saved.combination.minIndicators) || 4), 2, 12),
      bonus: clamp(Number(saved.combination.bonus) || 0, 0, 30),
    };
  }
  if (typeof saved.singleEvidenceFactor === 'number') base.singleEvidenceFactor = clamp(saved.singleEvidenceFactor, 0.1, 1);
  return base;
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
