-- Tracks whether a user has finished the onboarding flow (Section 5.5),
-- so the app knows whether to show it on the next launch.
alter table user_stats
  add column onboarding_completed boolean not null default false;
