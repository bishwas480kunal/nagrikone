-- Additive change; existing drafts and access policies stay intact.
alter table public.citizen_drafts add column if not exists bookmarked boolean not null default false;
alter table public.citizen_drafts add column if not exists document_checks text[] not null default '{}';
alter table public.citizen_drafts add constraint citizen_document_checks_size check (cardinality(document_checks) <= 20);
