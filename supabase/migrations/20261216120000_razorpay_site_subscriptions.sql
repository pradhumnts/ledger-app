-- Website plans bought on the web through Razorpay Subscriptions share
-- site_subscriptions with Play and Apple. purchase_token is
-- 'razorpay:' || subscription_id. Safe to re-run.

alter table public.site_subscriptions
  drop constraint if exists site_subscriptions_provider_check;

alter table public.site_subscriptions
  add constraint site_subscriptions_provider_check
  check (provider in ('play', 'apple', 'razorpay'));

comment on table public.site_subscriptions is
  'Website subscriptions from Google Play, the App Store, or Razorpay (web). Service-role access only.';
