import { useContext } from "react";
import { I18nContext } from "react-i18next";
import { createPath, parsePath } from "react-router-dom";

export function useLanguage() {
  const language = useContext(I18nContext)?.i18n.language ?? "en";
  function url(to: string) {
    if (language === "en") return to;
    const path = parsePath(to);
    const query = new URLSearchParams(path.search);
    query.set("lang", language);
    return createPath({ ...path, search: query.toString() });
  }
  return { language, url };
}
