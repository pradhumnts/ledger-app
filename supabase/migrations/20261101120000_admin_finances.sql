-- MoneyKit admin P&L ledger. Manual income + expenses (one-time or recurring).
-- Theme purchase income is still read from theme_purchases; this table is for
-- everything else (Play, ads, hosting, tools, …). Service-role access only.
-- Safe to re-run.

create table if not exists public.admin_finance_entries (
  id uuid primary key default gen_random_uuid(),
  kind text not null,
  title text not null,
  amount_paise integer not null,
  entry_date date not null,
  recurring boolean not null default false,
  recurrence text,
  note text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint admin_finance_entries_kind check (kind in ('income', 'expense')),
  constraint admin_finance_entries_amount check (amount_paise > 0),
  constraint admin_finance_entries_title_len check (char_length(trim(title)) between 1 and 120),
  constraint admin_finance_entries_note_len check (char_length(note) <= 500),
  constraint admin_finance_entries_recurrence check (
    (recurring = false and recurrence is null)
    or (recurring = true and recurrence in ('monthly', 'yearly'))
  )
);

create index if not exists admin_finance_entries_kind_date
  on public.admin_finance_entries (kind, entry_date desc);
create index if not exists admin_finance_entries_active_recurring
  on public.admin_finance_entries (active, recurring)
  where recurring = true;

drop trigger if exists admin_finance_entries_set_updated_at on public.admin_finance_entries;
create trigger admin_finance_entries_set_updated_at before update on public.admin_finance_entries
  for each row execute procedure public.set_updated_at();

alter table public.admin_finance_entries enable row level security;
revoke all on table public.admin_finance_entries from anon, authenticated;
grant all on table public.admin_finance_entries to service_role;

comment on table public.admin_finance_entries is
  'Admin-only income and expense ledger for MoneyKit P&L. Service-role access only.';
