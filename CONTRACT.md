# CyberSaathi v1

All requests use POST to /functions/v1/{name}, apikey (public publishable key), Authorization (Bearer user access token from an anonymous or registered session). Use JSON except for media. Each function verifies the user. Errors return {error:string} with 400, 401, 403, 409, 429 or 503. No submitted URL is visited.

|Function|Body|Response|
|---|---|---|
|check-link|{url:string}|{flags:string[], reputation:"match" or "clear" or "unavailable", reports:number or null}|
|check-message|{text:string,lang:"en" or "ne"}|{flags:string[], ai:Assessment or null}|
|check-email|{sender:string,subject:string,text:string,lang:"en" or "ne"}|Same as message|
|check-phone|{phone:string} E.164|{count:number,last:string or null,categories:string[]}|
|detect-media|multipart with image and consent=true|{score:number or null} synthetic score 0–1|
|submit-report|{type,target,category,description,evidence?:string}|{status:"pending"}|
|get-alerts|{}|{alerts:Alert[]} published only|

Assessment = {risk:"low" or "moderate" or "high" or "unknown", explanation:string, category:string}. Flags are stable keys from supabase/functions/_shared/rules.ts. The client computes the same rules offline. Alert contains title, description, severity, category and created_at. Reports use type phone, link, email, message, business or social. Only approved reports enter aggregates. Never send secrets, personal details or live OTPs as examples.

Team integration sequence: contract and UI shell → Android sync and APK → shared rules and Edge APIs → community, QR and image analysis → bilingual recovery and learning → security and device checks → demo.
