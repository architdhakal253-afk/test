# CyberSaathi

Think Before You Click. Verify Before You Trust.

An Android companion for people in Nepal. Start with the message scanner and try an English, Romanized Nepali or Devanagari example. Every submitted URL stays inert. When the venue loses connectivity, the installed APK retains its local checks, lessons and emergency guidance.

## First run

For a phone, follow [APK_BUILD.md](APK_BUILD.md). To work on the code, install [Node.js 22 LTS](https://nodejs.org/) (22.12 or newer in the 22 series) and [Git](https://git-scm.com/downloads). Open the folder containing package.json in VS Code. Select Terminal → New Terminal. The examples use PowerShell. Use npm.cmd and npx.cmd if PowerShell blocks npm scripts.

```powershell
node -v
npm ci
npm run dev
```

Open the local address Vite prints, normally http://localhost:5173. Stop the server with Ctrl+C. Use npm install when changing dependencies and commit the updated lockfile. Start with the offline demo before adding credentials.

## Development map

|Phase|Files and work|How to check|
|---|---|---|
|1 · 0–2h|[Contract](CONTRACT.md), src/App.tsx, src/index.css, src/lib, public/shield.svg. First-run language, theme, onboarding, routing.|npm run dev. Skip or swipe, reload and switch language.|
|2 · 2–4h|capacitor.config.ts, android/, .github/workflows/build.yml. Bundled mobile app and debug build.|npm run sync then use [APK guide](APK_BUILD.md). Test offline launch.|
|3 · 4–9h|src/components/TextScan.tsx, src/pages/*Checker.tsx, src/services/analysis.ts, supabase/functions/_shared. Local rules and optional provider analysis.|npm test. Follow [API setup](API_SETUP.md) to compare online and local results.|
|4 · 9–13h|PhoneChecker, QRScanner, MediaDetector, Reports, functions and SQL migration. Anonymous community access.|Follow [Supabase setup](SUPABASE_SETUP.md). Try a duplicate and test pending versus approved.|
|5 · 13–16h|src/pages/Help.tsx, Learn.tsx, Settings.tsx, src/components/Account.tsx. Recovery, quiz, opt-in history, account linking.|Try both languages and review [device checks](DEMO.md).|
|6 · 16–20h|tests/, Gradle wrapper and CI. Review staged changes before sharing.|npm test, npm run build, npx cap sync android. Test a clean install on the smallest available phone.|
|7 · 20–24h|[Team assignments](TEAM_TASKS.md), [demo](DEMO.md) and backup recording.|Rehearse without connectivity. Show only fictional data.|

## Public web app and APK

The workflow in [.github/workflows/build.yml](.github/workflows/build.yml) packages one Vite build for Android and GitHub Pages. Use the [GitHub setup guide](APK_BUILD.md) to enable Pages, allow the Archit branch and download the APK artifact. The default project site will be https://hawadai.github.io/Hydrogen/ after the first successful deployment.

## Configure the online features

Start with [SUPABASE_SETUP.md](SUPABASE_SETUP.md), then [API_SETUP.md](API_SETUP.md). Create a local file named .env in this directory. The blank .env.example is local-only and excluded from Git. In a fresh clone create .env with these two lines and fill in the public values from the project Connect panel.

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Restart Vite after editing. For Android, build a new APK. The standard hosted Supabase URL ends in .supabase.co and the publishable key begins with sb_publishable_. Every VITE_ value is visible in the compiled app. Keep private keys in Edge Function Secrets. The client also works with both values absent.

## What the results mean

Local rule names and phrases are defined in supabase/functions/_shared/rules.ts. High means a password, OTP, dangerous attachment, impersonation or provider threat flag, two or more distinct local signals, or a high model assessment. One other signal or a moderate model assessment yields moderate. Without a rule match, an inconclusive model response yields unknown. Otherwise low means few detected patterns. These labels have no statistical calibration. An unreported phone is unknown and approved allegations yield moderate. Any QR scan saved in history is unknown until its destination is checked separately.

Sightengine scores are displayed on their own scale. The demo uses conservative display thresholds at 0.2 and 0.8. The middle interval is inconclusive. Metadata is editable and the app does not verify cryptographic provenance signatures. Synthetic media can be missed. Check independent reporting before sharing.

## Privacy and limits

Scans never automatically open URLs, execute email markup, initiate payments, read SMS or access contacts. The camera opens on demand. The browser may retain its own data. Anonymous sessions, theme, language and preferences persist on the device. Opt-in scan history stores type, risk and time. Delete it in Settings before clearing the app. The quiz stores the latest completed score when connected. Community submissions include private moderator notes. A keyed fingerprint replaces the submitted target in the database. Google and Sightengine receive only the kinds of content described at the consent controls. Keep sensitive material out of scans and reports. See the provider guide for data flows and limits.

## Design and verification

The main interaction is choosing a check under time pressure. The design uses a mountain horizon, a two-person shield and restrained cyan controls. Inter and Noto Sans Devanagari are bundled for reading offline. Cards use a 4px spacing rhythm, 44px minimum buttons and motion preferences. The design rubric estimate is 13/15 (visual impact 4, audience 5, feasibility 5, risk 1). Test contrast in both themes, try large Android text, use keyboard Tab, deny camera access and test network loss. A browser viewport check covers layout, while WebView permission behavior needs a real device.

Run npm test for the scanner and isolated PostgreSQL suite. The database tests emulate Supabase roles and auth.uid() in PGlite and execute the actual migration. For functions with [Deno](https://deno.com/) installed, run `deno check --no-lock --node-modules-dir=none supabase/functions/*/index.ts`. Test deployed authentication, provider quota failures and hardware separately.
