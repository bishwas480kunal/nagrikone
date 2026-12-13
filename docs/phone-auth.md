# Phone OTP login

The former key-login entry is replaced with Login with phone number in all four languages. Existing legacy username accounts remain accessible. Phone accounts do not automatically inherit key/email workspaces.

Phone login supports Indian +91 mobile numbers. Explicit consent gates input. Supabase handles SMS OTP requests and verification; no OTP or phone is stored in application browser storage. Auth sessions use the existing remember-device behavior. Resend has a 60-second UI guard, in addition to Supabase rate limits. Verification must return a valid session before opening the workspace.

The UI checks public Auth settings first and disables phone collection if phone auth is disabled or phone autoconfirm is on. SMS provider errors never claim successful delivery. The Edge Function validates the user with Auth; workspace lookup requires confirmed email or phone and a live matching auth session. SQL remains service-role-only.

Deployment requires configuring Phone provider in Supabase Auth with the owner's Twilio credentials, keeping phone confirmation required, using 6-digit OTPs, and reviewing SMS rate limits/CAPTCHA and provider delivery requirements before public launch. No SMS provider secrets belong in the website or repository.

Test status: four-language 320/449px UI tests use mocked SMS/auth. Transactional database test covers unverified rejection, verified phone access, other-user session rejection, expired session rejection; fixtures rolled back. Actual SMS delivery and physical phone login remain pending provider configuration. Phone auth was disabled at implementation time.

Official setup: https://supabase.com/docs/guides/auth/phone-login?showSmsProvider=Twilio
