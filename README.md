# HaqSetu AI — Synthetic demo

A Next.js welfare-access prototype. **Synthetic data only. Not a government service.** No actual eligibility, document verification, officer notification, approval or submission. Do not enter real personal details.

## Start

Requires Node.js 20.9 or newer. Run `npm install`, then `npm run dev`, and open http://localhost:3000. For production build run `npm run build` and `npm start`. With the server running, `npm test` runs integration checks.

## Multilingual assistant and voice

Select AI assistant and choose Hindi, English, Bengali or Odia. The assistant returns a vetted response for each detected intent; it never carries out an action. Without a Gemini key or explicit external AI consent, basic local keyword matching runs and may miss paraphrases. Unknown questions remain unknown. With `GEMINI_API_KEY` configured and separate consent enabled, the server sends the question to Gemini for intent classification only; the model cannot call tools or generate the final answer. Model errors fall back to local matching, indicated in the UI. Text is not saved to the demo database. No detector reliably catches all personal data: do not enter or speak personal information.

Browser speech recognition is optional and requires a separate opt-in and browser microphone permission. Depending on the browser, audio may be sent to the browser provider for recognition. Recognition availability and language coverage vary. The transcript stays editable and is not submitted until the user presses Ask. Read-aloud uses browser text-to-speech and available voices.

## Optional Supabase

Use a dedicated synthetic-demo Supabase project. In its SQL editor run `supabase/setup.sql`, review the table and RLS, then copy `.env.example` to `.env.local` and set `SUPABASE_URL` and `SUPABASE_SECRET_KEY`. Use the secret/service key **only on the server**, never in a `NEXT_PUBLIC_` variable or browser. The demo backend uses the secret to access a locked table with no public RLS policies. A random HttpOnly session cookie is hashed before use as the record key. Only synthetic state and events are stored; chat text and audio are not stored by this app. Without both variables, in-memory mode is used; incomplete configuration and database failures fail closed. Withdraw consent to delete the current record. Supabase mode persists until withdrawal or manual cleanup; there is no automated retention job. Do not use this demo for real citizens. `supabase/setup.sql` is a setup script, not a migration.

Set `GEMINI_API_KEY` and optionally `GEMINI_MODEL` in `.env.local` for model classification. It remains server-side. Verify provider data handling before use. No keys are committed.

## Safety and scope

Missing/conflicting information returns unknown rather than rejection. A complete scenario is not a real eligibility determination. Draft creation and escalation require a citizen action. No actual submission or decision is implemented. The officer view is a same-session simulation, not authenticated staff access. This is not production authentication; server secret access bypasses RLS, so a real deployment needs verified identities, per-user authorization, hardened RLS, staff access controls, CSRF/rate limits, retention/deletion, official scheme rules and authorized government integrations. Offline sync is not implemented. Browser voice and LLM processing may involve third parties after consent. Translations need native-speaker validation.
