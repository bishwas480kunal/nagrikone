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


## Official scheme information release — 12 December 2026

User paused Unstop submission to prioritize official scheme information. SMTP also remains paused.

Completed: 10 schemes now show benefits, document guidance, exclusions/conditions and application dates in Hindi, English, Bangla and Odia, with field-level official source links. Source review date is explicitly distinct from government update dates. Unknown dates are not described as open. Delhi short eligibility text no longer makes a definitive decision at the disputed income boundary.

Limits: Seven schemes have no confirmed current closing date. PM-KISAN, SVMCM and Bihar PMS have dated-source caveats. Bihar current benefit amounts/income conditions and Maharashtra complete upload checklist remain unresolved. Delhi pension amounts/income boundary and Maharashtra allowance tables conflict across official sources; ask the department/college. Some sources were accessible only as official search-index excerpts. See docs/scheme-source-review.md for evidence provenance and follow-up. Do not call all scheme information fully verified.

Validation: Local 40 scheme/language page checks passed including the four new fields and HTTPS source links, mobile layout, refresh, invalid route, keyboard navigation and login gate. Four-language synthetic mocked dashboard regression passed. No real citizen records accessed.

Files: public/portal/scheme-facts.js, portal.js, catalogue.js, index.html; tests/scheme-details.e2e.cjs; docs/scheme-source-review.md. Working and public copies synced. Main cdf367d; Pages a7de251ad5fd63bf5b3340ac4ac18ecc08cb0d36. Runtime API keys excluded from reports and backup.

Live verification: Pages workflow 48994839128 completed successfully. All 40 scheme/language detail checks passed against the public website, including new source-linked sections. Government external endpoints were not all transaction-tested; no applications submitted.


## Homepage FAQ — 12 December 2026

Added screenshot-inspired FAQ below all discovery schemes, with original question-mark artwork, green styling and five expandable questions. Covers independent guide identity, filters, draft versus application, official status and uncertain information. All text in Hindi, English, Bangla and Odia. Native details/summary supports keyboard operation; responsive stacked mobile layout. No government branding or false affiliation copied.
Local checks passed all four languages at 320/449/1280px, no horizontal overflow, Enter expand/collapse. Visual preview faq-preview.png checked. Public and working copies synced. Main 51ba888; Pages 42b1372bcfef02f717d12f0a58724c7b6ddcedbc. Changed public/portal/faq.js, portal.js, portal.css, index.html. No auth/backend changes.
Live FAQ verified on GitHub Pages: all four languages render five questions and answers expand successfully.

## Footer and information pages — 12 December 2026

Added dark-green footer below homepage FAQ and on other routes. About NagrikOne, Privacy Policy and Help open internal hash pages in Hindi, English, Bangla and Odia. Content describes independent guide scope, draft versus government application, consent/storage/voice providers/withdrawal, and current email delivery limitation. No personal contacts exposed or support service invented. No backend changes.
Local checks passed: 3 pages x 4 languages, links, deep-link refresh, back navigation, single footer, 320/1280px overflow, no browser errors. Changed public/portal/footer.js, portal.js, portal.css, index.html; synced working copy.
Live footer and all three destinations verified. Main cc1f47a; Pages 81f96a22b6703bc11284f83cd063ef08f89909d3.

## Search and navigation redesign — 12 December 2026

Header now contains navigation with active underline/hover treatment. New white search card, refined green hero, desktop two-column scheme cards and mobile single-column layout. Buttons have hover/press transitions with reduced-motion support. Local catalogue-based suggestions support arrow keys, Enter selection and Escape dismissal. Text, state and category edits remain pending until Search or Enter submits; voice controls never submit the form. Clear filters clears inputs and Search applies the change. Suggestions expand in layout so they cannot block controls.
Validation: search-ui.e2e.cjs passed four languages x 320/449/1280 widths, explicit submission, keyboard suggestions, filters, empty results, header position, no overflow/errors. Existing 40 scheme detail checks and mocked dashboard suite passed. Fixed a detail-test navigation race by waiting for the actual page title. Desktop/mobile screenshots visually reviewed. No personal data or backend changes.
Files: public/portal/search-panel.js, portal.js, portal.css, index.html; tests/search-ui.e2e.cjs, scheme-details.e2e.cjs. Working copy synced. Main fc390fa. Deployment verification follows.
Live verified: search-ui suite passed against GitHub Pages in all four languages and three viewport widths. Pages e2f8e8db3fbedf741230afb2b6745d3df058a441. Working tree clean.

## Drafts and tracking redesign — 12 December 2026

My drafts now has a numbered three-step guide, prominent sign-in card, account toolbar, polished counters, two-column desktop draft cards, and primary Continue/Review checklist action. Mobile stacks clearly. Tracking has three steps, no-account-needed intro, explicit official-portal status notice, distinct status-link/department badges and primary external portal buttons. No official verification/status is invented; application references are entered only on department sites.
All new guidance in four languages. Local journey UI checks passed four languages x 320/449/1280 widths, ten external destinations, no reference input. Existing synthetic mocked dashboard tests passed edit/save, filters, logout and empty state. Working copy synced. Main bab5495; Pages cf0c6aa9095b0e8d70a29c018ca22d5dff26200d. Changed journey-copy.js, portal.js, portal.css, index.html and tests/journey-ui.e2e.cjs. SMTP remains paused.
Live verification passed: all journey UI checks and synthetic mocked dashboard regression on GitHub Pages. No real citizen records accessed.

## Account form redesign — 12 December 2026

Email sign-in/signup/reset/resend dialogs now have mode-specific guidance, explicit consent-first instructions, scoped reset-email consent, password visibility toggle, clear primary actions and switches between modes. New-password recovery form also has visibility control. Accessible dialog title added. Responsive form styling handles long text at 320px; opening/switching starts at heading. Delivery notice now honestly says email is unreliable rather than implying confirmed test-address delivery. SMTP not changed.
Local tests: four modes x four languages x 320/449px passed consent gating, mode navigation, visibility, overflow, accessible title and simulated failure messages. Eight auth requests intercepted; no real accounts/emails. Existing mocked dashboard test passed. Files auth-ui-copy.js, portal.js, portal.css, index.html and tests/auth-ui.e2e.cjs synced to working app. Main 1afcff9; Pages 71cad7b3b851ad74a942defe71d390548215ab29. Real verification/reset delivery remains unresolved; do not call email integration fully tested.
