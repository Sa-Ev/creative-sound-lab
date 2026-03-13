import {initReactI18next} from "react-i18next";
import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";

void i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "de",
    supportedLngs: ["de", "en"],
    ns: [
      "common", "nav", "home", "services", "home", "highlights",
      "bookingevents",
      "digitalweb",
      "releaseDistribution",
      "songwriting",
      "tonstudio",
      "videoproduction", "about", "thankyou", "footer", "notFound", "artist", "AdminButton", "createObject",
    ],
    defaultNS: "common",
    /// debug: true,
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
    backend: {loadPath: "/locales/{{lng}}/{{ns}}.json"},
    interpolation: {escapeValue: false},
  });

export {i18n};
