/**
 * EDUCATIONAL EXPLANATION LIBRARY
 * Turns technical findings into student-friendly language (Grades 9–10).
 * Written by hand — this is a template-based explanation engine, not an AI model.
 */
import type { IndicatorId, RiskCategory } from '../../types';

export interface IndicatorExplanation {
  technical: string;
  simple: string;
  tip: string;
  /** What the engine looks for — shown in Presenter Mode. */
  looksFor: string;
}

export const INDICATOR_EXPLANATIONS: Record<IndicatorId, IndicatorExplanation> = {
  unknown_sender: {
    technical: 'Sender identity could not be associated with a trusted, registered source.',
    simple: 'The message does not clearly come from someone you know or from an official, registered sender. It may use a personal number, a free email address or a generic greeting like "Dear Customer".',
    tip: 'Check the sender. Organisations use registered sender IDs and official email domains.',
    looksFor: 'Personal or foreign phone numbers, free email services used by "official" senders, look-alike sender domains, "Dear Customer" greetings, "this is my new number".',
  },
  suspicious_url: {
    technical: 'URL exhibits structural characteristics associated with malicious sites.',
    simple: 'The web link has features often seen in fake websites — for example no padlock (http), a strange ending like ".xyz", lots of hyphens, or words like "verify" and "login" stuffed into the name.',
    tip: 'Do not tap the link. Type the official website address yourself instead.',
    looksFor: 'http:// without encryption, raw IP addresses, "@" inside links, risky domain endings, security-sounding words, many hyphens/sub-domains, very long links, punycode.',
  },
  url_shortener: {
    technical: 'URL shortening service detected; final destination is obscured.',
    simple: 'The link has been shortened, so you cannot see where it really goes. Scammers use short links to hide fake websites.',
    tip: 'Avoid short links in unexpected messages.',
    looksFor: 'Known link-shortening services such as bit.ly, tinyurl.com, cutt.ly, rb.gy and similar.',
  },
  threat_language: {
    technical: 'Fear-based social engineering detected (account suspension / legal threats).',
    simple: 'The message is trying to frighten you — for example saying your account will be blocked or that police will act — so you panic and obey without checking.',
    tip: 'Real organisations do not threaten you over SMS or chat. Stay calm and verify.',
    looksFor: 'Account blocked/suspended, legal action, police, arrest, penalty, "final notice", unauthorised activity alerts.',
  },
  credential_request: {
    technical: 'Solicitation of authentication secrets (OTP / password / PIN / CVV).',
    simple: 'The message is asking for a secret like your OTP, password or PIN. These are like keys to your account — anyone who has them can act as you.',
    tip: 'Never share OTPs, passwords, PINs or CVV with anyone — not even someone claiming to be from your bank.',
    looksFor: 'OTP, password, PIN, CVV or login details — but NOT when the text says "do not share" (that is safety advice).',
  },
  personal_details: {
    technical: 'Request for personally identifiable or financial information detected.',
    simple: 'The message asks for personal or banking information such as Aadhaar, PAN, bank account or card numbers. Scammers can misuse these for fraud or identity theft.',
    tip: 'Share personal documents only on official portals you reached yourself.',
    looksFor: 'Bank account / card numbers, IFSC, Aadhaar, PAN, date of birth, KYC, remote-access apps like screen sharing.',
  },
  spelling_irregularities: {
    technical: 'Orthographic anomalies and formatting irregularities detected.',
    simple: 'There are spelling mistakes, lots of CAPITAL LETTERS or "!!!". Official messages are usually checked carefully; scam messages are often written in a hurry.',
    tip: 'Spelling mistakes alone do not prove a scam, but they are a useful warning sign.',
    looksFor: 'A list of common scam misspellings, several ALL-CAPS words, repeated "!!!" or "??".',
  },
  unrealistic_offer: {
    technical: 'Reward-based lure detected (prize, lottery, unrealistic income).',
    simple: 'The message promises something that sounds too good to be true — a big prize, a lottery win, free gifts or huge earnings for easy work.',
    tip: 'If you did not enter a contest, you cannot win it. Too good to be true usually is.',
    looksFor: 'Won / winner / lottery / lucky draw, lakh or crore amounts, "free iPhone", guaranteed returns, "earn ₹X per day", no-exam scholarships.',
  },
  suspicious_attachment: {
    technical: 'Potentially executable or disguised file attachment referenced.',
    simple: 'The message mentions a file that could install harmful software — for example an ".apk" app or a file that pretends to be a PDF but is really a program (".pdf.exe").',
    tip: 'Do not open unexpected attachments. Never install apps from outside the official store.',
    looksFor: '.exe/.scr/.bat/.vbs/.apk files, double extensions like .pdf.exe, macro documents, archives, "open the attachment".',
  },
  misleading_domain: {
    technical: 'Domain mismatch / brand impersonation / homoglyph pattern detected.',
    simple: 'The website address does not appear to belong to the organisation mentioned. Scammers create similar-looking addresses — adding extra words, putting a brand name in front, or swapping letters for numbers (like "amaz0n").',
    tip: 'Read the domain from right to left, up to the first "/". That part tells you who really owns the site.',
    looksFor: 'Brand names in sub-domains, brand + extra words, look-alike characters (0↔o, 1↔l, rn↔m), domains built from words like secure-account-update, and messages that name a company while linking elsewhere.',
  },
  payment_request: {
    technical: 'Unsolicited payment or transfer request detected.',
    simple: 'The message asks you to pay money — a "processing fee", "registration fee" or to approve a UPI request. Genuine prizes, jobs and refunds never ask you to pay first.',
    tip: 'Remember: you never need a UPI PIN to RECEIVE money.',
    looksFor: 'Processing/registration/delivery fees, "pay ₹…", collect requests, "enter PIN to receive", refundable deposits, gift cards, crypto, UPI IDs.',
  },
  time_pressure: {
    technical: 'Urgency-based social engineering detected.',
    simple: 'The message is pushing you to act quickly — "immediately", "within 2 hours", "only 5 seats left" — so that you do not stop to think or ask someone.',
    tip: 'Slow down. A genuine organisation will still be there after you verify.',
    looksFor: 'Urgent, immediately, act now, within N hours, today only, last chance, hurry, limited seats.',
  },
};

export const CATEGORY_INFO: Record<RiskCategory, { label: string; action: string; summary: string }> = {
  phishing: {
    label: 'POTENTIAL PHISHING',
    summary: 'Many strong warning signs were found. This message shows the typical pattern of a scam.',
    action: 'Do not click any link, reply, pay or share any details. Verify the message through the organisation\'s official website or contact channel, and report it.',
  },
  suspicious: {
    label: 'SUSPICIOUS',
    summary: 'Some warning signs were found. The message may be a scam, or a genuine message written in a risky way.',
    action: 'Be careful. Do not use links or numbers in the message. Contact the organisation through its official app or website to check.',
  },
  low: {
    label: 'LOW RISK',
    summary: 'No strong warning signs were found by the rules. This does NOT mean the message is guaranteed safe.',
    action: 'Still think before you click: did you expect this message? Never share OTPs, PINs or passwords, even if a message looks normal.',
  },
  inconclusive: {
    label: 'NOT ENOUGH INFORMATION',
    summary: 'The text is too short to analyse meaningfully.',
    action: 'Paste the complete message (and the sender if you know it) for a more useful analysis.',
  },
};

export const DISCLAIMER =
  'Automated analysis is not a substitute for independent verification. A low score never guarantees that a message is safe. Always confirm through official channels.';
