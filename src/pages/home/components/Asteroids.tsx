import { useEffect, useRef } from "react";
import { watchField } from "../../../shared/asteroids/watchField";
import Asteroid, { type Field } from "../../../shared/asteroids/Asteroid";
import { startField } from "../motion/asteroidField";
import "../styles/asteroids.scss";

export default function Asteroids() {
  const field = useRef<Field>(new Map());
  const voyager = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rocks = field.current;
    return watchField(
      "(max-width: 760px), (max-width: 960px) and (orientation: portrait)",
      (compact) => startField(rocks, voyager.current!, compact),
    );
  }, []);

  return (
    <div className="asteroid-field">
      {Array.from({ length: 12 }, (_, i) => (
        <Asteroid key={i} number={i + 1} field={field} />
      ))}
      <div
        className="voyager"
        ref={voyager}
        role="img"
        aria-label="Voyager carrying the Golden Record"
      />
    </div>
  );
}
