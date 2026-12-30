import { useLayoutEffect, useMemo, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import { useLocation } from "react-router-dom";
import { createI18n, type Language } from "../../i18n";

const key = "portfolio.language";

function preferredLanguage(): Language {
  try {
    return localStorage.getItem(key) === "pl" ? "pl" : "en";
  } catch {
    return "en";
  }
}

export default function LanguageProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { search } = useLocation();
  const requested = new URLSearchParams(search).get("lang");
  const language =
    requested === "pl" || requested === "en" ? requested : preferredLanguage();
  const i18n = useMemo(() => createI18n(language), [language]);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(key, language);
    } catch {
      // Explicit language links work even when browser storage is blocked.
    }
  }, [language]);
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
