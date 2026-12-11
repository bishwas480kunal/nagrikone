create table public.citizen_workspaces (
  key_hash text primary key check (length(key_hash) = 64),
  consent_at timestamptz not null default now()
);
create table public.citizen_drafts (
  owner_hash text not null references public.citizen_workspaces(key_hash) on delete cascade,
  scheme text not null check (scheme in ('pm-kisan', 'pmay-u', 'csss', 'pmuy', 'pm-vishwakarma', 'wb-svmcm', 'bihar-pms', 'od-subhadra', 'mh-postmatric', 'delhi-oap')),
  details_read boolean not null default false,
  documents_ready boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (owner_hash, scheme)
);
alter table public.citizen_workspaces enable row level security;
alter table public.citizen_drafts enable row level security;
revoke all on public.citizen_workspaces, public.citizen_drafts from public, anon, authenticated;
grant select, insert, delete on public.citizen_workspaces to service_role;
grant select, insert, update, delete on public.citizen_drafts to service_role;
