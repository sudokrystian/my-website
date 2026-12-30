import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import voyagerImage from "../assets/voyager.webp";
import voyagerFallback from "../../../shared/voyager/voyager.svg";
import { watchField } from "../../../shared/asteroids/watchField";
import Asteroid, { type Field } from "../../../shared/asteroids/Asteroid";
import { startField } from "../motion/asteroidField";
import "../styles/asteroids.scss";

export default function Asteroids() {
  const { t } = useTranslation("home");
  const field = useRef<Field>(new Map());
  const voyager = useRef<HTMLDivElement>(null);
  const [probeImage, setProbeImage] = useState(voyagerImage);
  const [loaded, setLoaded] = useState(false);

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
      <div className="voyager" ref={voyager} data-loaded={loaded}>
        <img
          src={probeImage}
          alt={t("voyager")}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false);
            setProbeImage(voyagerFallback);
          }}
        />
      </div>
    </div>
  );
}
