import aboutEn from "./locales/en/about.json";
import aboutPl from "./locales/pl/about.json";
import { createInstance } from "i18next";
import commonEn from "./locales/en/common.json";
import commonPl from "./locales/pl/common.json";
import homeEn from "./locales/en/home.json";
import homePl from "./locales/pl/home.json";

export const resources = {
  en: { common: commonEn, home: homeEn, about: aboutEn },
  pl: { common: commonPl, home: homePl, about: aboutPl },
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
