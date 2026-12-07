# Testing CLICKWISE

## Run it in GitHub Codespaces

1. On GitHub, open the repository, switch to the branch you want to test, then **Code → Codespaces → Create codespace on <branch>**.
2. Wait for the Codespace to finish setting up. It runs `npm install` automatically (from `.devcontainer/devcontainer.json`).
3. In the terminal, run:

```bash
npm start
```

4. A notification **"Your application running on port 5173 is available"** appears. Click **Open in Browser**.
   If you miss it, open the **PORTS** tab, find port **5173**, and click the globe icon.
5. To test the optimised exhibition build instead:

```bash
npm run build
```

```bash
npm run preview
```

   Then open port **4173** from the PORTS tab.

> If you opened a Codespace created before `.devcontainer` existed, run `npm install` once yourself.

## Automated tests

```bash
npm test
```

This runs the detection-engine tests. All 12 should pass.

```bash
npm run typecheck
```

This should finish with no output (no type errors).

## Manual checklist (about 10 minutes)

Open the browser console (F12 → Console) and keep an eye out for red errors.

- [ ] **Welcome:** all 4 big buttons open the right page. "Watch a simulated phishing attack" works.
- [ ] **Challenge:** enter a nickname → START. On a message, try **INVESTIGATE FURTHER**, tap the outlined items (they turn yellow when flagged) → REPORT or TRUST. The feedback shows red/green highlights and points.
- [ ] **Refresh mid-challenge** (F5): you continue on the same question.
- [ ] Finish all messages: the results screen shows score, accuracy, badges and rank. **NEXT VISITOR** returns to the nickname screen.
- [ ] **Reset session** (during a challenge) and **New Visitor** (top bar) both ask for confirmation.
- [ ] **Threat Analyzer:** click "Bank KYC SMS" → ANALYSE gives POTENTIAL PHISHING. "Genuine OTP" gives LOW RISK. CLEAR empties everything.
- [ ] **Attack Simulation:** go through all 7 steps to "How to stay safe".
- [ ] **Academy:** open a lesson, then use Next/Previous.
- [ ] **Leaderboard:** your result is listed. **Clear leaderboard** asks for confirmation, then empties it.
- [ ] **Dashboard / Statistics:** numbers match what you did. The "Show demo data" switch shows a purple DEMO banner.
- [ ] **Presenter Mode:** the ← → arrow keys change slides.
- [ ] **Settings → Exhibition Mode on:** text gets bigger and the menu shrinks. Set inactivity to 20 s, go to Academy and don't touch anything. "Are you still there?" appears, then the app returns to the welcome screen.
- [ ] `Ctrl + Shift + E` turns Exhibition Mode off again.

## Known Codespaces differences (not bugs)

- The browser does not open by itself. Use the port notification or the PORTS tab.
- **Full screen** may be blocked inside the Codespaces preview tab. Open the app in a normal browser tab, or press F11.
- Leaderboard data is saved in *your browser* for that Codespaces URL. A new Codespace has a new URL, so it starts with an empty leaderboard.
- `start-clickwise.bat` is for Windows only. In Codespaces, use `npm start`.
