import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    // Default 'online' networkMode pauses queries/mutations whenever the
    // browser/device reports offline — including ones (like our cache
    // reads) that never touch the network at all. Connectivity handling
    // here is deliberately ours (SQLite cache reads, the pending_attempts
    // queue), not React Query's, so every query/mutation should always
    // just run.
    queries: {
      staleTime: 1000 * 60,
      retry: 2,
      networkMode: 'always',
    },
    mutations: {
      networkMode: 'always',
    },
  },
});
