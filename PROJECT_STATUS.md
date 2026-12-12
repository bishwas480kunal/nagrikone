# NagrikOne | Resume checkpoint · 12 December 2026

## Jab user “start” likhe

Pehle yeh checkpoint padhein. User ne Unstop submission defer ki hai. Active priority NagrikOne ko market-ready banana hai. Latest citizen dashboard checkpoint neeche padhein. SMTP user ke kehne par paused hai. Agla kaam scheme detail experience aur public-use improvements hai. Unstop login ya submission user ke dobara kehne tak resume na karein. Purane tests ya team details dobara mat poochhein.

## Latest verified state

- Live portal: https://bishwas480kunal.github.io/nagrikone/ | Drafts: https://bishwas480kunal.github.io/nagrikone/#drafts
- Public source: https://github.com/bishwas480kunal/nagrikone — main commit `7c37d1bae228d46b913c966c2990285c367cb25c`. Pages commit `fce6370d487cc17943582ea3e62efef753a2a7e0`. Handoff par live page aur remote references verify hue.
- Hindi, English, Bangla aur Odia mein 10 schemes, state/UT aur category filters, eligibility aur department ke apply/status links hain. Official application status department ke portal par milta hai.
- Mere Drafts mein username/password se signup aur sign-in live hain. Consent ke baad fields khulti hain. Purani workspace key ka option bhi hai. Password recovery abhi pending hai.
- Latest live browser test: signup, save, logout aur session revoke, galat password, fresh browser mein sign-in, saved draft restore aur withdrawal ke baad deletion pass. Mobile header mein supplied artwork ka logo load hua.
- Marked footer hata hai. Read-aloud mein play/pause/resume/stop controls verify hue; latest playback test simulated browser speech ke saath tha.
- Public frontend GitHub Pages par hai, private workspace API Supabase Edge Function par hai. Local Next.js ka /demo route synthetic journey, simulated officer aur Gemini assistant ke liye hai.

## Submission

Official page: https://unstop.com/hackathons/code-relay-50-indian-institute-of-technology-iit-bhubaneswar-1810370

Deck, Agent Card aur demo video pehle ke synthetic prototype ko dikhate hain. Upload se pehle dekh lein ki pitch mein public portal aur naye account flow ka zikr chahiye ya nahi. Team details pehle hi documents mein hain. Private deck sirf organizer ke submission mein use karein. Unstop submission ka confirmation abhi pending hai.

## Files

- Working app aur private runtime config: `C:\Users\kunal\Documents\Codex\2026-12-11\pasted-text-txt-document-pasted-text\outputs\nagrikone`
- Git checkout: `C:\Users\kunal\Documents\Codex\2026-12-11\pasted-text-txt-document-pasted-text\outputs\nagrikone-public`
- Submission files: `C:\Users\kunal\Documents\Codex\2026-12-11\pasted-text-txt-document-pasted-text\outputs\nagrikone\submission` — NagrikOne-Pitch.pdf, NagrikOne-Pitch.pptx, AgentCard_Code Heist.pdf, NagrikOne-Demo.webm.
- Test scripts: `C:\Users\kunal\Documents\Codex\2026-12-11\pasted-text-txt-document-pasted-text\work` — account-check.cjs, catalogue-test.cjs, release-verify.cjs, portal-check.cjs. Inmein kuch checks synthetic test workspaces banate aur mitate hain; live tests sirf zaroorat par chalayein.
- Latest portable source backup: `C:\Users\kunal\OneDrive\Documents\ChatGPT\HaqSetu\NagrikOne-handoff.zip`. ZIP mein source, handoff aur verification scripts hain. Runtime secrets aur private submission files apne existing local folders mein hain.

## Local run

Working app folder mein `npm run build` phir `npm start -- --port 3111 --hostname 127.0.0.1` chalayein. Public portal dekhne ke liye local server ki zaroorat nahi hai.

## Active priority change · 12 December 2026

User instruction: Pehle market-ready website taiyaar karni hai, phir submission. User ke dobara kehne tak Unstop submission resume na karein.

Initial code audit confirmed:
- Username/password signup works, but account recovery is absent.
- Session is kept only in browser memory, so refreshing requires another login.
- Saved drafts currently contain only scheme selection and two preparation checklist flags.
- Public directory has 10 entries with official links; automatic government verification/status integration is absent.
- Gemini assistant and simulated officer workflow remain in the local synthetic demo.
- Next implementation decision: verified email login/recovery versus mobile OTP. Mobile OTP needs an SMS provider and its running-cost choice.

Production work still needed: account recovery and session lifecycle, citizen dashboard and useful saved preparation steps, maintained scheme catalogue, mobile accessibility review, failure handling and operational monitoring. Do not describe the current portal as fully market-ready.

## Email authentication release · 12 December 2026

Active direction: Market-ready website first. Unstop submission stays deferred.

Implemented and deployed:
- Supabase email signup/verification, email/password sign-in, resend verification and password reset UI in Hindi, English, Bangla and Odia.
- Explicit consent gates email/password fields. Password confirmation is required for signup/reset.
- Refresh restores email login in the same tab. Optional unchecked private-device checkbox persists login across browser restarts. Passwords are never stored by the portal.
- Reset signs out sessions; old password stops working. Backend checks verified user AND live auth session on every private request.
- Withdrawal deletes the email account and cascades deletion to workspace/drafts. Old access tokens are rejected.
- Existing username/key accounts remain separate and accessible. New legacy signup/key-create APIs now return 410 so new accounts require email verification. Automatic old-draft migration is not implemented.
- Supabase Site URL and exact redirect allowlist are set to the public GitHub Pages URL and verified by reading the dashboard.
- Public mail setup notice is visible in signup/reset/resend forms; do not claim production email delivery is available.

Deployment:
- Live: https://bishwas480kunal.github.io/nagrikone/#drafts
- Main: 2716afb; Pages: 382720c596bb559141ca235ef96a95cebb358c7f.
- Pages workflow 48939217401 build/deploy/report jobs succeeded. Live release assets returned HTTP 200.
- citizen-workspace Edge Function version 5 active. SQL helper added with service-role-only access and limited auth-column SELECT grants; no anonymous or authenticated table access.

Tests completed:
- Live synthetic account: unverified sign-in denied, real verification token accepted, consent required before workspace creation, draft save/read, forged token denied, refresh token works.
- Browser: consent-gated inputs, email login, tab-only refresh restore, opt-in local persistence, second-tab restore, logout clears session and old token denied.
- Recovery: actual admin-generated test recovery token, password update, old password denied, new password accepted.
- Withdrawal: account deletion, draft cascade and stale-token denial.
- All four language signup forms at 449px, no horizontal overflow or browser exceptions.
- Existing legacy username account signin/save/read regression passed using a disposable fixture.
- Catalogue/voice regression: 10 scheme links and eligibility texts, filters and playback transitions pass in all four languages (speech API simulated).
- Next build passed. Legacy integration suite 4/4 passed after starting the required local server. First attempt had ECONNREFUSED because the server was not running; fixed by starting it.
- Auth security advisors: only informational RLS-without-policy findings on deliberately service-role-only tables; no warning/error reported.
- Tracked public files scanned against configured server secrets; no matches.
- All created auth test accounts were cleaned up. No real citizen data was used.

Important limitation / next step:
- Tests used Auth admin-generated verification/recovery links for synthetic accounts. SMTP inbox delivery has NOT been tested.
- Dashboard confirmed custom SMTP is disabled. Default Supabase mail service is restricted to project-team recipients, not public production use.
- User confirmed they have NO SMTP provider setup and NO domain, only GitHub Pages; they want help setting this up.
- Next: choose an authorized sender/provider and, for a branded production sender, a domain controlled by the user; configure DNS/SMTP securely, then send verification/reset emails to a specifically authorized test recipient and verify inbox delivery. Do not purchase anything or invent domain ownership. Never ask for passwords/API keys in chat.
- Keep email confirmation enabled. Do not re-enable new legacy signup as a workaround.

Files:
- Public/working app: public/portal/email-auth.js, email-copy.js, portal.js, copy.js, index.html, vendor/supabase-2.89.0.js and license.
- Backend: supabase/citizen-email-auth.sql and supabase/functions/citizen-workspace/index.ts.
- Setup/limits: docs/email-auth.md. Public README updated.
- Reproducible test: tests/email-auth.e2e.cjs. Run from working app with RUN_LIVE_AUTH_TESTS=1 and local .env.local. Optional first argument is portal URL. No test emails sent to real people.
- Working/public code copies synced for changed implementation files. Source committed and pushed. Runtime secrets remain only in private .env.local.

## Active checkpoint · citizen dashboard · 12 December 2026

User explicitly paused SMTP troubleshooting and asked to continue other website work. Do not restart SMTP prompts until asked. Hackathon submission stays paused.

SMTP status correction: Custom Gmail SMTP was configured by the user. Recent recovery requests failed with Gmail 535 (SMTP username/password rejected). Public mail delivery is NOT verified. No credentials or personal email addresses belong in this report. The user account lookup was scoped to their explicit consent; do not repeat or expand it without need.

Completed next implementation:
- My drafts now has saved/pending/complete counters, a preparation filter and 0/2, 1/2 or 2/2 progress per scheme.
- Each card shows completed/pending steps, the next preparation action, continue/review checklist buttons, official apply/status links and last-save time.
- Empty dashboard has a first-scheme action; signed-out users get a short usage guide and a status-tracking link.
- All new copy supports Hindi, English, Bangla and Odia.
- Checklist completion is explicitly self-reported preparation, never government eligibility/verification/submission. Real official status stays on the department portal.
- No new personal fields, no backend schema changes, no SMTP actions in this task.

Tests: tests/dashboard.e2e.cjs passed using mocked API and synthetic drafts: four languages, progress/counts, filters, edit/save updates, official links, logout clears drafts, empty state, 449px and 320px widths. Existing catalogue/voice regression passed for all 10 schemes and four languages (speech simulated). No real citizen record was used in dashboard tests.

Code synced to working app and public checkout; main commit d17737f. Changed files: public/portal/dashboard-copy.js, portal.js, portal.css, index.html; tests/dashboard.e2e.cjs; public README.

Next useful work after dashboard release: scheme detail pages with clearer official eligibility/document guidance and scheme-source maintenance, then mobile/accessibility and failure-message improvements. Government integrations and public email delivery remain outstanding; current site is not fully market-ready.

Live dashboard release verified: Pages commit 5e3af97e68d88c6de267e1981672667b715e137d; latest main d9ee48b (test navigation improvement). Live HTML/JS/locales HTTP 200 and full dashboard browser suite passed on GitHub Pages with synthetic mocked API. Initial page-load timeout resolved by waiting for DOM readiness. SMTP remains paused.


## Scheme detail release · 12 December 2026

SMTP and submission remain paused. Completed shareable #scheme/<id> pages for all 10 catalogue entries in Hindi, English, Bangla and Odia. Pages show existing eligibility summaries, official source/rules, general application steps, department status links, document-list uncertainty, privacy guidance, copy-link and draft preparation actions. No new eligibility rules or document requirements were invented. Exact scheme-specific document lists remain a future official-source research task.

Local tests passed: 10 pages x 4 languages, source/apply URL consistency, mobile layout, deep-link refresh, unknown ID fallback, keyboard navigation, login/consent gate. Dashboard mocked regression passed. No real citizen data accessed. Files: detail-copy.js, portal.js, index.html, tests/scheme-details.e2e.cjs, README. Source synced to working app. Main ad25eba; Pages b3e682e5cdfc324345d4c96dacb41b182c586f4f.

Next: verify and maintain scheme-specific documents/benefit details from official sources; improve error messages/accessibility. Do not restart SMTP troubleshooting without user instruction. Site still lacks verified government status integration and operational public email delivery.

Live verification: GitHub Pages workflow 48986894306 completed successfully; all 40 scheme/language detail-page checks passed against the public site. No real accounts or records accessed.

