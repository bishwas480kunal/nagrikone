# Favourites and document preparation

Use Save favourite on a scheme card or detail page. Sign in and grant workspace consent first. Favourites are stored with the account; My drafts > Show drafts > Favourites filters them. Removing a favourite keeps the checklist and its progress.

Open Continue/Review checklist, tick the document groups you have prepared, then Save checklist. No document files, Aadhaar numbers or bank numbers are collected. Ticks are self-reported preparation and never government verification. The existing Documents ready flag remains an explicit user statement, separate from the count: conditional items can be inapplicable. Exact scheme source wording and links appear above the ticks. Maharashtra's unconfirmed list intentionally has no invented items.

API additions: bookmark {scheme, bookmarked:boolean}; save optionally accepts document_checks:string[]. List returns bookmarked and document_checks. Scheme-specific allowlists reject unknown/duplicate document IDs. Omitted document_checks preserves older clients' saved items. Existing auth/session ownership, RLS and withdrawal cascade remain in force.

Database change: supabase/citizen-preparation.sql. Apply before deploying the citizen-workspace function (include document-ids.json), then publish portal files. Keep documentIds in preparation.js and backend JSON in sync. Existing records default to no favourite and an empty checklist.

Validation: mocked browser tests cover four languages at 320/449px, login gate, bookmark intent, favourite filter, tick save/reopen, unbookmark preserving progress and logout privacy. Real Edge Function synthetic workspace tests passed write/read, cross-workspace isolation, invalid input rejection, older payload compatibility, withdrawal access revocation and cascade deletion. All synthetic workspace/draft rows removed after testing. No real citizen records used.

Security review: service-owned workspace tables intentionally retain RLS without client policies (direct client privileges revoked). Existing advisory: [leaked-password protection is disabled](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection); this change does not modify Auth protection settings.

