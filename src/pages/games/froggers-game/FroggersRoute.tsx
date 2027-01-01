import { useTranslation } from "react-i18next";
import { useLanguage } from "../../../shared/language/language";
import { lazy } from "react";
import { FiArrowLeft, FiMonitor } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useFroggersSupport } from "./useFroggersSupport";
import "./froggers-notice.scss";

const FroggersGame = lazy(() => import("./FroggersGame"));

export default function FroggersRoute() {
  const { url } = useLanguage();
  const { t } = useTranslation("games");
  const supported = useFroggersSupport();
  if (supported) return <FroggersGame />;

  return (
    <main className="froggers-notice orbit-page">
      <FiMonitor aria-hidden="true" />
      <h1>{t("froggers.title")}</h1>
      <p>{t("froggers.notice")}</p>
      <Link to={url("/games")}>
        <FiArrowLeft aria-hidden="true" /> {t("back")}
      </Link>
    </main>
  );
}
