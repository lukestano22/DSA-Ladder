import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

import { patterns } from './content';

const supabaseUrl = process.env.SUPABASE_URL ?? 'http://127.0.0.1:54321';
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!serviceRoleKey) {
  throw new Error(
    'Missing SUPABASE_SERVICE_ROLE_KEY. Run `npx supabase status` to find the local service_role key and export it, e.g.\n' +
      '  SUPABASE_SERVICE_ROLE_KEY=... npm run seed'
  );
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
});

async function seed() {
  for (const pattern of patterns) {
    console.log(`Seeding pattern: ${pattern.name}`);

    // Idempotent re-seeding: wipe this pattern (cascades to units/lessons/questions).
    await supabase.from('patterns').delete().eq('slug', pattern.slug);

    const { data: patternRow, error: patternError } = await supabase
      .from('patterns')
      .insert({
        slug: pattern.slug,
        name: pattern.name,
        track: pattern.track,
        order_index: pattern.orderIndex,
        description: pattern.description,
      })
      .select()
      .single();
    if (patternError) throw patternError;

    for (const unit of pattern.units) {
      const { data: unitRow, error: unitError } = await supabase
        .from('units')
        .insert({
          pattern_id: patternRow.id,
          name: unit.name,
          order_index: unit.orderIndex,
        })
        .select()
        .single();
      if (unitError) throw unitError;

      for (const lesson of unit.lessons) {
        const { data: lessonRow, error: lessonError } = await supabase
          .from('lessons')
          .insert({
            unit_id: unitRow.id,
            order_index: lesson.orderIndex,
            kind: lesson.kind,
            title: lesson.title,
          })
          .select()
          .single();
        if (lessonError) throw lessonError;

        const questionRows = lesson.questions.map((question) => ({
          lesson_id: lessonRow.id,
          type: question.type,
          order_index: question.orderIndex,
          prompt: question.prompt,
          difficulty: question.difficulty,
          leetcode_ref: question.leetcodeRef,
          explanation: question.explanation,
          options: question.options,
          solutions: question.solutions,
          diagram: question.diagram ?? null,
        }));

        const { error: questionsError } = await supabase.from('questions').insert(questionRows);
        if (questionsError) throw questionsError;

        console.log(`  Lesson "${lesson.title}": ${questionRows.length} questions`);
      }
    }
  }

  console.log('Seed complete.');
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
