import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getTranslation } from '../utils/i18n.js';
import { formatTime as formatTimeUtil, addMinutesToTime as addMinutesUtil } from '../utils/timeFormat.js';

const STORAGE_KEY = 'metrotransit_platform_settings';

const DEFAULT_SETTINGS = {
  theme: 'light', // 'light' | 'dark' | 'system'
  language: 'en', // 'en' | 'hi' | 'ur'
  timeFormat: '12h', // '12h' | '24h'
  textScale: 'normal', // 'normal' | 'large' | 'xlarge'
  highContrast: false,
  reduceMotion: false,
  preferDirect: true,
  stepFreeOnly: false,
  walkingSpeed: 'standard', // 'relaxed' | 'standard' | 'brisk'
  notifications: {
    crowdingSurgeAlerts: true,
    departureReminders: true,
    alertThreshold: '85'
  }
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_SETTINGS,
          ...parsed,
          notifications: {
            ...DEFAULT_SETTINGS.notifications,
            ...(parsed.notifications || {})
          }
        };
      }
    } catch {
      // ignore
    }
    return DEFAULT_SETTINGS;
  });

  const [resolvedTheme, setResolvedTheme] = useState('light');

  // Synchronize theme with DOM
  useEffect(() => {
    const applyTheme = () => {
      let active = settings.theme;
      if (active === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        active = prefersDark ? 'dark' : 'light';
      }

      setResolvedTheme(active);

      if (active === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      }
    };

    applyTheme();

    if (settings.theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = () => applyTheme();
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, [settings.theme]);

  // Synchronize Language, RTL direction for Urdu, Text Scale, High Contrast, and Reduce Motion
  useEffect(() => {
    const lang = settings.language || 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';

    document.documentElement.classList.remove('text-scale-normal', 'text-scale-large', 'text-scale-xlarge');
    const scale = settings.textScale || 'normal';
    document.documentElement.classList.add(`text-scale-${scale}`);
    const zoomFactor = scale === 'xlarge' ? '1.22' : scale === 'large' ? '1.11' : '1';
    document.documentElement.style.setProperty('--font-zoom', zoomFactor);
    document.documentElement.style.fontSize =
      scale === 'xlarge' ? '17px' : scale === 'large' ? '15.5px' : '14px';

    if (settings.highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }

    if (settings.reduceMotion) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  }, [settings.language, settings.textScale, settings.highContrast, settings.reduceMotion]);

  // Persist settings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const t = useCallback((key) => {
    return getTranslation(key, settings.language);
  }, [settings.language]);

  const formatTime = useCallback((timeInput, includeSuffix = true) => {
    return formatTimeUtil(timeInput, settings.timeFormat, includeSuffix);
  }, [settings.timeFormat]);

  const addMinutesToTime = useCallback((timeInput, minutes = 20) => {
    return addMinutesUtil(timeInput, minutes, settings.timeFormat);
  }, [settings.timeFormat]);

  const setTheme = useCallback((theme) => {
    setSettings((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark'
    }));
  }, []);

  const setLanguage = useCallback((language) => {
    setSettings((prev) => ({ ...prev, language }));
  }, []);

  const setTimeFormat = useCallback((timeFormat) => {
    setSettings((prev) => ({ ...prev, timeFormat }));
  }, []);

  const setTextScale = useCallback((textScale) => {
    setSettings((prev) => ({ ...prev, textScale }));
  }, []);

  const stepTextScale = useCallback((direction) => {
    const order = ['normal', 'large', 'xlarge'];
    setSettings((prev) => {
      const idx = order.indexOf(prev.textScale || 'normal');
      const nextIdx = Math.max(0, Math.min(order.length - 1, idx + direction));
      return { ...prev, textScale: order[nextIdx] };
    });
  }, []);

  const setHighContrast = useCallback((highContrast) => {
    setSettings((prev) => ({ ...prev, highContrast: Boolean(highContrast) }));
  }, []);

  const setReduceMotion = useCallback((reduceMotion) => {
    setSettings((prev) => ({ ...prev, reduceMotion: Boolean(reduceMotion) }));
  }, []);

  const setPreferDirect = useCallback((preferDirect) => {
    setSettings((prev) => ({ ...prev, preferDirect: Boolean(preferDirect) }));
  }, []);

  const setStepFreeOnly = useCallback((stepFreeOnly) => {
    setSettings((prev) => ({ ...prev, stepFreeOnly: Boolean(stepFreeOnly) }));
  }, []);

  const setWalkingSpeed = useCallback((walkingSpeed) => {
    setSettings((prev) => ({ ...prev, walkingSpeed }));
  }, []);

  const updateNotification = useCallback((key, value) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value
      }
    }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const triggerTestNotification = useCallback(async (onToast = null) => {
    const alertMsg = settings.language === 'hi'
      ? 'परीक्षण अलर्ट: रूट 740UP (आनंद विहार -> मंडी हाउस) पर 85% से अधिक भीड़भाड़ देखी गई।'
      : settings.language === 'ur'
        ? 'ٹیسٹ الرٹ: روٹ 740UP (آنند وہار تا منڈی ہاؤس) پر 85% سے زیادہ رش ہے۔'
        : 'Test Alert: Route 740UP (Anand Vihar to Mandi House) exceeds 85% passenger load.';

    if (onToast) {
      onToast(alertMsg);
    }

    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        if (Notification.permission === 'granted') {
          new Notification('MetroTransit Delhi Alert', {
            body: alertMsg,
            icon: '/favicon.ico'
          });
        } else if (Notification.permission === 'default') {
          Notification.requestPermission().then((perm) => {
            if (perm === 'granted') {
              new Notification('MetroTransit Delhi Alert', {
                body: alertMsg,
                icon: '/favicon.ico'
              });
            }
          }).catch(() => {});
        }
      } catch {}
    }
  }, [settings.language]);

  const value = {
    settings,
    theme: settings.theme,
    resolvedTheme,
    language: settings.language,
    timeFormat: settings.timeFormat,
    textScale: settings.textScale || 'normal',
    highContrast: Boolean(settings.highContrast),
    reduceMotion: Boolean(settings.reduceMotion),
    preferDirect: settings.preferDirect !== false,
    stepFreeOnly: Boolean(settings.stepFreeOnly),
    walkingSpeed: settings.walkingSpeed || 'standard',
    notifications: settings.notifications,
    t,
    formatTime,
    addMinutesToTime,
    setTheme,
    toggleTheme,
    setLanguage,
    setTimeFormat,
    setTextScale,
    stepTextScale,
    setHighContrast,
    setReduceMotion,
    setPreferDirect,
    setStepFreeOnly,
    setWalkingSpeed,
    updateNotification,
    resetSettings,
    triggerTestNotification
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    return {
      settings: DEFAULT_SETTINGS,
      theme: 'light',
      resolvedTheme: 'light',
      language: 'en',
      timeFormat: '12h',
      textScale: 'normal',
      highContrast: false,
      reduceMotion: false,
      preferDirect: true,
      stepFreeOnly: false,
      walkingSpeed: 'standard',
      notifications: DEFAULT_SETTINGS.notifications,
      t: (k) => k,
      formatTime: (t) => t,
      addMinutesToTime: (t) => t,
      setTheme: () => {},
      toggleTheme: () => {},
      setLanguage: () => {},
      setTimeFormat: () => {},
      setTextScale: () => {},
      stepTextScale: () => {},
      setHighContrast: () => {},
      setReduceMotion: () => {},
      setPreferDirect: () => {},
      setStepFreeOnly: () => {},
      setWalkingSpeed: () => {},
      updateNotification: () => {},
      resetSettings: () => {},
      triggerTestNotification: () => {}
    };
  }
  return ctx;
}
