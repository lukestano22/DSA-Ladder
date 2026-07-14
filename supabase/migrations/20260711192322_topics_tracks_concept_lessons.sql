-- Free-choice topic navigation, DSA/OS track separation, and interactive
-- concept lessons before each topic's quiz.

alter table patterns add column track text;

update patterns set track = 'os'
  where slug in ('os-processes-memory', 'os-concurrency-scheduling');
update patterns set track = 'dsa' where track is null;

alter table patterns alter column track set not null;
alter table patterns add constraint patterns_track_check check (track in ('dsa', 'os'));

-- order_index was a single global 1-11 sequence across every pattern; now
-- that topics are freely choosable, it only needs to sort each track's own
-- topic list, so it's renumbered per-track.
update patterns set order_index = ordinal from (
  select slug, row_number() over (order by order_index) as ordinal
  from patterns
  where track = 'dsa'
) as dsa_order
where patterns.slug = dsa_order.slug;

update patterns set order_index = ordinal from (
  select slug, row_number() over (order by order_index) as ordinal
  from patterns
  where track = 'os'
) as os_order
where patterns.slug = os_order.slug;

alter table lessons add column kind text not null default 'quiz';
alter table lessons add constraint lessons_kind_check check (kind in ('concept', 'quiz'));

alter table questions drop constraint questions_type_check;
alter table questions add constraint questions_type_check
  check (type in ('pattern_recognition', 'complexity', 'fill_blank', 'concept_slide'));

-- Only populated for concept_slide rows: { kind: 'array_pointers' | 'linked_list', ...params }
alter table questions add column diagram jsonb;

-- Recreated (rather than altered) since the new pattern/lesson columns
-- don't fit Postgres's "append only" rule for CREATE OR REPLACE VIEW.
drop view view_skill_path_with_progress;

create view view_skill_path_with_progress
with (security_invoker = true) as
with ordered_lessons as (
  select
    l.id as lesson_id,
    l.title as lesson_title,
    l.order_index as lesson_order_index,
    l.kind as lesson_kind,
    u.id as unit_id,
    u.name as unit_name,
    u.order_index as unit_order_index,
    p.id as pattern_id,
    p.name as pattern_name,
    p.slug as pattern_slug,
    p.order_index as pattern_order_index,
    p.track as pattern_track,
    p.description as pattern_description,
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
