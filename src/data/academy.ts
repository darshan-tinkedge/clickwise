/**
 * CYBER SAFETY ACADEMY CONTENT — written for students in Grades 9 and 10.
 * Examples are fictional. Reporting information is taken from official
 * Government of India sources (see `officialSources` on the reporting topic).
 */
export interface AcademyTopic {
  id: string;
  title: string;
  icon: 'fish' | 'drama' | 'smartphone' | 'globe' | 'key' | 'briefcase' | 'graduation' | 'alert' | 'siren' | 'compass';
  color: string;
  summary: string;
  explanation: string[];
  example?: { from: string; text: string; note: string };
  warningSigns: string[];
  dos: string[];
  donts: string[];
  officialSources?: { name: string; detail: string }[];
}

export const ACADEMY_TOPICS: AcademyTopic[] = [
  {
    id: 'phishing',
    title: 'What is phishing?',
    icon: 'fish',
    color: '#22d3ee',
    summary: 'Phishing is when scammers pretend to be someone trustworthy to trick you into giving away secrets or money.',
    explanation: [
      'The word comes from "fishing": the scammer throws out bait (a message) and waits for someone to bite.',
      'Phishing can arrive by email, SMS (called smishing), phone calls (vishing), WhatsApp, social media or fake websites.',
      'The goal is usually to steal passwords, OTPs, bank details or personal information — or to make you pay money or install harmful apps.',
    ],
    example: { from: 'SMS from +91 00012 34567', text: 'Your parcel is on hold. Pay ₹25 now: http://parcel-hold.example/pay', note: 'Unknown sender + small payment + strange link = classic phishing bait.' },
    warningSigns: ['Unexpected message', 'Urgent or scary tone', 'Asks for OTP, password, PIN or payment', 'Strange or shortened links', 'Spelling mistakes'],
    dos: ['Pause and think before clicking', 'Verify using the official app or website', 'Ask a parent or teacher if unsure'],
    donts: ['Click links in unexpected messages', 'Share OTPs or passwords', 'Reply to the scammer'],
  },
  {
    id: 'social-engineering',
    title: 'What is social engineering?',
    icon: 'drama',
    color: '#a78bfa',
    summary: 'Social engineering means hacking people, not computers — using emotions like fear, greed, kindness or curiosity.',
    explanation: [
      'Instead of breaking into a system, the attacker convinces a person to open the door for them.',
      'Common tricks: pretending to be a friend in trouble, a bank officer, a teacher, a delivery agent or even the police.',
      'They create strong emotions — panic ("your account is blocked"), excitement ("you won!"), or sympathy ("I need help urgently") — so you stop thinking carefully.',
    ],
    example: { from: 'WhatsApp from a new number', text: 'Hi it\'s Rahul, new number. I\'m stuck, send ₹3,000 now. Don\'t call, I can\'t talk.', note: 'Impersonation + urgency + secrecy. Call Rahul on his old number first.' },
    warningSigns: ['Strong emotional pressure', 'Requests for secrecy', '"Don\'t call me"', 'Someone claiming authority'],
    dos: ['Verify identity through a different channel', 'Take your time', 'Talk to a trusted adult'],
    donts: ['Act while panicking', 'Keep it secret because someone asked you to', 'Trust a display name or profile photo'],
  },
  {
    id: 'upi',
    title: 'How do UPI scams work?',
    icon: 'smartphone',
    color: '#34d399',
    summary: 'Most UPI scams trick you into SENDING money while you think you are RECEIVING it.',
    explanation: [
      'Your UPI PIN is only ever needed to SEND money or check your balance. You never need it to receive money.',
      'A "collect request" is a request for YOU to pay someone. Approving it sends money out of your account.',
      'Scammers also send QR codes saying "scan to receive money". Scanning a QR code and entering your PIN always means paying.',
    ],
    example: { from: 'PayLite collect request', text: 'Rewards Desk requests ₹4,999 — "Cashback: enter PIN to receive"', note: 'The button says PAY. Approving it would send ₹4,999 to the scammer.' },
    warningSigns: ['"Enter PIN to receive"', 'Collect requests from strangers', 'QR code to "receive" money', 'Someone guiding you on a call to open your UPI app'],
    dos: ['Read the screen carefully — PAY means money goes out', 'Decline unknown requests', 'Call 1930 immediately if you lose money'],
    donts: ['Enter your UPI PIN to receive money', 'Scan QR codes from strangers', 'Share your screen while using payment apps'],
  },
  {
    id: 'fake-websites',
    title: 'How to identify fake websites',
    icon: 'globe',
    color: '#4d8dff',
    summary: 'Fake websites copy the look of real ones. The web address (domain) is the most important clue.',
    explanation: [
      'Read the address from right to left, up to the first "/". In unitybank.kyc-update.example the real owner is "kyc-update.example" — not Unity Bank.',
      'Look for swapped characters (amaz0n, greenfie1d), extra words (bank-secure-login), and odd endings (.xyz, .top).',
      'The padlock (https) only means the connection is encrypted. Scammers can get a padlock too — it does not prove the site is genuine.',
    ],
    example: { from: 'Browser address bar', text: 'http://unitybank-secure-login.example/verify', note: 'The real bank is unitybank.example. "-secure-login" makes it a different website.' },
    warningSigns: ['Address does not exactly match the official one', 'Asks for ATM PIN or OTP on a login page', 'Spelling errors', 'Countdown timers and threats'],
    dos: ['Type the address yourself or use a bookmark', 'Use the official app', 'Check the domain letter by letter'],
    donts: ['Log in through links in messages', 'Trust a site just because it has a padlock or a logo', 'Download files from unknown sites'],
  },
  {
    id: 'otp',
    title: 'Why should OTPs never be shared?',
    icon: 'key',
    color: '#facc15',
    summary: 'An OTP (One-Time Password) is the final key that approves a login or payment. Whoever has it can act as you.',
    explanation: [
      'Banks and apps send an OTP to prove that YOU are the one doing the action.',
      'If someone asks for your OTP, they are trying to complete a login or payment on YOUR account — from their side.',
      'No genuine bank, delivery company, school or government office will ever ask you to read out or forward an OTP.',
    ],
    example: { from: 'Phone call', text: '"I\'m calling from the bank. We sent you a code to stop a fraud. Please tell me the code."', note: 'This IS the fraud. Hang up and call the bank\'s official number yourself.' },
    warningSigns: ['Anyone asking for an OTP', 'An OTP arrives that you did not request', 'Being told the OTP is for "cancelling" or "receiving" something'],
    dos: ['Use an OTP only for an action you started yourself', 'Read the full OTP message — it tells you what it is for', 'Tell a parent if you get unexpected OTPs'],
    donts: ['Share an OTP by call, SMS, WhatsApp or email', 'Type an OTP into a website you reached through a link', 'Believe "the OTP is needed to refund you"'],
  },
  {
    id: 'jobs',
    title: 'How to identify fake job offers',
    icon: 'briefcase',
    color: '#fb923c',
    summary: 'Fake jobs promise easy money for simple tasks, then ask you to pay fees or "invest".',
    explanation: [
      'Common versions: "like videos and earn", "rate hotels online", "data entry from home" — with very high pay.',
      'Victims are often paid a small amount first to build trust, then asked to deposit larger sums to "unlock" earnings.',
      'Genuine employers interview you, use official company email and careers pages, and never charge you to join.',
    ],
    example: { from: 'WhatsApp "HR Priya"', text: 'Earn ₹15,000/day by liking videos! Pay ₹2,000 registration. Only 5 seats left!', note: 'Unrealistic pay + registration fee + fake scarcity.' },
    warningSigns: ['Very high pay for easy work', 'Registration or training fee', 'Hiring only through chat apps', 'No interview'],
    dos: ['Check the company on its official website', 'Discuss offers with family', 'Remember: real employers pay you'],
    donts: ['Pay any fee to get a job', 'Share bank details or documents with chat "recruiters"', 'Invest money to "unlock" earnings'],
  },
  {
    id: 'scholarships',
    title: 'How to identify fake scholarship offers',
    icon: 'graduation',
    color: '#f472b6',
    summary: 'Fake scholarships target students with big rewards, then ask for fees or personal documents.',
    explanation: [
      'Genuine scholarships require you to apply, meet eligibility criteria and usually submit documents through official portals.',
      'Being "selected" for a scholarship you never applied for is a major warning sign.',
      'Government scholarships are applied for through official government portals and your school — not random links.',
    ],
    example: { from: 'awards.nmsc2026@freemail.example', text: 'CONGRATULATION!! Selected for ₹75,000 scholarship. Pay ₹499 fee and send Aadhaar & bank details in 48 hours.', note: 'Free email + fee + personal data + deadline.' },
    warningSigns: ['"Selected" without applying', 'Application or processing fee', 'Free email addresses', 'Requests for Aadhaar/bank details over email or chat', 'Short deadlines'],
    dos: ['Ask your teacher or school office', 'Use only official scholarship portals', 'Verify the organisation exists'],
    donts: ['Pay to receive a scholarship', 'Send documents over email/WhatsApp to strangers', 'Trust "100% guaranteed" offers'],
  },
  {
    id: 'after-click',
    title: 'What to do after clicking a suspicious link',
    icon: 'alert',
    color: '#ef4444',
    summary: 'Clicked by mistake? Act quickly and calmly — fast action limits the damage.',
    explanation: [
      'Clicking a link is not always the end of the world. The biggest danger is what you do next — typing passwords, paying or installing files.',
      'If you entered a password, change it immediately from the official app or website, and change it anywhere else you used the same password.',
      'If you shared bank/UPI details or lost money, inform a parent and contact your bank through its official number at once.',
    ],
    warningSigns: ['A download started automatically', 'You were asked to install an app or give permissions', 'You typed a password, OTP or card details'],
    dos: [
      'Close the page — do not enter anything',
      'Tell a parent or teacher immediately',
      'Change passwords from the official app/site',
      'Uninstall any app you were told to install',
      'If money was lost, call the National Cyber Crime Helpline 1930 as soon as possible',
      'Turn on two-step verification for important accounts',
    ],
    donts: ['Hide it because you feel embarrassed', 'Keep chatting with the scammer', 'Pay "recovery agents" who promise to get your money back'],
  },
  {
    id: 'reporting',
    title: 'How to report cybercrime in India',
    icon: 'siren',
    color: '#f87171',
    summary: 'India has official channels for reporting cybercrime. Reporting quickly helps stop money transfers and protects others.',
    explanation: [
      'For financial fraud (money lost through UPI, card or net banking), call the National Cyber Crime Helpline 1930 as soon as possible. Quick reporting can help freeze the stolen money.',
      'You can file a complaint online at the National Cyber Crime Reporting Portal: cybercrime.gov.in. Students should ask a parent or guardian to help.',
      'Suspected fraud calls, SMS or WhatsApp messages can be reported on the Sanchar Saathi portal (Chakshu facility) of the Department of Telecommunications: sancharsaathi.gov.in.',
      'Also inform your bank through its official customer care number (printed on your card, passbook or official website) to block cards or UPI.',
      'You can also visit your nearest police station or cyber cell.',
    ],
    warningSigns: ['Money deducted that you did not authorise', 'Someone threatening or blackmailing you online', 'Your account was taken over'],
    dos: ['Report quickly', 'Keep screenshots, phone numbers, UPI IDs and transaction IDs as evidence', 'Involve a parent or guardian'],
    donts: ['Delete the messages before reporting', 'Pay anyone who threatens you', 'Trust "helpline numbers" found in random search results or comments'],
    officialSources: [
      { name: 'National Cyber Crime Helpline', detail: '1930 (for reporting financial cyber fraud)' },
      { name: 'National Cyber Crime Reporting Portal', detail: 'cybercrime.gov.in — Ministry of Home Affairs' },
      { name: 'Sanchar Saathi – Chakshu', detail: 'sancharsaathi.gov.in — report suspected fraud communication (DoT)' },
      { name: 'CERT-In', detail: 'cert-in.org.in — national agency for cyber security incidents' },
    ],
  },
  {
    id: 'safe-browsing',
    title: 'Safe browsing habits',
    icon: 'compass',
    color: '#06b6d4',
    summary: 'Small daily habits keep you much safer online.',
    explanation: [
      'Use strong, different passwords for important accounts — a long passphrase is easier to remember and harder to guess.',
      'Turn on two-step verification (2FA) wherever possible.',
      'Keep your phone, browser and apps updated — updates fix security holes.',
      'Install apps only from the official app store and check the permissions they ask for.',
    ],
    warningSigns: ['Pop-ups saying your phone has a virus', 'Apps asking for permissions they do not need', 'Public Wi-Fi asking you to log in with personal details'],
    dos: ['Use strong unique passwords', 'Enable 2FA', 'Update apps and devices', 'Log out on shared computers', 'Think before you post personal information'],
    donts: ['Reuse the same password everywhere', 'Download pirated software or games', 'Do banking on public Wi-Fi', 'Share your location publicly'],
  },
];
