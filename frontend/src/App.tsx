/**
 * App Component — Root Router Configuration
 * ============================================
 * React Router v6 with nested layouts.
 *
 * Why nested routes with <Outlet />?
 * Instead of rendering the sidebar/navbar on every page, we render them
 * ONCE in AppLayout and use <Outlet /> for the page content. This means:
 * - Layout components don't unmount/remount on navigation (no flicker)
 * - Shared state in the layout (like sidebar open/closed) persists
 * - URL-based routing enables deep linking and browser back/forward
 *
 * Route structure:
 *   /              → Landing page (public)
 *   /login         → Login page (public, Milestone 2)
 *   /register      → Register page (public, Milestone 2)
 *   /dashboard     → Dashboard (authenticated layout)
 *   /transactions  → Transactions (authenticated layout)
 *   ...etc
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AppLayout from './components/layout/AppLayout';

// ─── React Query Client ─────────────────────────────────────────────────────
// React Query manages server state: caching, background refetching, stale
// data handling, and optimistic updates. This replaces manual useState +
// useEffect patterns for API calls.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data is "fresh" for 5 minutes — no refetch during this window
      staleTime: 5 * 60 * 1000,
      // Keep unused data in cache for 10 minutes
      gcTime: 10 * 60 * 1000,
      // Retry failed requests 2 times
      retry: 2,
      // Don't refetch when window regains focus (can be annoying)
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* ─── Public Routes ─────────────────────────────────────────── */}
          <Route path="/" element={<Landing />} />

          {/* Auth pages will be added in Milestone 2 */}
          {/* <Route path="/login" element={<Login />} /> */}
          {/* <Route path="/register" element={<Register />} /> */}

          {/* ─── Authenticated Routes (wrapped in AppLayout) ───────────── */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Placeholder routes — will be populated in later milestones */}
            <Route path="/transactions" element={<PlaceholderPage title="Transactions" milestone={3} />} />
            <Route path="/budgets" element={<PlaceholderPage title="Budgets" milestone={6} />} />
            <Route path="/goals" element={<PlaceholderPage title="Goals" milestone={6} />} />
            <Route path="/subscriptions" element={<PlaceholderPage title="Subscriptions" milestone={6} />} />
            <Route path="/reports" element={<PlaceholderPage title="Reports" milestone={9} />} />
            <Route path="/chat" element={<PlaceholderPage title="AI Chat" milestone={8} />} />
            <Route path="/insights" element={<PlaceholderPage title="AI Insights" milestone={9} />} />
            <Route path="/settings" element={<PlaceholderPage title="Settings" milestone={2} />} />
          </Route>

          {/* ─── Catch-all redirect ────────────────────────────────────── */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>

      {/* ─── Toast Notifications ─────────────────────────────────────────── */}
      <Toaster
        position="top-right"
        toastOptions={{
          className: 'glass-card text-sm',
          duration: 4000,
          style: {
            background: 'var(--color-bg-primary)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)',
          },
        }}
      />
    </QueryClientProvider>
  );
}

/**
 * Placeholder page for routes not yet implemented.
 * Shows which milestone will build this feature.
 */
function PlaceholderPage({ title, milestone }: { title: string; milestone: number }) {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center glass-card p-12 max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🚧</span>
        </div>
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-[var(--color-text-secondary)]">
          This feature will be built in{' '}
          <span className="font-semibold text-brand-600 dark:text-brand-400">
            Milestone {milestone}
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;
