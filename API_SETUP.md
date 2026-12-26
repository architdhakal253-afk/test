# Provider setup

Use fictional data for every first test. Leave a provider unconfigured to use its documented fallback. Review pricing, provider retention and regional eligibility before enabling real submissions.

## Where to put the values

Only VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY belong in the local .env or GitHub Actions repository variables. Copy the hosted URL and publishable key from Supabase → Connect. Go to the project dashboard → Edge Functions → Secrets. Add the exact uppercase names below, one at a time. Do this in the dashboard so secret values stay out of shell history, screenshots, Git and frontend builds. Supabase supplies its server-side project URL and privileged key to hosted functions. [Supabase secrets](https://supabase.com/docs/guides/functions/secrets)

## Google Gemini

1. Visit [Google AI Studio](https://aistudio.google.com/apikey), select or import the Google Cloud project and choose Create API key. Pick the intended project. Review API restrictions and billing.
2. Store the value as GEMINI_API_KEY. The server calls generateContent with structured JSON. Its default is gemini-3.6-flash. If unavailable for your project, set GEMINI_MODEL to a currently supported model ID with structured output. [Keys](https://ai.google.dev/gemini-api/docs/api-key) · [Models](https://ai.google.dev/gemini-api/docs/models) · [Structured output](https://ai.google.dev/gemini-api/docs/structured-output)
3. On Message scanner select a fictional example, select Nepali for the AI explanation, consent and scan. Look for Gemini and an explanation. Repeat in Email scanner with a legitimate sample. Missing keys, rejection, quota limits, malformed responses or timeouts leave local evidence visible.
4. All submitted text including email headers goes to Supabase after consent. Long digit runs are masked before Gemini. Manual removal of sensitive details is still necessary. Model output cannot invoke tools or erase strong local warnings. [Usage limits](https://ai.google.dev/gemini-api/docs/rate-limits)

## Google Safe Browsing

1. In [Google Cloud Console](https://console.cloud.google.com/) choose the project, open APIs & Services → Library, search for Safe Browsing API and enable it. In Credentials create an API key, restrict its API access to Safe Browsing and save as SAFE_BROWSING_API_KEY. Also set PHONE_LOOKUP_SECRET for cache keys.
2. Use this integration for noncommercial use under Google's terms. For commercial URL checking review Google Web Risk licensing first. Google receives the full normalized URL including query parameters after consent. Avoid private links. The server contacts the Google endpoint and never requests the submitted website. It caches match and empty results by keyed identifier for the supplied duration.
3. Try https://example.org with online checks enabled. A completed lookup shows the service's response. An unavailable message indicates a skipped or failed call. Google-specific warnings include the linked advisory and acknowledge error risk. Local warnings stand on their own. [v5 lookup](https://developers.google.com/safe-browsing/reference/rest/v5/urls/search) · [Usage and attribution](https://developers.google.com/safe-browsing/reference/Appropriate.Usage) · [Terms](https://developers.google.com/safe-browsing/terms)

## Sightengine

1. Register at [Sightengine](https://dashboard.sightengine.com/), open your API credentials and check that your plan includes AI-generated image detection. Copy API user into SIGHTENGINE_API_USER and secret into SIGHTENGINE_API_SECRET. [genai model and score](https://sightengine.com/docs/ai-generated-image-detection)
2. Choose AI media detector → Try example → consent → Analyze image. A successful request shows the provider's actual score. The illustrated sample was drawn with code, so there is no expected AI score. Test a private-free photograph separately.
3. Originals up to 5 MiB including metadata are sent via Supabase only on consent. The function forwards multipart data using genai and reads type.ai_generated. It creates no Storage objects. Without consent, offline or on API failure, dimensions, format and supported EXIF fields stay available. A missing tag says nothing about authenticity.

## Community matching

Generate 32 random bytes using a password manager's secure generator (for example 64 random hex characters) and save as PHONE_LOOKUP_SECRET. Keep a secure backup. This secret protects HMAC-SHA-256 identifiers for phone numbers, URLs, other targets and reputation cache entries. Changing it breaks matches to earlier reports. Test a private staging number you control with [moderation steps](SUPABASE_SETUP.md). The reserved demo number bypasses the server.

## Troubleshooting

Local mode means Supabase configuration, connectivity, anonymous sign-in or the table check needs attention. Restart the app after fixing settings. With Community online, verify that functions were deployed and consent was selected. A 401 suggests an expired user session, 403 an origin outside the allowlist, 409 an existing report, 413 an invalid size and 429 a rate limit. Check dashboard request status and provider usage without recording user bodies or authorization headers. Recheck secret spelling and model access. Respect quotas, wait for the provider reset or lower demo volume. Provider errors intentionally fall back to local checks. Phone lookup, moderation, online history and live alerts require internet. QR decoding, rules, emergency steps and quiz questions are bundled.
