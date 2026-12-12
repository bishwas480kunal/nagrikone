from pathlib import Path
root=Path(r'C:/Users/kunal/OneDrive/Documents/ChatGPT/HaqSetu')
app=Path(r'C:/Users/kunal/Documents/Codex/2026-12-11/pasted-text-txt-document-pasted-text/outputs/nagrikone')
s='''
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
'''
for p in [root/'PROJECT_STATUS.md',app/'PROJECT_STATUS.md']:
 old=p.read_text(encoding='utf-8-sig')
 old=old.replace('Email auth release neeche padhein. Ab SMTP/sender setup aur real inbox delivery test pending hai; uske baad citizen dashboard par kaam karein.','Latest citizen dashboard checkpoint neeche padhein. SMTP user ke kehne par paused hai. Agla kaam scheme detail experience aur public-use improvements hai.')
 p.write_text(old.rstrip()+'\n'+s,encoding='utf-8')
print('Checkpoint saved; SMTP remains paused.')
