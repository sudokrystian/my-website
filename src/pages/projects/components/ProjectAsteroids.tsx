import { useEffect, useRef, type RefObject } from "react";
import { watchField } from "../../../shared/asteroids/watchField";
import Asteroid, { type Field } from "../../../shared/asteroids/Asteroid";
import { startProjectField } from "../motion/projectField";
import "../styles/project-asteroids.scss";

export default function ProjectAsteroids({
  gallery,
}: {
  gallery: RefObject<HTMLDivElement | null>;
}) {
  const layer = useRef<HTMLDivElement>(null);
  const field = useRef<Field>(new Map());

  useEffect(() => {
    const rocks = field.current;
    return watchField("(max-width: 960px)", (compact) =>
      startProjectField(rocks, layer.current!, gallery.current!, compact),
    );
  }, [gallery]);

  return (
    <div ref={layer} className="project-asteroids">
      {Array.from({ length: 6 }, (_, i) => (
        <Asteroid key={i} number={i + 1} field={field} respawnMs={1800} />
      ))}
    </div>
  );
}
