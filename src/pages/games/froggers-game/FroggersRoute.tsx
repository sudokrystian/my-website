import { useLanguage } from "../../../shared/language/language";
import { lazy } from "react";
import { FiArrowLeft, FiMonitor } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useFroggersSupport } from "./useFroggersSupport";
import "./froggers-notice.scss";

const FroggersGame = lazy(() => import("./FroggersGame"));

export default function FroggersRoute() {
  const { pl, url } = useLanguage();
  const supported = useFroggersSupport();
  if (supported) return <FroggersGame />;

  return (
    <main className="froggers-notice orbit-page">
      <FiMonitor aria-hidden="true" />
      <h1>Froggers</h1>
      <p>
        {pl
          ? "Gra działa tylko na komputerze. Potrzebujesz klawiatury i szerszego okna przeglądarki."
          : "Desktop only. Open this game on a computer with a keyboard and a wider window."}
      </p>
      <Link to={url("/games")}>
        <FiArrowLeft aria-hidden="true" />{" "}
        {pl ? "Wróć do gier" : "Back to Games"}
      </Link>
    </main>
  );
}
