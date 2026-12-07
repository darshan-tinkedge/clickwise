// ---------------------------------------------------------------------------
// CLICKWISE shared TypeScript types
// ---------------------------------------------------------------------------

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Channel = 'sms' | 'email' | 'whatsapp' | 'website' | 'upi';

/** A piece of text. If `hotspot` is set, the text is an inspectable element. */
export interface Segment {
  text: string;
  hotspot?: string;
}

/** An inspectable element inside a scenario (sender, link, phrase, attachment...). */
export interface Hotspot {
  id: string;
  label: string;
  /** true = a genuine warning sign; false = a normal / trustworthy detail. */
  suspicious: boolean;
  /** Neutral fact shown while investigating (must NOT reveal the answer). */
  inspect: string;
  /** Shown after the visitor decides. */
  explanation: string;
}

export interface SmsContent {
  kind: 'sms';
  sender: Segment;
  time: string;
  body: Segment[];
}

export interface WhatsAppContent {
  kind: 'whatsapp';
  contactName: Segment;
  number?: string;
  avatarColor: string;
  messages: { time: string; body: Segment[] }[];
}

export interface EmailContent {
  kind: 'email';
  fromName: string;
  fromAddress: Segment;
  to: Segment;
  subject: Segment;
  time: string;
  paragraphs: Segment[][];
  attachments?: { name: string; size: string; hotspot?: string }[];
  signature?: string;
}

export interface WebsiteContent {
  kind: 'website';
  url: Segment;
  secure: boolean;
  tabTitle: string;
  siteName: string;
  brandColor: string;
  banner?: Segment[];
  heading: string;
  subheading?: Segment[];
  fields: { label: string; sample: string; type: 'text' | 'password'; hotspot?: string }[];
  button: string;
  extra?: Segment[];
  footer?: Segment[];
}

export interface UpiContent {
  kind: 'upi';
  appName: string;
  title: string;
  requester: Segment;
  upiId: Segment;
  amount: Segment;
  note: Segment[];
  primaryAction: Segment;
  secondaryAction: string;
  expires?: string;
}

export type ScenarioContent = SmsContent | WhatsAppContent | EmailContent | WebsiteContent | UpiContent;

export interface Scenario {
  id: string;
  title: string;
  category: string;
  channel: Channel;
  difficulty: Difficulty;
  isPhishing: boolean;
  /** Short situation the visitor is in (helps judge genuine messages). */
  context: string;
  content: ScenarioContent;
  hotspots: Hotspot[];
  /** Verdict summary shown after answering. */
  verdict: string;
  /** What could happen if the visitor trusted a scam / reported a genuine message. */
  consequence: string;
  lesson: string;
}

// --------------------------- Challenge / scoring ---------------------------

export type Decision = 'trust' | 'report';

export interface ScenarioAnswer {
  scenarioId: string;
  decision: Decision | 'timeout';
  investigated: boolean;
  flagged: string[];
  correct: boolean;
  points: number;
  breakdown: { label: string; points: number }[];
  timeMs: number;
}

export interface VisitorResult {
  id: string;
  nickname: string;
  score: number;
  maxScore: number;
  accuracy: number; // 0-100
  correct: number;
  incorrect: number;
  completed: number;
  warningSignsFound: number;
  durationMs: number;
  badges: string[];
  finishedAt: number;
  answers: { scenarioId: string; correct: boolean; isPhishing: boolean }[];
}

export interface ActiveChallenge {
  nickname: string;
  scenarioIds: string[];
  index: number;
  answers: ScenarioAnswer[];
  startedAt: number;
}

// ------------------------------ Detection ----------------------------------

export type InputType = 'sms' | 'email' | 'url' | 'whatsapp';

export type IndicatorId =
  | 'unknown_sender'
  | 'suspicious_url'
  | 'url_shortener'
  | 'threat_language'
  | 'credential_request'
  | 'personal_details'
  | 'spelling_irregularities'
  | 'unrealistic_offer'
  | 'suspicious_attachment'
  | 'misleading_domain'
  | 'payment_request'
  | 'time_pressure';

export interface IndicatorConfig {
  id: IndicatorId;
  name: string;
  weight: number; // max points this indicator can add
  enabled: boolean;
}

export interface EngineConfig {
  indicators: Record<IndicatorId, IndicatorConfig>;
  thresholds: { suspicious: number; phishing: number };
  /** Fraction of the weight given when only one weak piece of evidence is found. */
  singleEvidenceFactor: number;
  /** Extra points when many independent indicators appear together. */
  combination: { minIndicators: number; bonus: number };
}

export type RiskCategory = 'low' | 'suspicious' | 'phishing' | 'inconclusive';

export interface Evidence {
  text: string;
  note?: string;
}

export interface IndicatorResult {
  id: IndicatorId;
  name: string;
  weight: number;
  points: number;
  strength: 'partial' | 'strong';
  evidence: Evidence[];
}

export interface AnalysisResult {
  score: number;
  category: RiskCategory;
  indicators: IndicatorResult[];
  urls: string[];
  reassurances: string[];
  inputType: InputType;
  analysedAt: number;
  rawTotal: number;
  /** Points added by the multi-indicator combination rule (0 if not applied). */
  combinationBonus: number;
}

/** Only anonymous, non-sensitive facts are stored about analyses. Never the pasted text. */
export interface AnalysisRecord {
  at: number;
  inputType: InputType;
  score: number;
  category: RiskCategory;
  indicatorIds: IndicatorId[];
}

// ------------------------------ Settings -----------------------------------

export interface AppSettings {
  exhibitionMode: boolean;
  inactivitySeconds: number;
  scenariosPerVisitor: number;
  questionTimeLimit: number; // 0 = off
  showTimer: boolean;
  soundEnabled: boolean;
}

export interface ActivityItem {
  at: number;
  type: 'challenge' | 'analysis' | 'attack-demo' | 'academy';
  text: string;
}
