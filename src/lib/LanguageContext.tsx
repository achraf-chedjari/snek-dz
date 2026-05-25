"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import ar from "@/i18n/ar.json";
import en from "@/i18n/en.json";

type Lang = "ar" | "en";
type Translations = Record<string, string>;

const translations: Record<Lang, Translations> = { ar, en };

interface LangContextType {
  lang: Lang;
  dir: "rtl" | "ltr";
  t: (key: string) => string;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextType | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ar");
  const dir = lang === "ar" ? "rtl" : "ltr";

  const t = useCallback(
    (key: string): string => translations[lang][key] ?? key,
    [lang]
  );

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [dir, lang]);

  return (
    <LangContext.Provider value={{ lang, dir, t, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
