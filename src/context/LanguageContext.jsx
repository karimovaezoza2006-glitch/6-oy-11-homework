import { createContext, useContext, useState } from "react";

import uz from "../translations/uz";
import ru from "../translations/ru";
import en from "../translations/en";

/* 🔴 BU JOYDA EXPORT YO‘Q EDI */
export const LanguageContext = createContext();

const translations = {
  uz,
  ru,
  en,
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  const value = {
    lang,
    setLang,
    t: translations[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/* ✅ Hook */
export function useLanguage() {
  return useContext(LanguageContext);
}
