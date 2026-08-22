import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

const getSystemDarkPreference = (): boolean => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
};

const applyThemeToDOM = (theme: ThemeMode) => {
  if (typeof document === 'undefined') return false;

  const isDark =
    theme === 'dark' ||
    (theme === 'system' && getSystemDarkPreference());

  const root = document.documentElement;
  if (isDark) {
    root.classList.add('dark');
    root.classList.remove('light');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.classList.add('light');
    root.style.colorScheme = 'light';
  }

  return isDark;
};

// Initial sync
if (typeof window !== 'undefined') {
  try {
    const saved = localStorage.getItem('flowpilot_theme');
    if (saved) {
      const parsed = JSON.parse(saved);
      const theme = parsed?.state?.theme || 'dark';
      applyThemeToDOM(theme);
    } else {
      applyThemeToDOM('dark');
    }
  } catch {
    applyThemeToDOM('dark');
  }

  // Listen to system theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      const current = useThemeStore.getState();
      if (current.theme === 'system') {
        const isDark = applyThemeToDOM('system');
        useThemeStore.setState({ isDark });
      }
    });
  }
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      isDark: true,
      setTheme: (theme: ThemeMode) => {
        const isDark = applyThemeToDOM(theme);
        set({ theme, isDark });
      },
      toggleTheme: () => {
        const current = get().isDark;
        const next: ThemeMode = current ? 'light' : 'dark';
        get().setTheme(next);
      },
    }),
    {
      name: 'flowpilot_theme',
      onRehydrateStorage: () => (state) => {
        if (state) {
          const isDark = applyThemeToDOM(state.theme);
          state.isDark = isDark;
        }
      },
    }
  )
);

