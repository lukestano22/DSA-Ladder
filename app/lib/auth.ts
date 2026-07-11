import { supabase } from './supabase';

export async function ensureSession() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) {
    return session;
  }

  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) throw error;

  return data.session;
}

// supabase.auth.getUser() always revalidates against the server over the
// network — unusable on the offline paths (Section 8), which just need
// the id of whoever's already-persisted session this is. getSession()
// reads that from local storage with no network round-trip.
export async function getCurrentUser() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session?.user ?? null;
}
