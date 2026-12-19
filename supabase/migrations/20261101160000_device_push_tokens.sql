-- Expo / FCM device push tokens for the Play shop app (admin campaigns).
-- Separate from web `push_subscriptions` (VAPID / PWA reminders).

create table if not exists public.device_push_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  token text not null,
  platform text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint device_push_tokens_token_len check (char_length(token) between 16 and 512),
  constraint device_push_tokens_platform_len check (char_length(platform) <= 20)
);

create unique index if not exists device_push_tokens_token_uidx
  on public.device_push_tokens (token);

create index if not exists device_push_tokens_user_idx
  on public.device_push_tokens (user_id);

drop trigger if exists device_push_tokens_set_updated_at on public.device_push_tokens;
create trigger device_push_tokens_set_updated_at
before update on public.device_push_tokens
for each row execute procedure public.set_updated_at();

alter table public.device_push_tokens enable row level security;

drop policy if exists "device_push_tokens_own" on public.device_push_tokens;
create policy "device_push_tokens_own" on public.device_push_tokens
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
