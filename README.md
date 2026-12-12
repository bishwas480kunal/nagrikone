<div align="center">

# NagrikOne

### Making welfare information more accessible, one conversation at a time.

A multilingual, citizen-centric welfare-access prototype built for **Code Relay 5.0**.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Optional-3FCF8E?logo=supabase&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-Optional-4285F4?logo=googlegemini&logoColor=white)
![Status](https://img.shields.io/badge/Status-Hackathon%20Prototype-orange)

[Overview](#overview) · [Features](#key-features) · [Architecture](#system-architecture) · [Getting Started](#getting-started) · [Roadmap](#roadmap)

</div>

---

> [!IMPORTANT]
> NagrikOne is an independent demonstration using fictional records. It is not affiliated with a government service and cannot determine actual eligibility, verify documents, submit applications or authorize benefits. Never provide real personal information.

## Overview

Accessing welfare information can be difficult when citizens face language barriers, unfamiliar procedures and uncertainty about required information. NagrikOne explores how a guided digital experience can make these processes easier to understand.

The prototype combines multilingual assistance, simulated welfare workflows and explicit user consent to demonstrate a more approachable citizen-service experience without connecting to real government systems.

## Key Features

| Feature | Description |
| --- | --- |
| Multilingual assistance | Conversational guidance in English, Hindi, Bengali and Odia. |
| Voice interaction | Optional browser-based speech recognition and spoken responses. |
| AI-assisted intent recognition | Optional Gemini integration for identifying question intent, with predefined application responses. |
| Local fallback | Keyword-based intent matching works without an external AI key. |
| Guided welfare scenarios | Demonstrates information gathering and handling of incomplete or conflicting inputs. |
| Citizen-controlled workflows | Simulated draft and escalation actions require user participation. |
| Officer-view simulation | Demonstrates a staff-facing perspective within the same session. |
| Optional persistence | Supports a dedicated Supabase demo database or temporary in-memory state. |

## Supported Languages

| Language | Native name |
| --- | --- |
| English | English |
| Hindi | हिन्दी |
| Bengali | বাংলা |
| Odia | ଓଡ଼ିଆ |

Voice availability depends on browser capabilities. Translations require further native-speaker review.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Application framework | Next.js 15.5.9 |
| User interface | React 19.1.0 |
| Language | TypeScript 5.9.3 |
| Runtime | Node.js 20.9+ |
| Database (optional) | Supabase / PostgreSQL |
| AI (optional) | Google Gemini |
| Voice | Browser speech recognition and synthesis |
| Testing | Node.js test runner, Playwright Core |

## System Architecture

The following conceptual diagram illustrates the main application boundaries and optional integrations.

```mermaid
flowchart TD
    A[Citizen browser] --> B[Next.js application]
    A -. Optional voice .-> V[Browser speech services]
    B --> C[Server-side application logic]
    C --> D[Intent classification]
    D --> E[Local keyword matching]
    D -. With consent and configuration .-> F[Gemini API]
    E --> G[Predefined responses]
    F --> G
    G --> B
    C --> H[Synthetic workflow state]
    H --> I[In-memory storage]
    H -. Optional .-> J[Supabase database]
```

Gemini is limited to intent classification; it does not execute workflow actions or compose unrestricted answers. The application remains responsible for selecting responses and controlling state changes.

## Repository Structure

```text
nagrikone/
├── docs/                 # Project documentation
├── src/                  # Application source
├── supabase/             # Optional database setup
│   └── setup.sql
├── tests/                # Integration tests
├── .env.example          # Environment configuration template
├── next.config.mjs       # Next.js configuration
├── package.json          # Dependencies and scripts
├── package-lock.json     # Dependency lockfile
├── tsconfig.json         # TypeScript configuration
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20.9 or newer
- npm and Git
- A modern web browser
- Optional: dedicated Supabase demo project and Gemini API key

### 1. Clone and install

```bash
git clone https://github.com/bishwas480kunal/nagrikone.git
cd nagrikone
npm ci
```

### 2. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No external service credentials are required for the basic local demonstration.

### 3. Configure optional integrations

Copy `.env.example` to `.env.local` (on Windows, you can copy the file manually).

```bash
cp .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | URL of the dedicated demo database project |
| `SUPABASE_SECRET_KEY` | Server-only database credential |
| `GEMINI_API_KEY` | Server-only AI service credential |
| `GEMINI_MODEL` | Optional model selection |

For Supabase, review and execute [`supabase/setup.sql`](supabase/setup.sql) in the SQL editor of a dedicated synthetic-data project. This script initializes the demo schema; it is not a migration system. Configure both database variables together.

Keep credentials out of version control and client-side environment variables. Restart the development server after changing configuration.

### 4. Build and test

```bash
npm run build
npm start
```

With the application server running, open another terminal and execute:

```bash
npm test
```

The repository also defines `npm run test:live` for live integration checks. Review its configuration requirements before running it.

## Privacy, Safety and Limitations

- Use fictional information exclusively. The application cannot reliably identify all sensitive inputs.
- External AI classification and microphone use have separate consent requirements. Browser speech services may process audio externally.
- Conversation text and audio are not persisted by the application in its demo database.
- Supabase access is server-side; the demo table is not publicly accessible through RLS policies. A hashed session identifier associates synthetic records with sessions.
- Consent withdrawal removes the current stored record. Persistent demo records otherwise require manual cleanup; automated retention is not implemented.
- Incomplete or contradictory inputs are treated as uncertain, not as grounds for rejecting a citizen.
- The simulated officer interface is not an authenticated government staff portal.
- Real-world deployment would require verified identities, robust authorization, hardened database policies, request protections, validated scheme rules and authorized integrations.

## Roadmap

Potential future improvements (not implemented or promised):

- [ ] Validate translations and improve accessibility through user testing.
- [ ] Expand and validate multilingual intent coverage.
- [ ] Explore offline access and synchronization.
- [ ] Design production-grade citizen and staff authorization.
- [ ] Add automated retention and comprehensive security testing.
- [ ] Evaluate official welfare integrations with appropriate authorization.

## Contributing

Feedback and improvement suggestions are welcome through [GitHub Issues](https://github.com/bishwas480kunal/nagrikone/issues). If proposing changes, keep the synthetic-data boundary intact, avoid committing credentials and include relevant tests.

## License

No license file is currently listed in the repository. Contact the repository owner regarding reuse or distribution permissions.

## Project Credits

**NagrikOne — Code Relay 5.0**  
Repository maintainer: [@bishwas480kunal](https://github.com/bishwas480kunal)

---

<div align="center">

**Technology for more accessible citizen services.**

If you find this prototype useful, consider starring the repository.

</div>

## Public citizen portal

[Open the citizen portal](https://bishwas480kunal.github.io/nagrikone/). Search central and state schemes by state or union territory, topic and keyword in Hindi, English, Bangla or Odia. The status button opens the responsible department’s website. ID numbers, uploaded documents and government credentials belong on that site.

A citizen can explicitly consent to a private preparation workspace. The workspace issues a random 256-bit login key. Keep it privately to reopen drafts on another device. NagrikOne stores the hash, consent time, scheme selections, two checklist flags and update times. Logging out clears the key from memory. Withdrawing consent deletes the workspace and its drafts. Preparation checklists are not official applications or verification results.

The public client is in `public/portal`, the server endpoint is in `supabase/functions/citizen-workspace`, and its database schema is in `supabase/citizen-workspaces.sql`. The public site has no service key. The local Next.js homepage opens the same portal. The synthetic assistant, simulated officer flow and sample records are available locally at `/demo`.

My drafts now supports Supabase email verification, password sign-in and password recovery. Existing username accounts and private login keys remain separate and accessible. Email sessions survive refresh in the same tab; a separate unchecked option enables persistence across browser restarts on private devices. Logout revokes sessions, and withdrawal deletes the email account and its preparation workspace. The Edge Function validates the user and the live server session on every email-authenticated request. Apply `citizen-email-auth.sql` after the existing workspace/login schemas.

Email delivery is **not production-ready yet**: the project still uses Supabase's restricted default mail sender. A custom SMTP provider and authorized sender must be configured before opening public signup/recovery. The production Site URL and exact redirect allowlist are configured. See [email authentication setup](docs/email-auth.md) for release requirements and test limits.

## Citizen preparation dashboard

My drafts shows saved schemes, pending/complete checklist counts, per-draft progress, the next preparation step and official apply/status links in Hindi, English, Bangla and Odia. A completed checklist is self-reported preparation, not verified eligibility or a submitted application. No government status is inferred. The dashboard adds no personal-data fields or backend schema changes.

Browser regression: `node tests/dashboard.e2e.cjs [portal URL]` uses mocked API replies and synthetic drafts, including edit/save, filters, logout, empty state and mobile widths. It does not access real citizen accounts.

SMTP work is currently paused at the user's request. Gmail SMTP rejected authentication with 535; public email delivery is not verified. Do not treat signup success wording as proof of delivery.

## Scheme detail pages

All 10 catalogue schemes have a shareable `#scheme/<id>` route with the existing four-language eligibility summary, official rules/source, application steps, department status link and preparation action. No additional eligibility or benefit claims were added. Exact scheme-specific document lists are not yet verified and are clearly marked as such, with official-source links. Pages work without an account; saving preparation still requires account consent. Tests: `node tests/scheme-details.e2e.cjs [portal URL]`.
