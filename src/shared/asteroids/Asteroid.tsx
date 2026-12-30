import { useEffect, useCallback, useState, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import "./asteroid.scss";

export type Field = Map<HTMLDivElement, () => void>;

export default function Asteroid({
  number,
  field,
  respawnMs = 3500,
}: {
  number: number;
  respawnMs?: number;
  field: RefObject<Field>;
}) {
  const { t } = useTranslation("common");
  const [broken, setBroken] = useState(false);
  const breakRock = useCallback(() => setBroken(true), []);
  const register = useCallback(
    (element: HTMLDivElement | null) => {
      if (!element) return;
      const active = field.current;
      active.set(element, breakRock);
      return () => {
        active.delete(element);
      };
    },
    [field, breakRock],
  );

  useEffect(() => {
    if (!broken) return;
    const timer = window.setTimeout(() => setBroken(false), respawnMs);
    return () => window.clearTimeout(timer);
  }, [broken, respawnMs]);

  return (
    <div className="asteroid-drift" ref={register}>
      <button
        type="button"
        aria-label={t("breakAsteroid", { number })}
        aria-disabled={broken}
        onClick={breakRock}
      >
        {broken ? (
          <span className="fragments" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} />
            ))}
          </span>
        ) : (
          <span className="rock" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
