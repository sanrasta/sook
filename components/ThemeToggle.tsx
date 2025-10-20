'use client';

import { useTheme } from '@/contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-8 right-8 z-50 group"
      aria-label="Toggle theme"
    >
      {/* Toggle switch container */}
      <div className={`relative w-14 h-7 rounded-full backdrop-blur-md border transition-all duration-300 ${
        theme === 'dark' 
          ? 'bg-white/10 border-white/20' 
          : 'bg-gray-200/80 border-gray-300/50'
      }`}>
        {/* Sliding circle */}
        <div className={`absolute top-0.5 w-6 h-6 rounded-full transition-all duration-300 shadow-lg ${
          theme === 'dark' 
            ? 'left-0.5 bg-gradient-to-br from-[#47C0B6] to-[#3BA99F]' 
            : 'left-[1.875rem] bg-gradient-to-br from-[#EC4899] to-[#A855F7]'
        }`}></div>
      </div>
    </button>
  );
}

