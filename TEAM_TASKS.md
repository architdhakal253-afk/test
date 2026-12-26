# Three students, one integration branch

Archit is the requested working branch for this implementation. The three roles below describe future individual branches. Start from the same reviewed team commit. Each person edits only their area and opens a pull request. Protect main and review changes together.

|Member|Branch|Responsibility and files|
|---|---|---|
|1|frontend|Dashboard, bilingual controls, pages, components, CSS, public assets, android/, capacitor.config.ts and workflow. Own package.json and lockfile changes.|
|2|backend|supabase/migrations, config.toml, seed.sql, shared server.ts, function entry points, src/lib/supabase.ts, community.tsx and database tests. Check RLS, session reuse, moderation and quotas.|
|3|ai-detection|Shared rules.ts and provider.ts, src/services/analysis.ts, QRScanner.tsx and tests/scans.test.ts. Verify mixed language, false positives, provider absence, image limitations and QR decoding.|

## Checkpoints

- Hours 0–4. Agree on CONTRACT.md. Member 1 builds the shell and APK. Member 2 sets up staging Auth and SQL. Member 3 prepares rule tests and fictional samples.
- Hours 4–9. Compare shared flags and consent behavior. Review every change to request fields with all three members.
- Hours 9–13. Integrate phone results, reporting, QR and media. Test rejected and approved reports and refused image consent.
- Hours 13–20. Run two-profile privacy tests, Android hardware checks and a full offline rehearsal. Freeze dependencies, confirm no secrets are staged and download the last good APK.
- Hours 20–24. Rehearse [the pitch](DEMO.md), keep the backup recording available and submit the chosen APK through the official hackathon channel.

## Git basics

Run from a connected clone. Read the first two outputs. If your branch is already present, use git switch with its name. For a new individual branch use git switch -c followed by its name from the shared base. Only the assigned member runs that step. For this project use Archit.

```powershell
git status -sb
git branch -a
git fetch origin
git switch Archit
git diff
npm test
npm run build
git add -- src/pages/MessageChecker.tsx
git diff --cached --name-only
git diff --cached
git commit -m "Improve message scanner"
git push -u origin HEAD:refs/heads/Archit
```

Substitute the exact files you changed. Review locally for sensitive values, including screenshots. Use git restore --staged followed by an unwanted filename to unstage it while keeping your edit. If a push is rejected, fetch and review the remote branch with your teammate. Never force-push. For a merge conflict, read both versions in the editor and agree on the combined change before staging. Run tests again. Avoid simultaneous edits to package-lock.json, migration files and the app shell.

## If GitHub was inaccessible during initial development

The local commit may have independent history. Before publishing, fetch the remote and inspect its default branch and any existing Archit branch. Use a separate checkout based on the remote Archit tip, or create Archit there from the verified default branch if it is absent. Bring the reviewed local commit into that branch with a cherry-pick and resolve overlaps while preserving teammates' code. Check the final diff against the remote base before pushing. If a different project already occupies the root, agree on the subdirectory and adjust workflow paths first.
