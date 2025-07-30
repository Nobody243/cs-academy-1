"use client";

import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function ThemeToggle() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-900 bg-gray-300 dark:bg-gray-600"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {/* Background track */}
      <span className="sr-only">Toggle theme</span>
      
      {/* Moving circle */}
      <span
        className={`absolute inline-block w-5 h-5 bg-white dark:bg-gray-800 rounded-full shadow-lg transform transition-transform duration-300 ${
          isDark ? 'translate-x-3' : '-translate-x-3'
        }`}
      >
        {/* Icons */}
        <span className="absolute inset-0 flex items-center justify-center">
          {isDark ? (
            <Moon className="w-3 h-3 text-teal-600" />
          ) : (
            <Sun className="w-3 h-3 text-yellow-500" />
          )}
        </span>
      </span>
      
      {/* Static icons on track */}
      <span className="absolute left-1 top-1/2 transform -translate-y-1/2">
        <Sun className="w-3 h-3 text-yellow-400 opacity-60" />
      </span>
      <span className="absolute right-1 top-1/2 transform -translate-y-1/2">
        <Moon className="w-3 h-3 text-blue-400 opacity-60" />
      </span>
    </button>
  );
}
