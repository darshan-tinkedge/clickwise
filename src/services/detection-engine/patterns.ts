/**
 * Keyword & pattern lists used by the rule-based indicators.
 * Each list is plain data so it is easy to read, explain and extend.
 */

export const URL_SHORTENERS = [
  'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'cutt.ly', 'rb.gy', 'ow.ly', 'shorturl.at', 'tiny.cc',
  'buff.ly', 'rebrand.ly', 'bitly.com', 's.id', 'v.gd', 't.ly', 'shorte.st', 'adf.ly', 'qr.ae', 'surl.li', 'tny.im',
];

/** Top-level domains frequently abused in spam/phishing (educational heuristic, not proof). */
export const RISKY_TLDS = [
  'xyz', 'top', 'click', 'tk', 'ml', 'ga', 'cf', 'gq', 'buzz', 'rest', 'monster', 'icu', 'cyou', 'cfd', 'sbs',
  'live', 'online', 'site', 'website', 'space', 'fun', 'shop', 'win', 'loan', 'work', 'support', 'help', 'info', 'vip', 'link', 'zip', 'mov',
];

/** Words that are very common inside phishing domain names. */
export const PHISHY_DOMAIN_WORDS = [
  'verify', 'verification', 'secure', 'login', 'signin', 'update', 'kyc', 'account', 'confirm', 'wallet', 'claim',
  'reward', 'bonus', 'prize', 'refund', 'unlock', 'suspend', 'blocked', 'alert', 'support', 'helpdesk', 'otp', 'billing', 'free', 'gift', 'hold', 'pay',
];

/**
 * Well-known brand / organisation keywords. If one appears in a domain that is not
 * the brand's own simple domain (e.g. extra words, hyphens, odd TLD), it may be impersonation.
 */
export const BRAND_KEYWORDS = [
  'sbi', 'hdfc', 'icici', 'axis', 'kotak', 'pnb', 'canara', 'bankofbaroda', 'yesbank', 'paytm', 'phonepe', 'gpay', 'googlepay', 'bhim', 'npci',
  'amazon', 'flipkart', 'myntra', 'meesho', 'indiapost', 'irctc', 'netflix', 'hotstar', 'jio', 'airtel', 'vodafone', 'bsnl', 'whatsapp', 'instagram', 'facebook',
  'google', 'apple', 'microsoft', 'paypal', 'incometax', 'epfo', 'uidai', 'aadhaar', 'digilocker', 'cbse', 'ncert', 'scholarship', 'unitybank', 'swiftparcel', 'paylite',
  'bank', 'courier', 'delivery', 'fedex', 'dhl', 'bluedart', 'electricity', 'customs',
];

/** Characters often swapped to make look-alike domains. */
export const LOOKALIKE_SUBSTITUTIONS: [RegExp, string][] = [
  [/[a-z]0[a-z]|0[a-z]{2}|[a-z]{2}0/, '"0" (zero) used in place of the letter "o"'],
  [/[a-z]1[a-z]|[a-z]{2}1\b/, '"1" (one) used in place of the letter "l" or "i"'],
  [/rn/, '"rn" can look like "m"'],
  [/vv/, '"vv" can look like "w"'],
  [/[a-z]3[a-z]/, '"3" used in place of the letter "e"'],
  [/[a-z]5[a-z]/, '"5" used in place of the letter "s"'],
];

export const THREAT_PATTERNS: RegExp[] = [
  /\b(account|card|sim|number|kyc|upi|wallet|connection|service|electricity|power)\b[^.!?\n]{0,40}\b(will be|has been|is being|shall be|getting)\s+(blocked|suspended|deactivated|disabled|closed|terminated|frozen|cut|disconnected|locked)/i,
  /\b(blocked|suspended|deactivated|disconnected|frozen|terminated)\b/i,
  /\blegal action\b|\bpolice (case|complaint|action)\b|\barrest(ed)? warrant\b|\bfir\b(?! [a-z]+ed)|\bcourt (notice|case)\b|\bpenalty\b|\bfine of\b/i,
  /\b(digital arrest|cbi|narcotics|customs (has|have) seized|money laundering)\b/i,
  /\b(unauthori[sz]ed (access|login|transaction)|suspicious activity)\b/i,
  /\b(last|final) (warning|notice|reminder)\b/i,
  /\bwill not be allowed\b|\blose (your|all)\b/i,
];

export const TIME_PRESSURE_PATTERNS: RegExp[] = [
  /\burgent(ly)?\b/i,
  /\bimmediate(ly)?\b|\bright now\b|\bact now\b|\bat once\b|\basap\b/i,
  /\bwithin\s+\d+\s*(min(ute)?s?|hours?|hrs?|days?)\b|\bin\s+\d+\s*(min(ute)?s?|hours?|hrs?)\b/i,
  /\b(today|tonight) only\b|\bexpires? (today|tonight|soon|in)\b|\bvalid (till|until) (today|tonight)\b|\bvalid only for \d+/i,
  /\blast chance\b|\bhurry\b|\blimited (time|seats|offer|period)\b|\bonly \d+ (seats|left|slots|spots)\b|\bbefore it'?s too late\b/i,
  /\bdon'?t delay\b|\bdo it now\b|\bdeadline\b|\btime is running out\b|\b\d+\s*(hours?|hrs?|mins?) left\b/i,
];

export const CREDENTIAL_PATTERNS: RegExp[] = [
  /\botp\b|\bone[- ]time (password|pin|code)\b|\bverification code\b|\b\d-digit code\b/i,
  /\bpass ?word\b|\bpasscode\b|\blogin (details|credentials|id)\b|\bcredentials?\b/i,
  /\b(upi|atm|card|m)[- ]?pin\b|\bmpin\b|\bpin number\b|\bsecret pin\b/i,
  /\bcvv\b|\bcvc\b|\bsecurity code\b/i,
];

/** A credential word preceded by these is safety advice, not a request. */
export const NEGATION_CONTEXT = /(do not|don'?t|never|not to|won'?t|will not|must not|avoid|no one|nobody|not)\b[^.!?\n]{0,40}$/i;

export const PERSONAL_DETAIL_PATTERNS: RegExp[] = [
  /\b(bank )?account (number|no\.?|details)\b|\bifsc\b|\bnet ?banking\b/i,
  /\b(debit|credit|atm) card (number|details|no\.?)\b|\bcard number\b|\bexpiry date\b/i,
  /\baadhaa?r\b|\bpan( card| number)?\b|\bpassport (number|no\.?)\b|\bvoter id\b/i,
  /\bdate of birth\b|\bdob\b|\bmother'?s maiden name\b|\bhome address\b|\bfull name\b/i,
  /\bkyc\b|\bpersonal (details|information|info)\b|\bincome certificate\b|\bbank details\b/i,
  /\bscreen ?shar(e|ing)\b|\b(anydesk|teamviewer|quicksupport|remote access)\b/i,
];

export const OFFER_PATTERNS: RegExp[] = [
  /\b(you('ve| have)?|your number has|your (mobile|phone) number has)\s+(won|been selected|been chosen)\b|\bwinner\b|\bwon\b/i,
  /\blottery\b|\blucky draw\b|\bjackpot\b|\bprize\b|\bsweepstake/i,
  /\bfree (iphone|phone|laptop|gift|recharge|coins|diamonds|money|cash|data)\b|\bclaim your (reward|gift|prize|cashback)\b/i,
  /\b\d+\s?(lakh|lac|crore|cr)\b|₹\s?\d{1,2},\d{2},\d{2},\d{3}|₹\s?\d{1,2},\d{2},\d{3}\b|rs\.?\s?\d{2},\d{2},\d{3}/i,
  /\b100% (guaranteed|free|scholarship|cashback)\b|\bguaranteed (returns?|income|profit|scholarship|job)\b|\bdouble your money\b/i,
  /\bearn (₹|rs\.?)?\s?\d[\d,]*\s*(per|\/|a)\s*(day|hour|week)\b|\bwork from home\b[^.]{0,40}\bearn\b|\bpart[- ]time (job|work)\b/i,
  /\bwithout (any )?(exam|interview|experience)\b|\bno (exam|interview|experience) (needed|required)\b/i,
  /\bcashback\b[^.]{0,30}₹|\bcongratulations?\b/i,
];

export const ATTACHMENT_PATTERNS: { re: RegExp; strong: boolean; note: string }[] = [
  { re: /\b[\w-]+\.(pdf|doc|docx|jpg|png|xls|xlsx|txt)\.(exe|scr|bat|cmd|js|vbs|apk|msi|com|jar|hta)\b/i, strong: true, note: 'Double extension hides a program behind a document name' },
  { re: /\b[\w-]+\.(exe|scr|bat|cmd|vbs|msi|jar|hta|ps1)\b/i, strong: true, note: 'Executable program file' },
  { re: /\b[\w-]+\.apk\b|\binstall (this|the) (app|apk)\b|\bdownload (this|the) apk\b/i, strong: true, note: 'Android app file from outside the official store' },
  { re: /\b[\w-]+\.(zip|rar|7z|iso|img)\b/i, strong: false, note: 'Compressed/archive file that may hide other files' },
  { re: /\b(see|open|download|check) (the )?attach(ed|ment)\b/i, strong: false, note: 'Asks you to open an attachment' },
  { re: /\b[\w-]+\.(docm|xlsm|pptm)\b/i, strong: true, note: 'Office file with macros (can run code)' },
];

export const PAYMENT_PATTERNS: RegExp[] = [
  /\b(processing|registration|activation|release|handling|clearance|verification|delivery|service|redelivery|customs) (fee|charges?|amount)\b/i,
  /\bpay (₹|rs\.?|inr|a |the |now|immediately|only|small)|\bpay ₹?\s?\d/i,
  /\b(send|transfer|deposit) (₹|rs\.?|inr|money|the amount|\d)/i,
  /\bcollect request\b|\bapprove (the )?(request|payment)\b|\bscan (this|the) qr\b|\bqr code to (receive|get)\b/i,
  /\b(upi )?pin to (receive|get|claim)\b|\benter (your )?(upi )?pin to (receive|get|claim)/i,
  /\brefundable (fee|deposit|amount)\b|\bsecurity deposit\b|\badvance (fee|payment)\b/i,
  /\bgift ?cards?\b|\bcrypto(currency)?\b|\bbitcoin\b|\busdt\b/i,
  /\b[\w.-]{2,}@(paylite|ok\w+|ybl|ibl|axl|upi|apl|paytm)\b/i,
];

/** Common misspellings found in scam messages. */
export const MISSPELLINGS = [
  'recieve', 'recieved', 'acount', 'acounts', 'verfy', 'verifiy', 'adress', 'congratulation!', 'immediatly', 'immediatelly', 'suspention', 'bnak',
  'pasword', 'payement', 'informations', 'kindly revert', 'do the needful', 'dear costumer', 'dear costomer', 'costumer', 'reservd', 'gurantee',
  'guarentee', 'succesful', 'successfull', 'transcation', 'acess', 'securty', 'updation', 'whatsap', 'paymnet', 'bannk', 'officail',
];

export const GENERIC_GREETINGS = /\b(dear (customer|user|client|member|valued customer|sir\/madam|account holder|beneficiary|winner|candidate|student|friend)|hello dear|attention (customer|user))\b/i;
