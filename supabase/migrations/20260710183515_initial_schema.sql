-- Initial schema for the gamified DSA prep app.
-- See build spec Section 4 for the data model this implements.

-- Migrations run as `postgres`, whose default privileges withhold table
-- access from anon/authenticated/service_role until granted explicitly
-- (unlike tables created via the dashboard SQL editor, which run as
-- supabase_admin and get these grants automatically). RLS policies below
-- are the real gatekeeper for row-level access; these grants just make the
-- tables reachable at all, and let service_role (used by the seed script)
-- bypass RLS as intended.
grant usage on schema public to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;

create table patterns (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  order_index int not null,
  description text
);

create table units (
  id uuid primary key default gen_random_uuid(),
  pattern_id uuid references patterns(id) on delete cascade not null,
  name text not null,
  order_index int not null
);

create table lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid references units(id) on delete cascade not null,
  order_index int not null,
  title text not null
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references lessons(id) on delete cascade not null,
  type text not null check (type in ('pattern_recognition', 'complexity', 'fill_blank')),
  order_index int not null,
  prompt text not null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  leetcode_ref text,
  explanation text not null,
  -- for pattern_recognition / complexity (multiple choice):
  options jsonb,
  -- for fill_blank:
  solutions jsonb
);

create table user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_id uuid references lessons(id) on delete cascade not null,
  completed_at timestamptz,
  accuracy numeric,
  unique (user_id, lesson_id)
);

create table user_question_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  question_id uuid references questions(id) on delete cascade not null,
  correct boolean not null,
  attempted_at timestamptz not null default now(),
  next_review_at timestamptz
);

create table user_stats (
  user_id uuid references auth.users(id) on delete cascade primary key,
  current_streak int not null default 0,
  longest_streak int not null default 0,
  last_active_date date,
  total_xp int not null default 0,
  daily_goal_minutes int not null default 10
);

create index units_pattern_id_idx on units (pattern_id);
create index lessons_unit_id_idx on lessons (unit_id);
create index questions_lesson_id_idx on questions (lesson_id);
create index user_progress_user_id_idx on user_progress (user_id);
create index user_question_attempts_user_id_idx on user_question_attempts (user_id);
create index user_question_attempts_next_review_idx on user_question_attempts (user_id, next_review_at);

-- Row level security: content tables are public-read, no client writes.
alter table patterns enable row level security;
alter table units enable row level security;
alter table lessons enable row level security;
alter table questions enable row level security;

create policy "Public read access" on patterns for select using (true);
create policy "Public read access" on units for select using (true);
create policy "Public read access" on lessons for select using (true);
create policy "Public read access" on questions for select using (true);

-- Row level security: user_* tables are private to their owning user.
alter table user_progress enable row level security;
alter table user_question_attempts enable row level security;
alter table user_stats enable row level security;

create policy "Users manage their own progress" on user_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage their own attempts" on user_question_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage their own stats" on user_stats
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Every new auth user (including anonymous sign-ins) gets a stats row so
-- Home/Profile queries never have to special-case a missing row.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_stats (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Skill path view: one row per lesson with pattern/unit context and the
-- current user's progress, ordered the way the Home screen renders nodes.
-- security_invoker means it defers to the RLS policies above for user_progress.
create view view_skill_path_with_progress
with (security_invoker = true) as
with ordered_lessons as (
  select
    l.id as lesson_id,
    l.title as lesson_title,
    l.order_index as lesson_order_index,
    u.id as unit_id,
    u.name as unit_name,
    u.order_index as unit_order_index,
    p.id as pattern_id,
    p.name as pattern_name,
    p.slug as pattern_slug,
    p.order_index as pattern_order_index,
    row_number() over (order by p.order_index, u.order_index, l.order_index) as global_order
  from lessons l
  join units u on u.id = l.unit_id
  join patterns p on p.id = u.pattern_id
),
with_progress as (
  select
    ol.*,
    up.completed_at,
    up.accuracy,
    (up.completed_at is not null) as is_completed
  from ordered_lessons ol
  left join user_progress up
    on up.lesson_id = ol.lesson_id
   and up.user_id = auth.uid()
)
select
  *,
  coalesce(
    bool_and(is_completed) over (
      order by global_order
      rows between unbounded preceding and 1 preceding
    ),
    true
  ) as all_previous_completed
from with_progress
order by global_order;
