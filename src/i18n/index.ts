import aboutEn from "./locales/en/about.json";
import aboutPl from "./locales/pl/about.json";
import { createInstance } from "i18next";
import booksEn from "./locales/en/books.json";
import booksPl from "./locales/pl/books.json";
import commonEn from "./locales/en/common.json";
import commonPl from "./locales/pl/common.json";
import contactEn from "./locales/en/contact.json";
import contactPl from "./locales/pl/contact.json";
import experienceEn from "./locales/en/experience.json";
import experiencePl from "./locales/pl/experience.json";
import gamesEn from "./locales/en/games.json";
import gamesPl from "./locales/pl/games.json";
import homeEn from "./locales/en/home.json";
import homePl from "./locales/pl/home.json";
import periapsisEn from "./locales/en/periapsis.json";
import periapsisPl from "./locales/pl/periapsis.json";
import projectsEn from "./locales/en/projects.json";
import projectsPl from "./locales/pl/projects.json";

export const resources = {
  en: {
    common: commonEn,
    home: homeEn,
    about: aboutEn,
    experience: experienceEn,
    projects: projectsEn,
    books: booksEn,
    games: gamesEn,
    periapsis: periapsisEn,
    contact: contactEn,
  },
  pl: {
    common: commonPl,
    home: homePl,
    about: aboutPl,
    experience: experiencePl,
    projects: projectsPl,
    books: booksPl,
    games: gamesPl,
    periapsis: periapsisPl,
    contact: contactPl,
  },
};

export type Language = keyof typeof resources;

// Bundled resources let the router select the right language before first paint.
export function createI18n(language: Language) {
  const instance = createInstance();
  void instance.init({
    resources,
    lng: language,
    supportedLngs: Object.keys(resources),
    fallbackLng: "en",
    defaultNS: "common",
    ns: Object.keys(resources.en),
    initAsync: false,
    returnEmptyString: false,
    interpolation: { escapeValue: false }, // React escapes text when rendering.
  });
  return instance;
}
