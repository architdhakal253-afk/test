# Connect the existing Supabase project

Use a staging project first. Check the team's migration history and existing table names before applying SQL. The migration creates new objects in a transaction. If there is a name conflict, resolve it together before retrying. Keep your current data and avoid database reset commands.

1. Open [Supabase Dashboard](https://supabase.com/dashboard) and choose the intended project. In Authentication → Providers or Sign In / Providers enable anonymous sign-ins. Keep the project's Auth rate limits enabled. The app reuses an existing session before creating one. [Anonymous sign-ins](https://supabase.com/docs/guides/auth/auth-anonymous)
2. Open SQL Editor → New query. Copy the complete contents of supabase/migrations/202612260001_cybersaathi.sql into the editor and click Run once. The test suite also runs this migration in memory. If your team tracks migrations with the CLI, apply via its normal migration process instead of pasting it twice.
3. For a rehearsal database only, run supabase/seed.sql the same way. It creates two explicitly fictional alerts. Skip this step for real community data.
4. In Database → Publications select supabase_realtime and enable only scam_alerts for this app. Published alerts refresh on page load and subscribed changes. Restrict moderation to trusted dashboard members. No file bucket is needed.
5. Set the five secrets in [API_SETUP.md](API_SETUP.md). Create .env as shown in [README.md](README.md). You can test local scans first without any keys.
6. In the project root open PowerShell. Install Node 22 and use npx to run the Supabase CLI. Sign in through its browser prompt. Replace YOUR_PROJECT_REF with the identifier from the project dashboard URL. Run only the seven named deployments after checking for existing functions with those names.

```powershell
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
npx supabase functions deploy check-link
npx supabase functions deploy check-email
npx supabase functions deploy check-message
npx supabase functions deploy check-phone
npx supabase functions deploy detect-media
npx supabase functions deploy submit-report
npx supabase functions deploy get-alerts
npm run dev
```

Use http://localhost:5173. The allowlist also accepts http://127.0.0.1:5173, Capacitor's https://localhost and the Pages origin https://hawadai.github.io. Redeploy all seven functions after updating this list. A different browser origin requires an explicit change to functions/_shared/server.ts and redeployment. Each entry in config.toml disables the gateway's legacy JWT check. The shared server validates a bearer token with Supabase Auth getUser before using any privileged access. Deploy the shared handler together with the entry points. [Function authentication](https://supabase.com/docs/guides/functions/auth) · [Deploying functions](https://supabase.com/docs/guides/functions/deploy)

## Test the actual connection

- Wait for Community online. Click Reports. Submit a fictional business identifier and a short general description without links or numbers. Check that it appears as pending. Repeat to see duplicate prevention. The rate window allows four reports and four image requests per minute per user, and 18 requests per minute for each other function. Anonymous identities can be recreated. Configure Auth limits, budgets and abuse monitoring before public use.
- In the private Table Editor inspect scam_reports. The target is stored as a fingerprint. Avoid putting identifiers in description or evidence. Set status to approved or rejected only after review. Check a number you control using two different formats to verify normalization. Only approved rows should contribute. An unreported number should show unknown. The fictional number in Try example runs offline.
- Publish general warnings separately in scam_alerts. Enter a neutral title and description with no names, identifiers, allegations against identifiable people or report text. Set category, severity (moderate or high) and published=true after review. Verify that the alert appears, then unpublish and reopen Home to check removal.
- Open two independent browser profiles. Save a scan in the first after enabling history, verify privacy in the second, then delete the first profile's history. An unauthenticated POST to get-alerts must return 401. Test incorrect origins and revoked sessions. RLS restricts user access and the reports table only grants limited columns. Admin operations use dashboard access.
- Optional email accounts use Supabase Auth. Enable email and configure working SMTP for your team. In Authentication → Email Templates include the numeric template variable {{ .Token }} in Change Email Address and Magic Link. From Settings choose Optional account, link the current session, and enter the code delivered to your own address. Verify returning sign-in in a second profile. Existing-account sign-in switches away from the anonymous session. Check project email limits and delivery before demonstrating this. [Email OTP](https://supabase.com/docs/guides/auth/auth-email-passwordless)

Keep moderation notes private, agree a retention period with your team and periodically remove expired url_cache rows, old scan_limits and abandoned anonymous accounts through an approved admin process. Deleting an Auth user cascades to their reports, history and quiz score.
