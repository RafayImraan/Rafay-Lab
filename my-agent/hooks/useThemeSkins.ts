'use client';

import { useState, useEffect } from 'react';

export type ThemeSkin = 'default' | 'cyber' | 'nordic' | 'black' | 'pastel' | 'paper';

interface ThemeConfig {
  name: string;
  colors: {
    primary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
  };
  gradients: {
    primary: string;
    accent: string;
  };
  effects: {
    glow: string;
    shadow: string;
  };
}

const themeConfigs: Record<ThemeSkin, ThemeConfig> = {
  default: {
    name: 'Default',
    colors: {
      primary: '#1F3A8A',
      accent: '#10B981',
      background: '#F9FAFB',
      surface: '#FFFFFF',
      text: '#111827',
      textSecondary: '#6B7280',
      border: '#E5E7EB',
    },
    gradients: {
      primary: 'from-blue-500 to-cyan-500',
      accent: 'from-green-500 to-teal-500',
    },
    effects: {
      glow: 'shadow-blue-500/25',
      shadow: 'shadow-lg',
    },
  },
  cyber: {
    name: 'Cyber Neon',
    colors: {
      primary: '#00FFFF',
      accent: '#FF00FF',
      background: '#0A0A0A',
      surface: '#1A1A1A',
      text: '#FFFFFF',
      textSecondary: '#CCCCCC',
      border: '#333333',
    },
    gradients: {
      primary: 'from-cyan-400 to-pink-400',
      accent: 'from-purple-400 to-pink-400',
    },
    effects: {
      glow: 'shadow-cyan-400/50',
      shadow: 'shadow-2xl shadow-cyan-400/20',
    },
  },
  nordic: {
    name: 'Nordic Minimal',
    colors: {
      primary: '#5E81AC',
      accent: '#A3BE8C',
      background: '#ECEFF4',
      surface: '#FFFFFF',
      text: '#2E3440',
      textSecondary: '#4C566A',
      border: '#D8DEE9',
    },
    gradients: {
      primary: 'from-blue-600 to-blue-400',
      accent: 'from-green-600 to-green-400',
    },
    effects: {
      glow: 'shadow-blue-500/10',
      shadow: 'shadow-md',
    },
  },
  black: {
    name: 'Matte Black Pro',
    colors: {
      primary: '#FFFFFF',
      accent: '#FF6B35',
      background: '#000000',
      surface: '#111111',
      text: '#FFFFFF',
      textSecondary: '#AAAAAA',
      border: '#333333',
    },
    gradients: {
      primary: 'from-gray-300 to-gray-100',
      accent: 'from-orange-500 to-red-500',
    },
    effects: {
      glow: 'shadow-orange-500/30',
      shadow: 'shadow-2xl',
    },
  },
  pastel: {
    name: 'Soft Pastel',
    colors: {
      primary: '#A8DADC',
      accent: '#F4A261',
      background: '#FEFCF3',
      surface: '#FFFFFF',
      text: '#2A2A2A',
      textSecondary: '#666666',
      border: '#E8E3D8',
    },
    gradients: {
      primary: 'from-blue-200 to-cyan-200',
      accent: 'from-orange-200 to-yellow-200',
    },
    effects: {
      glow: 'shadow-blue-200/40',
      shadow: 'shadow-lg shadow-blue-100/50',
    },
  },
  paper: {
    name: 'Paper Texture',
    colors: {
      primary: '#8B4513',
      accent: '#D2691E',
      background: '#F5F5DC',
      surface: '#FFFFF0',
      text: '#2F1B14',
      textSecondary: '#5D4E37',
      border: '#DEB887',
    },
    gradients: {
      primary: 'from-amber-700 to-yellow-600',
      accent: 'from-orange-600 to-red-600',
    },
    effects: {
      glow: 'shadow-amber-500/20',
      shadow: 'shadow-xl shadow-amber-900/10',
    },
  },
};

interface ThemeSkinsHook {
  currentSkin: ThemeSkin;
  themeConfig: ThemeConfig;
  availableSkins: ThemeSkin[];
  setSkin: (skin: ThemeSkin) => void;
  cycleSkin: () => void;
}

const STORAGE_KEY = 'theme-skin';

export function useThemeSkins(): ThemeSkinsHook {
  const [currentSkin, setCurrentSkin] = useState<ThemeSkin>('default');

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as ThemeSkin;
      if (stored && themeConfigs[stored]) {
        setCurrentSkin(stored);
      }
    } catch (error) {
      console.warn('Failed to load theme skin:', error);
    }
  }, []);

  // Apply theme to CSS variables
  useEffect(() => {
    const config = themeConfigs[currentSkin];
    const root = document.documentElement;

    Object.entries(config.colors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value);
    });

    // Apply theme-specific styles
    root.setAttribute('data-theme-skin', currentSkin);
  }, [currentSkin]);

  const setSkin = (skin: ThemeSkin) => {
    setCurrentSkin(skin);
    try {
      localStorage.setItem(STORAGE_KEY, skin);
    } catch (error) {
      console.warn('Failed to save theme skin:', error);
    }
  };

  const cycleSkin = () => {
    const skins = Object.keys(themeConfigs) as ThemeSkin[];
    const currentIndex = skins.indexOf(currentSkin);
    const nextIndex = (currentIndex + 1) % skins.length;
    setSkin(skins[nextIndex]);
  };

  return {
    currentSkin,
    themeConfig: themeConfigs[currentSkin],
    availableSkins: Object.keys(themeConfigs) as ThemeSkin[],
    setSkin,
    cycleSkin,
  };
}
