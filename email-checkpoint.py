from pathlib import Path
import subprocess,zipfile,shutil
cwd=Path(r'C:/Users/kunal/OneDrive/Documents/ChatGPT/HaqSetu')
r=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone-public')
section='''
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
'''
p=cwd/'PROJECT_STATUS.md';s=p.read_text(encoding='utf-8-sig');s=s.replace('Pehle account recovery, session lifecycle aur citizen dashboard par kaam karein.','Email auth release neeche padhein. Ab SMTP/sender setup aur real inbox delivery test pending hai; uske baad citizen dashboard par kaam karein.');p.write_text(s.rstrip()+'\n'+section,encoding='utf-8')
p=r.parent/'nagrikone/PROJECT_STATUS.md';p.write_text(p.read_text(encoding='utf-8-sig').rstrip()+'\n'+section,encoding='utf-8')
zip_path=cwd/'NagrikOne-handoff.zip'
with zipfile.ZipFile(zip_path,'w',zipfile.ZIP_DEFLATED) as z:
 for name in subprocess.check_output(['git','ls-files'],cwd=r,text=True).splitlines():
  if '.env' in name and name!='.env.example':continue
  z.write(r/name,'nagrikone/'+name)
 z.write(cwd/'PROJECT_STATUS.md','PROJECT_STATUS.md')
 for name in ['release-verify.cjs','catalogue-test.cjs','legacy-regression.cjs','email-auth-check.cjs','email-server.cjs']:
  z.write(r.parent.parent/'work'/name,'work/'+name)
shutil.copy2(zip_path,r.parent/'NagrikOne-handoff.zip')
print('Saved both project checkpoints and refreshed secret-free handoff ZIP.')
