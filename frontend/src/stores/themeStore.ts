/**
 * Theme Store (Zustand)
 * =======================
 * Why Zustand instead of Context API?
 *
 * 1. PERFORMANCE: Context re-renders ALL consumers when value changes.
 *    Zustand only re-renders components that subscribe to the specific
 *    slice of state they use.
 *
 * 2. SIMPLICITY: No Provider wrappers needed. Just import and use.
 *
 * 3. DEVTOOLS: Zustand has built-in Redux DevTools support.
 *
 * 4. PERSISTENCE: Easy to persist state to localStorage (like we do here
 *    for the theme preference).
 */

import { create } from 'zustand';

type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const getInitialTheme = (): Theme => {
  const stored = localStorage.getItem('finance-rag-theme') as Theme;
  return stored || 'system';
};

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  const isDark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  if (isDark) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};

export const useThemeStore = create<ThemeState>((set) => ({
  theme: getInitialTheme(),
  setTheme: (theme: Theme) => {
    localStorage.setItem('finance-rag-theme', theme);
    applyTheme(theme);
    set({ theme });
  },
}));

// Apply theme on initial load
applyTheme(getInitialTheme());

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  const currentTheme = useThemeStore.getState().theme;
  if (currentTheme === 'system') {
    applyTheme('system');
  }
});
