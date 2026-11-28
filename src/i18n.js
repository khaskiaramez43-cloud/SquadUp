import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import ar from "./locales/ar.json";

const savedLanguage = localStorage.getItem("squadup-language");

const initialLanguage =
  savedLanguage === "ar" ? "ar" : "en";

function updateLanguage(language) {
  document.documentElement.lang = language;

  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  localStorage.setItem("squadup-language", language);
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },

  lng: initialLanguage,
  fallbackLng: "en",
  supportedLngs: ["en", "ar"],

  interpolation: {
    escapeValue: false,
  },
});

updateLanguage(initialLanguage);

i18n.on("languageChanged", updateLanguage);

export default i18n;