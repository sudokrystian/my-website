import { useEffect, useRef, useState } from "react";
import ResponsiveBackground from "../../../shared/components/ResponsiveBackground/ResponsiveBackground";
import landscape1280 from "../assets/last-transmission-1280.webp";
import landscape1920 from "../assets/last-transmission-1920.webp";
import landscape2560 from "../assets/last-transmission-2560.webp";
import landscape3840 from "../assets/last-transmission-3840.webp";
import "../styles/antenna.scss";
import "../styles/transmission.scss";

function Landscape() {
  return (
    <ResponsiveBackground
      className="transmission-landscape"
      src={landscape1920}
      sizes="(max-height: 520px) and (min-width: 540px) 100vw,
                 (max-width: 740px) min(145vw, 960px),
                 (max-width: 960px) and (orientation: portrait) min(145vw, 960px),
                 100vw"
      variants={{
        1280: landscape1280,
        1920: landscape1920,
        2560: landscape2560,
        3840: landscape3840,
      }}
    />
  );
}

// Trace the reflector and feed assembly in the original 1672 × 941 artwork.
// The triangular gaps between the struts stay open to the stationary sky.
const reflector = `
  M75 375 Q71 356 120 309 Q206 239 300 196
  Q481 99 575 72 Q616 62 625 76 Q644 85 622 143
  Q587 252 489 323 Q434 368 382 394
  Q266 451 124 408 L85 392 Z
  M154 363 L238 134 L244 134 L163 363 Z
  M244 134 L251 133 L279 330 L272 330 Z
  M266 143 L274 141 L307 210 L298 213 Z
  M273 128 L280 127 L423 257 L416 260 Z
  M277 110 L450 188 L447 195 L276 117 Z
  M222 117 L247 102 L271 91 L282 107 L277 112 L293 133 L280 147 L253 160 L240 138 L228 137 Z
  M235 89 L239 87 L250 108 L246 110 Z
  M614 73 L618 60 L621 61 L622 76 Z
  M117 305 L121 303 L124 311 L119 314 Z
`;

export default function Antenna() {
  const scene = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = scene.current;
    if (!element || !window.IntersectionObserver) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div
      className="contact-landscape"
      ref={scene}
      aria-hidden="true"
      data-visible={visible}
    >
      <Landscape />
      <svg className="antenna-sky" viewBox="0 0 1672 941">
        <defs>
          <clipPath id="dish-mask" clipPathUnits="objectBoundingBox">
            <path
              d={reflector}
              transform={`scale(${1 / 1672} ${1 / 941}) translate(1000 100)`}
            />
          </clipPath>
          {/* Blend the area revealed behind the tilting dish into the horizon. */}
          <linearGradient
            id="night-sky"
            x2="0"
            y2="500"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#141c36" />
            <stop offset=".4" stopColor="#0c1a34" />
            <stop offset=".6" stopColor="#132340" />
            <stop offset=".8" stopColor="#243454" />
            <stop offset="1" stopColor="#534f6a" />
          </linearGradient>
          <radialGradient
            id="sunlight"
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="translate(0 515) scale(535 280)"
          >
            <stop stopColor="#ff994c" />
            <stop offset=".32" stopColor="#c36943" stopOpacity=".5" />
            <stop offset=".7" stopColor="#bd6f53" stopOpacity=".12" />
            <stop offset="1" stopColor="#d78a67" stopOpacity="0" />
          </radialGradient>
          <filter id="sky-blend" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <path
            id="sky-patch"
            d="M52 371 Q65 313 155 246 L201 70 Q250 42 310 94 L360 129 Q504 49 642 27 Q715 114 578 275 L502 327 L372 383 L273 452 Q58 449 52 371Z"
          />
        </defs>
        <g transform="translate(1000 100)">
          <g filter="url(#sky-blend)">
            <use href="#sky-patch" fill="url(#night-sky)" />
            <use href="#sky-patch" fill="url(#sunlight)" />
          </g>
          <path
            fill="#171526"
            d="M320 402 L493 296 L506 316 L460 353 L391 390 L330 419Z"
          />
          <path
            d="M163 263h1m42 -45h1m58 -44h2m-13 -87h1m78 91h1m36 -33h2m57 5h1m113 -68h2m48 -17h1m35 45h1m-15 52h1m-33 48h2m-29 31h1m-33 47h2"
            opacity=".65"
            stroke="#adccff"
          />
        </g>
      </svg>
      <div className="antenna-dish">
        <Landscape />
        <svg viewBox="0 0 1672 941">
          <circle className="beacon" cx="1619" cy="162" r="4" />
          <circle className="beacon" cx="1238" cy="190" r="4" />
          <g
            className="radio-signal"
            transform="translate(1238 190) rotate(-30)"
          >
            <circle r="6" />
            {[0, 1, 2].map((wave) => (
              <path key={wave} d="M-104 -124 Q0 -203 104 -124" />
            ))}
          </g>
        </svg>
      </div>
      <div className="chicken-transmission">
        <span>Incoming transmission</span>
        <span className="decoding">Decoding…</span>
        <span className="chicken-pilot" />
        <span className="interrupted">Signal lost</span>
        <span>Origin unknown</span>
      </div>
    </div>
  );
}
