# CLICKWISE

**AI-Powered Cyber Safety Simulator**
*Think Before You Click. Stay Ahead of Scams.*

CLICKWISE is an interactive cyber-safety simulator built for a school science exhibition. Visitors become **Cyber Detectives**: they investigate realistic (but entirely fictional) scam messages, watch a simulated phishing attack, analyse suspicious messages with an explainable detection engine, and learn how to protect themselves.

Everything runs **offline on one laptop**. There are no API keys, no servers, no accounts and no data sent anywhere.

---

## Features

| Module | What it does |
| --- | --- |
| **Welcome screen** | Animated landing page with the four main actions. |
| **Cyber Challenge** | 16 scenarios (10 scams, 6 genuine) across SMS, email, chat, websites and a UPI app. Trust / Report / Investigate decisions, flagging of warning signs, instant feedback, points, timer, badges. |
| **Simulated Attack** | 7-step animated walkthrough: fake SMS → fake login page → credentials sent to "attacker" → account takeover → warning → how to stay safe. |
| **Threat Analyzer** | Paste an SMS, email, URL or chat message. 12 rule-based indicators, weighted 0–100 risk score, animated gauge, evidence highlighting, student-friendly explanations. |
| **Explanation engine** | Converts technical findings into simple language, behind a plug-in interface ready for a future AI provider. |
| **Cyber Safety Academy** | 10 lessons for Grades 9–10, including official Indian cybercrime reporting channels. |
| **Leaderboard** | Local leaderboard with podium, accuracy, badges and time. |
| **Dashboard & Statistics** | Real local data, with an optional, clearly labelled *demo data* switch. |
| **Exhibition Mode** | Larger text, visitor-only navigation, full-screen button, *New Visitor* button, and automatic return to the welcome screen after inactivity. |
| **Presenter Mode** | 10 slides that explain phishing, the architecture, the risk formula, every indicator, scoring, the attack demo, the honest "is this AI?" answer and the privacy design. |

---

## Installing on Windows

### 1. Install Node.js (one time)

1. Go to **https://nodejs.org** and download the **LTS** version for Windows.
2. Run the installer and accept the defaults.
3. Open **Command Prompt** and check that it worked:

```bash
node -v
```

You should see a version number such as `v20.x` or `v22.x`. Node 18 or newer works.

### 2. Get the project

Copy the `clickwise` folder to the laptop, for example to `C:\clickwise`. You can also download it from GitHub as a ZIP and extract it.

### 3. Install dependencies (one time, needs internet)

Open Command Prompt in the project folder:

```bash
cd C:\clickwise
```

```bash
npm install
```

After this step, **no internet connection is needed**. All fonts and icons are bundled locally.

---

## Starting CLICKWISE

```bash
npm start
```

This starts the app and opens it in your browser at **http://127.0.0.1:5173**. Leave the Command Prompt window open while you use it.

### Faster, exhibition-ready version (recommended on the day)

Build an optimised copy once:

```bash
npm run build
```

Then start it each morning with:

```bash
npm run preview
```

It opens at **http://127.0.0.1:4173**.

### Double-click startup

You can also double-click **`start-clickwise.bat`** in the project folder. It installs dependencies the first time, builds the app and opens it in your browser.

---

## Exhibition-day checklist

1. Start CLICKWISE (`start-clickwise.bat` or `npm run preview`).
2. Open **Settings** and switch **Exhibition Mode** on. Choose the inactivity time (default 90 s) and the number of messages per visitor (default 6, about 3 minutes).
3. Press **Full screen** (or F11).
4. Visitors press **START CYBER CHALLENGE**, enter a nickname and play.
5. Press **New Visitor** (top bar) or **NEXT VISITOR** (results screen) for the next person.
6. If nobody touches the laptop, CLICKWISE asks "Are you still there?" and then returns to the welcome screen.

**Staff shortcut:** `Ctrl + Shift + E` turns Exhibition Mode on or off. There is also a small "Staff: exit exhibition mode" link at the bottom of the sidebar, with a confirmation.

Use **Presenter Mode** (arrow keys ← →) when you explain the project to judges and teachers.

---

## How the detection and scoring engine works

The Threat Analyzer uses a **transparent, rule-based engine**. You can check every score by hand.

### The 12 indicators

| # | Indicator | Default weight | Examples of what it looks for |
| --- | --- | --- | --- |
| 1 | Unknown or suspicious sender | 10 | Personal or foreign phone numbers, free email used by an "official" sender, "Dear Customer" |
| 2 | Suspicious URL pattern | 20 | `http://`, IP addresses, `@` in links, risky endings (.xyz, .top), "verify/login" words, many hyphens |
| 3 | URL shortener | 12 | bit.ly, tinyurl.com, cutt.ly, … |
| 4 | Threatening language | 15 | "account will be blocked", "legal action", "arrest", "final notice" |
| 5 | Request for OTP / password / PIN | 28 | OTP, password, PIN, CVV. Ignored when the text says "do not share", or when it is an OTP-delivery message |
| 6 | Request for banking / personal details | 18 | Account number, card number, Aadhaar, PAN, KYC, screen-sharing apps |
| 7 | Spelling and formatting irregularities | 8 | Common scam misspellings, several ALL-CAPS words, "!!!" |
| 8 | Unrealistic offer or prize | 16 | Won / lottery / lucky draw, lakh or crore amounts, "earn ₹X per day", no-exam scholarships |
| 9 | Suspicious attachment | 20 | `.exe`, `.apk`, `.scr`, double extensions like `.pdf.exe`, macro files |
| 10 | Misleading / look-alike domain | 22 | Brand in the sub-domain only, brand plus extra words, `amaz0n`-style swaps, a message that names a brand but links elsewhere |
| 11 | Unusual payment request | 18 | Processing or registration fees, "pay ₹…", collect requests, "enter PIN to receive", gift cards |
| 12 | Pressure to act immediately | 12 | "urgent", "within 2 hours", "last chance", "only 5 seats left" |

### The formula

```
points(indicator) = weight          if the evidence is strong (2+ matches, or 1 high-confidence match)
points(indicator) = weight × 0.6    if there is only one weak match
bonus             = 10              if 4 or more different indicators fire together
risk score        = min(100, Σ points + bonus)
```

| Score | Category |
| --- | --- |
| 0–29 | **LOW RISK** (never "guaranteed safe") |
| 30–59 | **SUSPICIOUS** |
| 60–100 | **POTENTIAL PHISHING** |

Very short inputs are reported as **NOT ENOUGH INFORMATION**. Every result shows a reminder that automated analysis is **not a substitute for independent verification**.

All weights, thresholds, the weak-evidence factor and the combination bonus can be changed in **Settings → Detection engine**, or in code in `src/services/detection-engine/config.ts`.

### Visitor scoring (Cyber Challenge)

| Action | Points |
| --- | --- |
| Correctly reporting a scam | +20 |
| Correctly trusting a genuine message | +20 |
| Each real warning sign flagged while investigating | +10 |
| Investigating before a correct decision | +10 |

Accuracy = correct decisions ÷ total decisions. Each visitor gets about ⅔ scams and ⅓ genuine messages, so reporting everything does not work. Seven achievement badges are awarded at the end.

---

## Is it really "AI"?

Not yet, and CLICKWISE says so. Version 1 uses:

- a **rule-based detection engine** (patterns, keyword lists, URL and domain checks), and
- a **template-based explanation engine** (hand-written, student-friendly explanations).

This was a deliberate choice: rules are explainable, work offline, need no API key, and give results that can be checked by hand.

### Adding AI in the future

The explanation layer uses a provider interface in `src/services/explanations/provider.ts`:

```ts
interface ExplanationProvider {
  readonly name: string;
  readonly isAI: boolean;          // must be honest
  explain(result: AnalysisResult): Promise<ExplanationReport>;
}
```

To add an AI or NLP model:

1. Copy `src/services/explanations/aiProvider.example.ts` (it is a working example but is **not** imported anywhere).
2. Send only **anonymous indicator data** or a **redacted** message. Never send personal data.
3. Always fall back to `LocalExplanationProvider` when there is no key, no internet, or an error.
4. Register it with `setExplanationProvider(new YourProvider(...))`.
5. Keep the rule-based score as the source of truth, and let the AI only *explain*. Mark AI text as AI-generated (`isAI = true`).

A future version could also add an ML classifier as an extra indicator inside `src/services/detection-engine/indicators.ts`.

---

## Safety and privacy

- All scenarios, organisations, people, phone numbers and domains are **fictional**. Domains use the reserved `.example` ending ([RFC 2606](https://www.rfc-editor.org/rfc/rfc2606)), and phone numbers use invalid or reserved ranges.
- Simulated login forms are **read-only** and contain only fictional sample values. No real password, OTP or banking information can be entered.
- The Threat Analyzer **never stores the pasted text**. It saves only anonymous facts (input type, score, category and indicator names) for statistics.
- User input is treated as untrusted text and rendered through React's automatic escaping. There is no `dangerouslySetInnerHTML`, and URLs are **never opened, fetched or rendered as links**.
- No network requests, analytics or tracking. Data lives only in this browser's `localStorage`.
- Visitors provide only a nickname.
- Reporting guidance uses official Government of India channels: the National Cyber Crime Helpline **1930**, **cybercrime.gov.in**, **Sanchar Saathi (sancharsaathi.gov.in)** and **CERT-In (cert-in.org.in)**. Procedures can change, so check the official sites.

---

## Project structure

```
src/
  components/
    analyzer/        Analysis result view
    challenge/       Nickname entry, scenario runner, feedback, results
    layout/          App layout (sidebar, top bar), inactivity guard
    scenario/        SMS / chat / email / website / UPI renderers + hotspots
    ui/              Logo, buttons, gauge, charts, dialogs, stat cards
  context/           Settings + engine configuration (React context)
  data/
    scenarios/       Challenge scenarios (phishing.ts, genuine.ts)
    academy.ts       Academy lessons
    attackDemo.ts    Attack simulation content
    badges.ts        Achievement badges
    samples.ts       Analyzer sample messages
    demoStats.ts     Clearly-labelled demonstration data
  hooks/             useInactivity, useFullscreen, useStoredData
  layouts/           Navigation definition
  pages/             One file per screen
  services/
    detection-engine/  config, patterns, URL parsing, indicators, analyzer (+ tests)
    explanations/      explanation library + provider interface (+ AI example)
    scoring/           visitor scoring and badges
    storage/           localStorage service
    stats.ts           aggregate statistics
  styles/            Tailwind + global styles
  types/             Shared TypeScript types
  utils/             Formatting and safe text highlighting
```

### Adding a new scenario

Add an object to `src/data/scenarios/phishing.ts` or `genuine.ts`. Mark clickable elements with `h('text', 'hotspotId')` and describe each hotspot in `hotspots` with a neutral `inspect` text (shown while investigating) and an `explanation` (shown after answering). Use only fictional names and `.example` domains.

---

## Running in GitHub Codespaces

Create a Codespace on this repository. It installs everything automatically. Then run `npm start` and open port **5173** from the notification or the PORTS tab. See [TESTING.md](TESTING.md) for a full test checklist.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (one time) |
| `npm start` | Development server, opens the browser |
| `npm run build` | Type-check and build an optimised version into `dist/` |
| `npm run preview` | Serve the built version, opens the browser |
| `npm test` | Run the detection-engine unit tests |
| `npm run typecheck` | TypeScript check only |

**Tech stack:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide icons, React Router (hash routing), localStorage.

---

## Troubleshooting

- **`npm` is not recognised:** Node.js is not installed, or Command Prompt was opened before installing it. Reinstall Node.js LTS and open a new window.
- **Port already in use:** another copy is running. Close the other Command Prompt window, or open the address it shows.
- **Text looks small on the projector:** turn on Exhibition Mode (larger text), and use the browser zoom (`Ctrl` and `+`).
- **Reset everything before the exhibition:** Settings → *Factory reset*.

---

*Educational project. All scams shown are fictional and harmless.*
