-- Run only in a dedicated synthetic-demo project. Server-side secret key only.
create table if not exists public.nagrikone_demo_sessions (
 session_hash text primary key check (session_hash ~ '^[0-9a-f]{64}$'),
 state jsonb not null,
 updated_at timestamptz not null default now()
);
alter table public.nagrikone_demo_sessions enable row level security;
revoke all on table public.nagrikone_demo_sessions from anon, authenticated, public;
-- No public policies: the server's secret/service role is the only intended accessor.
grant select, insert, update, delete on table public.nagrikone_demo_sessions to service_role;
