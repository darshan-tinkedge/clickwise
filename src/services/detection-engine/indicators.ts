/**
 * RULE-BASED INDICATOR DETECTORS
 * Each detector looks at the message and returns the evidence it found.
 * `strong` = enough evidence to award the indicator's full weight.
 * This is a transparent keyword/pattern engine — NOT a machine-learning model.
 */
import type { Evidence, IndicatorId } from '../../types';
import { parseUrl, type ParsedUrl } from './url';
import {
  ATTACHMENT_PATTERNS, BRAND_KEYWORDS, CREDENTIAL_PATTERNS, GENERIC_GREETINGS, MISSPELLINGS, NEGATION_CONTEXT, OFFER_PATTERNS,
  PAYMENT_PATTERNS, PERSONAL_DETAIL_PATTERNS, PHISHY_DOMAIN_WORDS, RISKY_TLDS, THREAT_PATTERNS, TIME_PRESSURE_PATTERNS, URL_SHORTENERS,
} from './patterns';

export interface DetectorInput {
  text: string; // full message text
  textWithoutUrls: string;
  sender: string;
  urls: ParsedUrl[];
}

export interface DetectorOutput {
  evidence: Evidence[];
  strong: boolean;
  reassurances?: string[];
}

export type Detector = (input: DetectorInput) => DetectorOutput | null;

// --------------------------------- helpers ----------------------------------

function snippet(text: string, index: number, length: number): string {
  const start = Math.max(0, index - 12);
  const end = Math.min(text.length, index + length + 12);
  return (start > 0 ? '…' : '') + text.slice(start, end).replace(/\s+/g, ' ').trim() + (end < text.length ? '…' : '');
}

/** Run a list of regexes; return one evidence item per pattern that matched. */
function matchPatterns(text: string, patterns: RegExp[], max = 4): Evidence[] {
  const out: Evidence[] = [];
  const seen = new Set<string>();
  for (const re of patterns) {
    const m = re.exec(text);
    if (m && !seen.has(m[0].toLowerCase())) {
      seen.add(m[0].toLowerCase());
      out.push({ text: m[0].trim(), note: snippet(text, m.index, m[0].length) });
      if (out.length >= max) break;
    }
  }
  return out;
}

const result = (evidence: Evidence[], strongWhen = 2, forceStrong = false, reassurances?: string[]): DetectorOutput | null =>
  evidence.length || reassurances?.length
    ? { evidence, strong: forceStrong || evidence.length >= strongWhen, reassurances }
    : null;

const FREE_EMAIL = /@(gmail|yahoo|outlook|hotmail|rediffmail|proton|protonmail|aol|ymail|live|icloud|mail|freemail)\.[a-z.]+$/i;
const ORG_WORDS = /\b(bank|team|support|official|department|council|board|ministry|government|govt|customer care|helpdesk|police|court|income tax|scholarship|university|school|company|ltd|limited|pvt)\b/i;
const NEW_NUMBER = /\b(my new number|this is my new number|my phone (broke|is broken|got stolen)|lost my phone|changed my number)\b/i;

// ------------------------------- detectors ----------------------------------

const unknownSender: Detector = ({ text, sender }) => {
  const ev: Evidence[] = [];
  let strong = false;
  const s = sender.trim();
  // Try to read a "From:" line from a pasted email when no sender was typed.
  const fromLine = s || (text.match(/^\s*from:\s*(.+)$/im)?.[1] ?? '');
  if (fromLine) {
    const digits = fromLine.replace(/[^\d]/g, '');
    if (/^\+?[\d\s()-]{8,}$/.test(fromLine) && digits.length >= 10) {
      const intl = /^\+(?!91)/.test(fromLine.trim());
      ev.push({ text: fromLine, note: intl ? 'Unknown international phone number' : 'Message comes from a personal phone number, not a registered business sender ID' });
      if (intl) strong = true;
    }
    if (FREE_EMAIL.test(fromLine.replace(/[<>\s]/g, '')) && ORG_WORDS.test(text + ' ' + fromLine)) {
      ev.push({ text: fromLine, note: 'Claims to be an organisation but uses a free email service' });
      strong = true;
    }
    const emailDomain = fromLine.match(/@([a-z0-9.-]+)/i)?.[1];
    if (emailDomain && /[a-z][01][a-z]/i.test(emailDomain)) {
      ev.push({ text: emailDomain, note: 'Sender domain mixes numbers into words (look-alike trick)' });
      strong = true;
    }
  }
  const greet = text.match(GENERIC_GREETINGS);
  if (greet) ev.push({ text: greet[0], note: 'Generic greeting — the sender does not seem to know your name' });
  const nn = text.match(NEW_NUMBER);
  if (nn) {
    ev.push({ text: nn[0], note: 'Claims to be someone you know using a new/unknown number' });
    strong = true;
  }
  if (/\bundisclosed[- ]recipients\b/i.test(text)) ev.push({ text: 'undisclosed-recipients', note: 'Mass-mailed to hidden recipients' });
  return result(ev, 2, strong);
};

const suspiciousUrl: Detector = ({ urls }) => {
  const ev: Evidence[] = [];
  let strong = false;
  for (const u of urls) {
    if (URL_SHORTENERS.includes(u.host) || URL_SHORTENERS.includes(u.baseDomain)) continue; // handled by url_shortener
    const notes: string[] = [];
    if (u.isIp) { notes.push('uses a raw IP address instead of a name'); strong = true; }
    if (u.hasAtSymbol) { notes.push('contains "@", which hides the real destination'); strong = true; }
    if (u.host.includes('xn--')) { notes.push('uses punycode (can disguise look-alike letters)'); strong = true; }
    if (u.protocol === 'http') notes.push('uses http:// (no padlock / not encrypted)');
    if (!u.isIp && RISKY_TLDS.includes(u.tld)) notes.push(`ends in ".${u.tld}", a domain ending often abused by scammers`);
    const words = PHISHY_DOMAIN_WORDS.filter((w) => u.host.includes(w));
    if (words.length) notes.push(`domain contains "${words.slice(0, 3).join('", "')}" — words often used in fake sites`);
    const hyphens = (u.baseDomain.match(/-/g) || []).length;
    if (hyphens >= 2) notes.push(`domain has ${hyphens} hyphens`);
    if (u.subdomains.length >= 3) notes.push('very many sub-domains');
    if (u.raw.length > 80) notes.push('unusually long address');
    if (u.port && !['80', '443'].includes(u.port)) notes.push(`uses an unusual port (:${u.port})`);
    if (notes.length) {
      ev.push({ text: u.raw, note: notes.join('; ') });
      if (notes.length >= 2) strong = true;
    }
  }
  return result(ev, 2, strong);
};

const urlShortener: Detector = ({ urls }) => {
  const ev = urls
    .filter((u) => URL_SHORTENERS.includes(u.host) || URL_SHORTENERS.includes(u.baseDomain) || /^(sh[o0]rt|tiny|lnk|bit)\./.test(u.host))
    .map((u) => ({ text: u.raw, note: 'Shortened link — the real destination is hidden' }));
  return result(ev, 1); // one shortener is already clear evidence
};

const DE_SUB: [RegExp, string][] = [[/0/g, 'o'], [/1/g, 'l'], [/3/g, 'e'], [/5/g, 's'], [/rn/g, 'm'], [/vv/g, 'w'], [/4/g, 'a']];
const deSub = (s: string) => DE_SUB.reduce((acc, [re, r]) => acc.replace(re, r), s);
const GENERIC_BRANDS = new Set(['bank', 'courier', 'delivery', 'electricity', 'customs', 'scholarship']);

const misleadingDomain: Detector = ({ urls, textWithoutUrls }) => {
  const ev: Evidence[] = [];
  let strong = false;
  const lowerText = textWithoutUrls.toLowerCase();
  for (const u of urls) {
    if (u.isIp) continue;
    const baseLabel = u.baseDomain.split('.')[0];
    const subText = u.subdomains.join('.');
    // 1. Brand placed in the sub-domain while the real (registrable) domain is something else.
    const subBrand = BRAND_KEYWORDS.find((b) => !GENERIC_BRANDS.has(b) && subText.includes(b) && !baseLabel.includes(b));
    if (subBrand) {
      ev.push({ text: u.host, note: `"${subBrand}" appears only in the sub-domain. The real website owner is "${u.baseDomain}".` });
      strong = true;
    }
    // 2. Brand combined with extra words / hyphens in the main domain.
    const baseBrand = BRAND_KEYWORDS.find((b) => baseLabel.includes(b));
    if (baseBrand && baseLabel !== baseBrand && (baseLabel.includes('-') || PHISHY_DOMAIN_WORDS.some((w) => baseLabel.includes(w)))) {
      ev.push({ text: u.baseDomain, note: `Brand-like word "${baseBrand}" mixed with extra words — official sites rarely look like this` });
      if (!GENERIC_BRANDS.has(baseBrand)) strong = true;
    }
    // 3. Look-alike characters (0 for o, 1 for l, rn for m ...).
    const normal = deSub(baseLabel);
    if (normal !== baseLabel) {
      const imitated = BRAND_KEYWORDS.find((b) => normal.includes(b) && !baseLabel.includes(b));
      const textWord = lowerText.match(/[a-z]{5,}/g)?.find((w) => normal.includes(w) && !baseLabel.includes(w));
      if (imitated || textWord) {
        ev.push({ text: u.baseDomain, note: `Looks like "${imitated ?? textWord}" but uses swapped characters` });
        strong = true;
      } else if (/[a-z][0135][a-z]/.test(baseLabel)) {
        ev.push({ text: u.baseDomain, note: 'Mixes numbers into a word (possible look-alike)' });
      }
    }
  }
  // 4. Domain built from several "security" words to look official (e.g. secure-account-update).
  for (const u of urls) {
    const label = u.baseDomain.split('.')[0];
    const words = PHISHY_DOMAIN_WORDS.filter((w) => label.includes(w));
    if (words.length >= 2 && label.includes('-') && !ev.some((e) => e.text === u.baseDomain)) {
      ev.push({ text: u.baseDomain, note: `Domain is assembled from official-sounding words ("${words.slice(0, 3).join('", "')}") to look trustworthy` });
    }
  }
  // 5. Message names a known organisation, but the link goes somewhere else.
  if (urls.length) {
    const mentioned = BRAND_KEYWORDS.filter((b) => !GENERIC_BRANDS.has(b) && b.length >= 3 && new RegExp(`\\b${b}\\b`, 'i').test(lowerText));
    for (const b of mentioned.slice(0, 2)) {
      if (!urls.some((u) => u.baseDomain.split('.')[0] === b)) {
        if (!ev.some((e) => e.note?.includes(`"${b}"`))) {
          ev.push({ text: b.toUpperCase(), note: `Message mentions "${b}" but the link does not go to a "${b}" domain` });
        }
      }
    }
  }
  return result(ev, 2, strong);
};

const threatLanguage: Detector = ({ textWithoutUrls }) => result(matchPatterns(textWithoutUrls, THREAT_PATTERNS));
const timePressure: Detector = ({ textWithoutUrls }) => result(matchPatterns(textWithoutUrls, TIME_PRESSURE_PATTERNS));
const unrealisticOffer: Detector = ({ textWithoutUrls }) => result(matchPatterns(textWithoutUrls, OFFER_PATTERNS));
const personalDetails: Detector = ({ textWithoutUrls }) => {
  const ev = matchPatterns(textWithoutUrls, PERSONAL_DETAIL_PATTERNS).filter((e) => {
    // ignore "account number ending 4821" style informational mentions
    return !/ending|last \d|xx/i.test(e.note ?? '');
  });
  return result(ev);
};
const paymentRequest: Detector = ({ textWithoutUrls }) => result(matchPatterns(textWithoutUrls, PAYMENT_PATTERNS));

const REQUEST_VERB = /\b(share|send|enter|provide|tell|give|reply|confirm|update|submit|type|fill|forward|verify|read out|need|required?)\b[^.!?\n]{0,60}$/i;
const OTP_DELIVERY = /\b\d{4,8}\b[^.\n]{0,12}\b(is|as) (your|the) (otp|one[- ]time password|verification code)|\byour (otp|verification code) (is|:)\s*\d{4,8}/i;

const credentialRequest: Detector = ({ textWithoutUrls }) => {
  const ev: Evidence[] = [];
  const reassurances: string[] = [];
  let strong = false;
  const isDelivery = OTP_DELIVERY.test(textWithoutUrls);
  for (const re of CREDENTIAL_PATTERNS) {
    const g = new RegExp(re.source, 'gi');
    for (const m of textWithoutUrls.matchAll(g)) {
      const before = textWithoutUrls.slice(Math.max(0, (m.index ?? 0) - 60), m.index);
      if (NEGATION_CONTEXT.test(before)) {
        reassurances.push(`Contains safety advice ("…${before.slice(-30).trim()} ${m[0]}") rather than a request.`);
        continue;
      }
      const near = textWithoutUrls.slice(Math.max(0, (m.index ?? 0) - 40), (m.index ?? 0) + m[0].length + 40);
      if (isDelivery && /otp|one[- ]time|verification code/i.test(m[0]) && OTP_DELIVERY.test(near)) {
        reassurances.push('Looks like an OTP delivery message (it gives you a code rather than asking for one). Only use it if YOU requested it.');
        continue;
      }
      const requested = REQUEST_VERB.test(before);
      if (requested) strong = true;
      if (!ev.some((e) => e.text.toLowerCase() === m[0].toLowerCase())) {
        ev.push({ text: m[0], note: requested ? `Asks you to share it: ${snippet(textWithoutUrls, m.index ?? 0, m[0].length)}` : snippet(textWithoutUrls, m.index ?? 0, m[0].length) });
      }
    }
  }
  return result(ev, 2, strong, [...new Set(reassurances)].slice(0, 2));
};

const ACRONYMS = new Set(['OTP', 'UPI', 'KYC', 'PAN', 'ATM', 'SMS', 'PIN', 'CVV', 'URL', 'HTTP', 'HTTPS', 'INR', 'GST', 'ID', 'PDF', 'NEFT', 'IMPS', 'RTGS', 'IFSC', 'CBSE', 'ICSE', 'IRCTC', 'EMI', 'FAQ', 'NOTE', 'IMPORTANT']);

const spelling: Detector = ({ textWithoutUrls }) => {
  const ev: Evidence[] = [];
  const lower = textWithoutUrls.toLowerCase();
  for (const w of MISSPELLINGS) {
    const i = lower.indexOf(w);
    if (i !== -1) ev.push({ text: textWithoutUrls.substr(i, w.length), note: 'Common spelling/grammar mistake in scam messages' });
    if (ev.length >= 3) break;
  }
  const caps = (textWithoutUrls.match(/\b[A-Z]{4,}\b/g) || []).filter((w) => !ACRONYMS.has(w));
  if (caps.length >= 2) ev.push({ text: caps.slice(0, 3).join(', '), note: 'Several words in ALL CAPITALS (shouting)' });
  const bang = textWithoutUrls.match(/[!?]{2,}/);
  if (bang) ev.push({ text: bang[0], note: 'Repeated punctuation to create excitement' });
  return result(ev);
};

const attachments: Detector = ({ text }) => {
  const ev: Evidence[] = [];
  let strong = false;
  for (const p of ATTACHMENT_PATTERNS) {
    const m = text.match(p.re);
    if (m && !ev.some((e) => e.text.includes(m[0]))) {
      ev.push({ text: m[0], note: p.note });
      if (p.strong) strong = true;
    }
  }
  return result(ev, 2, strong);
};

export const DETECTORS: Record<IndicatorId, Detector> = {
  unknown_sender: unknownSender,
  suspicious_url: suspiciousUrl,
  url_shortener: urlShortener,
  threat_language: threatLanguage,
  credential_request: credentialRequest,
  personal_details: personalDetails,
  spelling_irregularities: spelling,
  unrealistic_offer: unrealisticOffer,
  suspicious_attachment: attachments,
  misleading_domain: misleadingDomain,
  payment_request: paymentRequest,
  time_pressure: timePressure,
};

export { parseUrl };
