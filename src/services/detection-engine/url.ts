/**
 * URL helpers. URLs are ONLY parsed as text — CLICKWISE never opens, fetches or
 * renders a user-supplied URL.
 */

// Matches http(s) URLs, www. addresses and bare domains like "abc-pay.xyz/path".
const URL_REGEX =
  /\b((?:https?:\/\/|www\.)[^\s<>"'()]+|(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,24}|xn--[a-z0-9-]+)(?::\d{2,5})?(?:\/[^\s<>"'()]*)?)/gi;

const NOT_DOMAINS = /^(e\.g|i\.e|etc|mr|mrs|dr|no|rs|vs)\./i;
const FILE_EXT_ONLY = /\.(pdf|exe|apk|zip|rar|doc|docx|xls|xlsx|jpg|jpeg|png|gif|mp4|scr|bat|js|vbs|msi|txt|html?)$/i;

export function extractUrls(text: string): string[] {
  const found = new Set<string>();
  for (const m of text.matchAll(URL_REGEX)) {
    let u = m[0].replace(/[.,;:!?)\]]+$/, '');
    if (NOT_DOMAINS.test(u)) continue;
    if (/@/.test(text.slice(Math.max(0, (m.index ?? 0) - 1), m.index ?? 0))) continue; // part of an email/UPI id
    // A bare "file.pdf" is an attachment name, not a link.
    if (!/^(https?:\/\/|www\.)/i.test(u) && !u.includes('/') && FILE_EXT_ONLY.test(u)) continue;
    if (/^\d+(\.\d+)*$/.test(u)) continue; // plain numbers like 1.5
    if (u.length < 4) continue;
    found.add(u);
  }
  return [...found];
}

export interface ParsedUrl {
  raw: string;
  protocol: 'http' | 'https' | 'none';
  host: string;
  path: string;
  /** The registrable part, e.g. "kyc-update.example" for "unitybank.kyc-update.example". */
  baseDomain: string;
  subdomains: string[];
  tld: string;
  isIp: boolean;
  hasAtSymbol: boolean;
  port?: string;
}

// Common two-part public suffixes (enough for an educational tool).
const TWO_PART_SUFFIXES = new Set(['co.in', 'gov.in', 'nic.in', 'ac.in', 'edu.in', 'org.in', 'net.in', 'co.uk', 'org.uk', 'ac.uk', 'com.au', 'co.jp', 'com.br']);

export function parseUrl(raw: string): ParsedUrl {
  let s = raw.trim();
  let protocol: ParsedUrl['protocol'] = 'none';
  if (/^https:\/\//i.test(s)) protocol = 'https';
  else if (/^http:\/\//i.test(s)) protocol = 'http';
  s = s.replace(/^https?:\/\//i, '');
  const hasAtSymbol = /^[^/]*@/.test(s);
  if (hasAtSymbol) s = s.slice(s.indexOf('@') + 1);
  const slash = s.search(/[/?#]/);
  let hostPort = slash === -1 ? s : s.slice(0, slash);
  const path = slash === -1 ? '' : s.slice(slash);
  let port: string | undefined;
  const portMatch = hostPort.match(/:(\d+)$/);
  if (portMatch) {
    port = portMatch[1];
    hostPort = hostPort.slice(0, -portMatch[0].length);
  }
  const host = hostPort.toLowerCase().replace(/^www\./, '');
  const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
  const labels = host.split('.').filter(Boolean);
  let baseLen = 2;
  if (labels.length >= 3 && TWO_PART_SUFFIXES.has(labels.slice(-2).join('.'))) baseLen = 3;
  const baseDomain = isIp ? host : labels.slice(-baseLen).join('.');
  const subdomains = isIp ? [] : labels.slice(0, Math.max(0, labels.length - baseLen));
  const tld = isIp ? '' : labels.slice(-(baseLen - 1)).join('.');
  return { raw, protocol, host, path, baseDomain, subdomains, tld, isIp, hasAtSymbol, port };
}
