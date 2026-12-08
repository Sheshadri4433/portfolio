import { createContext, useContext, useEffect, useState } from 'react';

export const THEMES = [
  {
    id: 'minimal-light',
    name: 'Minimal Light',
    shortLabel: 'Light',
    description: 'Clean white surfaces & soft shadows',
    swatches: ['#F8FAFC', '#2563EB', '#0F172A'],
  },
  {
    id: 'midnight-dark',
    name: 'Midnight Dark',
    shortLabel: 'Midnight',
    description: 'Deep navy canvas with electric blue accents',
    swatches: ['#070B16', '#38BDF8', '#818CF8'],
  },
  {
    id: 'cyberpunk-neon',
    name: 'Cyberpunk Neon',
    shortLabel: 'Cyberpunk',
    description: 'Pitch black with glowing pink & cyan',
    swatches: ['#05050A', '#00F0FF', '#FF2A85'],
  },
  {
    id: 'anime-sunset',
    name: 'Anime Sunset',
    shortLabel: 'Sunset',
    description: 'Pink almond blossom trees, petals & sunset sky',
    swatches: ['#FFF3EA', '#E03E73', '#FF875E'],
  },
  {
    id: 'space-galaxy',
    name: 'Space Galaxy',
    shortLabel: 'Galaxy',
    description: 'Deep cosmos starfield with parallax',
    swatches: ['#04030E', '#A78BFA', '#2DD4BF'],
  },
  {
    id: 'nature',
    name: 'Nature',
    shortLabel: 'Nature',
    description: 'Calm sage greens & warm earthy tones',
    swatches: ['#F2F6EF', '#2D6A4F', '#B6683C'],
  },
];

const STORAGE_KEY = 'sheshadri-portfolio-theme';
const DEFAULT_THEME = 'midnight-dark';

const ThemeContext = createContext({
  theme: DEFAULT_THEME,
  setTheme: () => {},
  currentThemeMeta: THEMES[1],
});

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage restrictions
    }
    return DEFAULT_THEME;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const setTheme = (nextTheme) => {
    if (THEMES.some((t) => t.id === nextTheme)) {
      setThemeState(nextTheme);
    }
  };

  const currentThemeMeta = THEMES.find((t) => t.id === theme) || THEMES[1];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, currentThemeMeta }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
