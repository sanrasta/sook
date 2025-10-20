'use client';

import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-8 right-8 z-50 w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:scale-110 transition-all duration-300 group shadow-2xl"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-8 h-8 text-yellow-300 group-hover:rotate-180 transition-transform duration-500" strokeWidth={2} />
      ) : (
        <Moon className="w-8 h-8 text-indigo-600 group-hover:-rotate-12 transition-transform duration-500" strokeWidth={2} />
      )}
    </button>
  );
}

