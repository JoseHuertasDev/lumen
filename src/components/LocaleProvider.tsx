"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  detectBrowserLocale,
  getDictionary,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";
import { getStoredLocale, setStoredLocale } from "@/lib/storage";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "es",
  setLocale: () => {},
  t: getDictionary("es"),
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // Always start with "es" on initial render to prevent SSR/client hydration mismatches
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    const stored = getStoredLocale();
    const resolved = stored ?? detectBrowserLocale();
    setLocaleState(resolved);
    document.documentElement.lang = resolved;
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    setStoredLocale(next);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: getDictionary(locale),
    }),
    [locale, setLocale]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext);
}
