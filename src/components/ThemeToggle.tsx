import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { applyTheme } from '@/lib/easterEggs';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const syncFromDom = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = stored === 'dark' || (!stored && prefersDark);
    document.documentElement.classList.toggle('dark', shouldBeDark);
    setIsDark(shouldBeDark);

    const onThemeChange = (e: Event) => {
      const custom = e as CustomEvent<'light' | 'dark'>;
      setIsDark(custom.detail === 'dark');
    };

    window.addEventListener('irfan-theme-change', onThemeChange);
    window.addEventListener('storage', syncFromDom);
    return () => {
      window.removeEventListener('irfan-theme-change', onThemeChange);
      window.removeEventListener('storage', syncFromDom);
    };
  }, []);

  const toggleTheme = () => {
    applyTheme(isDark ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="brutal-btn p-2 bg-surface text-foreground hover:bg-cobalt hover:text-white cursor-pointer"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};

export default ThemeToggle;
