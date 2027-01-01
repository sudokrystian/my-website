import { useState } from "react";
import { useTranslation } from "react-i18next";
import "../styles/hitchhiker.scss";

const signs = ["earth", "missing", "checkout", "works"] as const;

export default function Hitchhiker() {
  const { t } = useTranslation("experience");
  const [turn, setTurn] = useState(0);
  const current = signs[turn % signs.length];
  const previous = signs[(turn + signs.length - 1) % signs.length];

  return (
    <button
      className="hitchhiker"
      data-touch-paused={turn % 2 === 1}
      type="button"
      aria-label={t("flip")}
      title={t("flip")}
      onClick={() => setTurn((value) => value + 1)}
    >
      <span className="space-suit" aria-hidden="true" />
      <span className="placard" aria-live="polite" aria-atomic="true">
        <span key={turn} className={turn ? "turning" : undefined}>
          <span data-sign={current}>{t(current)}</span>
          {turn > 0 && (
            <span aria-hidden="true" data-sign={previous}>
              {t(previous)}
            </span>
          )}
        </span>
      </span>
    </button>
  );
}
