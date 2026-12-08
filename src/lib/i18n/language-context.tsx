import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import {
  DEFAULT_LANGUAGE,
  dictionaries,
  isLanguageCode,
  languages,
  type Dictionary,
  type LanguageCode,
} from "./translations";

const STORAGE_KEY = "massar-language";

type LanguageContextValue = {
  lang: LanguageCode;
  dir: "rtl" | "ltr";
  t: Dictionary;
  setLang: (lang: LanguageCode) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(DEFAULT_LANGUAGE);

  // The server always renders Arabic; a saved choice is applied after the page loads.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguageCode(saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = languages[lang].dir;
    document.title = dictionaries[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((next: LanguageCode) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, dir: languages[lang].dir, t: dictionaries[lang], setLang }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
