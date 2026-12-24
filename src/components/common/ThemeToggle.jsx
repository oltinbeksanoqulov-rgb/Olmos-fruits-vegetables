import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle({ inverted = false, className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle theme"
      className={`p-2 rounded-full transition-all duration-300 ${
        inverted ? 'hover:bg-white/15' : 'hover:bg-black/5 dark:hover:bg-white/10'
      } active:scale-95 ${className}`}
      title={isDark ? "Yorug' rejimga o'tish" : "Tungi rejimga o'tish"}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400 animate-in spin-in-180 duration-300" />
      ) : (
        <Moon className={`w-5 h-5 transition-colors ${inverted ? 'text-emerald-100 hover:text-white' : 'text-gray-700 hover:text-[#075B2A]'}`} />
      )}
    </button>
  );
}
