import { useContext } from "react";
import { I18nContext } from "react-i18next";
import { createPath, parsePath } from "react-router-dom";

export function useLanguage() {
  const language = useContext(I18nContext)?.i18n.language ?? "en";
  const pl = language === "pl";
  function url(to: string) {
    if (!pl) return to;
    const path = parsePath(to);
    const query = new URLSearchParams(path.search);
    query.set("lang", "pl");
    return createPath({ ...path, search: query.toString() });
  }
  return { language, pl, url };
}
