import React, { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

type Language = "ru" | "ro" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

const SUPPORTED: Language[] = ["ru", "ro", "en"];

function detectDeviceLanguage(): Language {
  const tags = [...(navigator.languages ?? []), navigator.language].filter(
    Boolean
  ) as string[];

  for (const tag of tags) {
    const lower = tag.toLowerCase();
    const primary = lower.split("-")[0];

    // Moldovan often reported as mo / ro-MD
    if (primary === "ro" || primary === "mo" || lower.startsWith("ro-")) {
      return "ro";
    }
    if (primary === "ru" || lower.startsWith("ru-")) return "ru";
    if (primary === "en" || lower.startsWith("en-")) return "en";
  }

  return "ru";
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem("language") as Language | null;
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch {
      /* private mode */
    }
    return detectDeviceLanguage();
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("language", lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const [translations, setTranslations] = useState<any>(null);

  useEffect(() => {
    let cancelled = false;
    import(`../translations/${language}.json`)
      .then((module) => {
        if (!cancelled) setTranslations(module.default);
      })
      .catch(() =>
        import(`../translations/ru.json`).then((module) => {
          if (!cancelled) setTranslations(module.default);
        })
      );
    return () => {
      cancelled = true;
    };
  }, [language]);

  const t = (key: string): any => {
    if (!translations) return key;
    const keys = key.split(".");
    let value: any = translations;
    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) return key;
    }
    return value;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
