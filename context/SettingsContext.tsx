"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD';
export type NumberFormat = 'us' | 'eu' | 'in';
export type Theme = 'light' | 'dark' | 'system';
export type DefaultUnit = 'imperial' | 'metric';

export interface Settings {
  currency: Currency;
  numberFormat: NumberFormat;
  theme: Theme;
  defaultUnit: DefaultUnit;
  compactNumbers: boolean;
  expertMode: boolean;
  rounding: 'low' | 'standard' | 'high';
}

const DEFAULT_SETTINGS: Settings = {
  currency: 'USD',
  numberFormat: 'us',
  theme: 'light',
  defaultUnit: 'imperial',
  compactNumbers: false,
  expertMode: false,
  rounding: 'standard',
};

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  CAD: 'CA$',
  AUD: 'A$',
};

const CURRENCY_LOCALES: Record<Currency, string> = {
  USD: 'en-US',
  EUR: 'de-DE',
  GBP: 'en-GB',
  CAD: 'en-CA',
  AUD: 'en-AU',
};

export function formatMoney(value: number, settings: Settings, fractionDigits = 0): string {
  const { currency, numberFormat, compactNumbers } = settings;
  const locale = numberFormat === 'us' ? 'en-US' : numberFormat === 'eu' ? 'de-DE' : 'en-IN';

  const safeValue = typeof value === 'number' && !isNaN(value) && isFinite(value) ? value : 0;

  if (compactNumbers && Math.abs(safeValue) >= 10_000) {
    const compact = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(safeValue);
    return compact;
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: fractionDigits > 0 && Math.round(safeValue * 100) % 100 !== 0 ? fractionDigits : 0,
    maximumFractionDigits: fractionDigits,
  }).format(safeValue);
}

interface SettingsContextValue {
  settings: Settings;
  update: (partial: Partial<Settings>) => void;
  currencySymbol: string;
  formatMoney: (value: number) => string;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
}

const SettingsContext = createContext<SettingsContextValue>({
  settings: DEFAULT_SETTINGS,
  update: () => { },
  currencySymbol: '$',
  formatMoney: (v) => `$${v}`,
  settingsOpen: false,
  setSettingsOpen: () => { },
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('E-Sahulat-settings');
      if (saved) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
      }
    } catch { }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem('E-Sahulat-settings', JSON.stringify(settings));
    } catch { }

    // Apply theme
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else if (settings.theme === 'light') {
      root.classList.remove('dark');
    } else {
      // system
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', prefersDark);
    }
  }, [settings, mounted]);

  const update = (partial: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  const value: SettingsContextValue = {
    settings,
    update,
    currencySymbol: CURRENCY_SYMBOLS[settings.currency],
    formatMoney: (v) => formatMoney(v, settings),
    settingsOpen,
    setSettingsOpen,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
