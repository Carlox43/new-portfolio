import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Language, Translation } from "../types";
import { translations } from "../utils/translation";
import { STORAGE_KEYS } from "../utils/constants";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Intentar obtener del localStorage solo en el cliente
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
      return (saved as Language) || "es";
    }
    return "es";
  });

  useEffect(() => {
    // Guardar en localStorage
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);

    // Actualizar el atributo lang del documento
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === "es" ? "en" : "es"));
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, toggleLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export { LanguageContext };
