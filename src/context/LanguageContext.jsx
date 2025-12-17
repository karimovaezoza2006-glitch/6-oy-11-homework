import { createContext, useState } from "react";
import uz from "../translations/uz.js";
import ru from "../translations/ru.js";
import en from "../translations/en.js";

export const LanguageContext = createContext();

const languages = {
  uz,
  ru,
  en,
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: languages[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
