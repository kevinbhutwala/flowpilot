import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: Theme;
  isDark: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const applyThemeToDOM = (isDark: boolean) => {
  if (typeof document !== 'undefined') {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      isDark: false,
      setTheme: (theme: Theme) => {
        const isDark =
          theme === 'dark' ||
          (theme === 'system' &&
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-color-scheme: dark)').matches);

        applyThemeToDOM(isDark);
        set({ theme, isDark });
      },
      toggleTheme: () => {
        const current = get().isDark;
        const next = current ? 'light' : 'dark';
        get().setTheme(next);
      },
    }),
    {
      name: 'flowpilot_theme',
      onRehydrateStorage: () => (state) => {
        if (state) {
          const isDark =
            state.theme === 'dark' ||
            (state.theme === 'system' &&
              typeof window !== 'undefined' &&
              window.matchMedia('(prefers-color-scheme: dark)').matches);
          applyThemeToDOM(isDark);
        }
      },
    }
  )
);
