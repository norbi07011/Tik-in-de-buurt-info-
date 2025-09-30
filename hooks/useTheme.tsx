import { useState, useEffect, createContext, useContext } from 'react';
import React from 'react';

/**
 * 🌙 Advanced Dark Mode Context with System Preference Detection
 * Provides comprehensive theme management for 10/10 Visual Appeal
 */

type Theme = 'light' | 'dark' | 'system';
type ResolvedTheme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  systemTheme: ResolvedTheme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = 'system',
  storageKey = 'tik-theme'
}) => {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>('light');
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('light');

  // 🔍 Detect system theme preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const updateSystemTheme = () => {
      const newSystemTheme = mediaQuery.matches ? 'dark' : 'light';
      setSystemTheme(newSystemTheme);
    };

    updateSystemTheme();
    mediaQuery.addEventListener('change', updateSystemTheme);

    return () => mediaQuery.removeEventListener('change', updateSystemTheme);
  }, []);

  // 💾 Load theme from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey) as Theme;
      if (stored && ['light', 'dark', 'system'].includes(stored)) {
        setThemeState(stored);
      }
    } catch (error) {
      console.warn('Failed to load theme from localStorage:', error);
    }
  }, [storageKey]);

  // 🎨 Update resolved theme
  useEffect(() => {
    const newResolvedTheme = theme === 'system' ? systemTheme : theme;
    setResolvedTheme(newResolvedTheme);

    // Apply theme to document
    document.documentElement.setAttribute('data-theme', newResolvedTheme);
    document.documentElement.classList.toggle('dark', newResolvedTheme === 'dark');
  }, [theme, systemTheme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(storageKey, newTheme);
    } catch (error) {
      console.warn('Failed to save theme to localStorage:', error);
    }
  };

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
        toggleTheme,
        systemTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * 🎨 Theme-aware CSS Variables Generator
 */
export const getThemeStyles = (theme: ResolvedTheme) => {
  const lightTheme = {
    '--bg-primary': 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    '--bg-secondary': '#ffffff',
    '--bg-glass': 'rgba(255, 255, 255, 0.1)',
    '--text-primary': '#1a202c',
    '--text-secondary': '#4a5568',
    '--text-muted': '#718096',
    '--border-color': '#e2e8f0',
    '--shadow-color': 'rgba(0, 0, 0, 0.1)',
    '--gradient-primary': 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #ec4899 100%)',
  };

  const darkTheme = {
    '--bg-primary': 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    '--bg-secondary': '#1e293b',
    '--bg-glass': 'rgba(0, 0, 0, 0.2)',
    '--text-primary': '#f1f5f9',
    '--text-secondary': '#cbd5e1',
    '--text-muted': '#94a3b8',
    '--border-color': '#334155',
    '--shadow-color': 'rgba(0, 0, 0, 0.3)',
    '--gradient-primary': 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #ec4899 100%)',
  };

  return theme === 'dark' ? darkTheme : lightTheme;
};

/**
 * 🌙 Theme Toggle Button Component
 */
interface ThemeToggleProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ 
  className = '', 
  size = 'md' 
}) => {
  const { theme, resolvedTheme, toggleTheme } = useTheme();

  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg'
  };

  const getIcon = () => {
    if (theme === 'system') {
      return '🖥️';
    }
    return resolvedTheme === 'dark' ? '🌙' : '☀️';
  };

  const getLabel = () => {
    if (theme === 'system') {
      return 'System theme';
    }
    return resolvedTheme === 'dark' ? 'Dark mode' : 'Light mode';
  };

  return (
    <button
      onClick={toggleTheme}
      className={`
        ${sizeClasses[size]}
        flex items-center justify-center
        rounded-full
        bg-white/10 hover:bg-white/20
        backdrop-blur-lg
        border border-white/20
        transition-all duration-300
        hover:scale-110
        focus:outline-none focus:ring-2 focus:ring-purple-500
        ${className}
      `}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'} theme`}
      title={getLabel()}
    >
      <span className="transition-transform duration-300 hover:rotate-12">
        {getIcon()}
      </span>
    </button>
  );
};

/**
 * 🎨 Advanced Gradient Generator Hook
 */
export const useThemeGradients = () => {
  const { resolvedTheme } = useTheme();

  const gradients = {
    primary: resolvedTheme === 'dark' 
      ? 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #ec4899 100%)'
      : 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #ec4899 100%)',
    
    secondary: resolvedTheme === 'dark'
      ? 'linear-gradient(135deg, #1e293b 0%, #334155 100%)'
      : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
    
    glass: resolvedTheme === 'dark'
      ? 'rgba(255, 255, 255, 0.05)'
      : 'rgba(255, 255, 255, 0.1)',
      
    success: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    warning: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    error: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
  };

  return gradients;
};

/**
 * 🌈 Color Palette Hook
 */
export const useThemeColors = () => {
  const { resolvedTheme } = useTheme();

  const colors = {
    text: {
      primary: resolvedTheme === 'dark' ? '#f1f5f9' : '#1a202c',
      secondary: resolvedTheme === 'dark' ? '#cbd5e1' : '#4a5568',
      muted: resolvedTheme === 'dark' ? '#94a3b8' : '#718096',
    },
    bg: {
      primary: resolvedTheme === 'dark' ? '#0f172a' : '#f8fafc',
      secondary: resolvedTheme === 'dark' ? '#1e293b' : '#ffffff',
      tertiary: resolvedTheme === 'dark' ? '#334155' : '#e2e8f0',
    },
    border: resolvedTheme === 'dark' ? '#334155' : '#e2e8f0',
    shadow: resolvedTheme === 'dark' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.1)',
  };

  return colors;
};