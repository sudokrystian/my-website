import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import "../styles/chicken-mode.scss";

const touchQuery = "(hover: none) and (prefers-reduced-motion: no-preference)";

export default function GamesSky() {
  const { t } = useTranslation("games");
  const sky = useRef<HTMLDivElement>(null);
  const [touch, setTouch] = useState(
    () => window.matchMedia?.(touchQuery).matches ?? false,
  );
  const [phase, setPhase] = useState<"waiting" | "playing" | "finished">(
    "waiting",
  );

  useEffect(() => {
    const media = window.matchMedia?.(touchQuery);
    if (!media) return;

    function update(event: MediaQueryListEvent) {
      setTouch(event.matches);
      if (!event.matches) {
        setPhase((current) => (current === "playing" ? "finished" : current));
      }
    }

    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (
      !touch ||
      phase !== "waiting" ||
      !sky.current ||
      !window.IntersectionObserver
    )
      return;

    let visible = false;
    let timer: number | undefined;
    function schedule() {
      window.clearTimeout(timer);
      if (visible && !document.hidden) {
        timer = window.setTimeout(() => setPhase("playing"), 1200);
      }
    }

    const header = getComputedStyle(sky.current)
      .getPropertyValue("--header-height")
      .trim();
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.6;
        schedule();
      },
      { threshold: 0.6, rootMargin: `-${header || "0px"} 0px 0px` },
    );
    observer.observe(sky.current);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      window.clearTimeout(timer);
    };
  }, [touch, phase]);

  useEffect(() => {
    if (phase !== "playing") return;
    const timer = window.setTimeout(() => setPhase("finished"), 5000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <div ref={sky} className="games-sky" data-playing={phase === "playing"}>
      <h1 className="games-content orbit-title" aria-label={t("title")}>
        {touch ? (
          <button
            type="button"
            className="games-title"
            aria-label={t("replay")}
            onClick={() => setPhase("playing")}
          >
            {t("title")}
          </button>
        ) : (
          <span className="games-title">{t("title")}</span>
        )}
        <span className="chicken-title" aria-hidden="true">
          {t("chickenArcade")}
          <span className="golden-chicken" />
        </span>
      </h1>
      <div className="chicken-flight" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
