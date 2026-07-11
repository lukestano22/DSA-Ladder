import { replaceCachedContent } from './db';
import { supabase } from './supabase';

// Fetches the full content set (small, changes infrequently — Section 8)
// and replaces the local cache. Called on app boot and doesn't block
// rendering; content screens read from the cache and just pick up
// whatever this last wrote.
export async function syncContent(): Promise<void> {
  const [patterns, units, lessons, questions] = await Promise.all([
    supabase.from('patterns').select('*'),
    supabase.from('units').select('*'),
    supabase.from('lessons').select('*'),
    supabase.from('questions').select('*'),
  ]);

  if (patterns.error) throw patterns.error;
  if (units.error) throw units.error;
  if (lessons.error) throw lessons.error;
  if (questions.error) throw questions.error;

  replaceCachedContent({
    patterns: patterns.data,
    units: units.data,
    lessons: lessons.data,
    questions: questions.data,
  });
}
