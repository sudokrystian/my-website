import { useLanguage } from "../../../shared/language/language";
import fallback from "../assets/telescope.webp";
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

const poses = {
  LinkedIn: [-81, 37],
  WhatsApp: [-52, 22],
  Messenger: [-46, 36],
} as const;
type Channel = keyof typeof poses;
type Telescope = NonNullable<
  Awaited<ReturnType<typeof import("./telescope").createTelescope>>
>;

function useMedia(query: string) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export default function Antenna({ channel }: { channel?: Channel }) {
  const { pl } = useLanguage();
  const canvas = useRef<HTMLCanvasElement>(null);
  const signal = useRef<SVGGElement>(null);
  const [telescope, setTelescope] = useState<Telescope>();
  const [scan, setScan] = useState<Channel>("LinkedIn");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const touch = useMedia("(hover: none)");
  const active = channel ?? (touch && !reduced ? scan : undefined);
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

  useEffect(() => {
    if (!touch || reduced || !visible || channel) return;
    const timer = setInterval(
      () =>
        setScan((previous) =>
          previous === "LinkedIn"
            ? "WhatsApp"
            : previous === "WhatsApp"
              ? "Messenger"
              : "LinkedIn",
        ),
      5300,
    );
    return () => clearInterval(timer);
  }, [touch, reduced, visible, channel]);

  useEffect(() => {
    if (reduced) return;
    const controller = new AbortController();
    let instance: Telescope | undefined;
    const start = async () => {
      const { createTelescope } = await import("./telescope");
      if (controller.signal.aborted || !canvas.current || !signal.current)
        return;
      instance = await createTelescope(
        canvas.current,
        signal.current,
        controller.signal,
      );
      if (controller.signal.aborted) instance?.dispose();
      else setTelescope(instance);
    };
    start().catch((error) => {
      if (!controller.signal.aborted)
        console.warn("Using static telescope", error);
    });
    return () => {
      controller.abort();
      instance?.dispose();
      setTelescope(undefined);
    };
  }, [reduced]);

  useEffect(() => {
    if (!visible || reduced || !telescope) return;
    const [yaw, tilt] = active ? poses[active] : [-68, 31];
    return telescope.aim(yaw, tilt);
  }, [visible, reduced, telescope, active]);

  return (
    <div
      className="contact-landscape"
      ref={scene}
      aria-hidden="true"
      data-visible={visible}
      data-transmit={active}
    >
      <Landscape />
      <div className="antenna-dish">
        <canvas ref={canvas} hidden />
        <img src={fallback} alt="" />
      </div>
      <svg className="antenna-sky" viewBox="0 0 1672 940.5">
        <g ref={signal} transform="translate(1247 197) rotate(-30)">
          <circle className="beacon" r="4" />
          <g className="radio-signal">
            <circle r="6" />
            {[0, 1, 2].map((wave) => (
              <path key={wave} d="M-104 -124 Q0 -203 104 -124" />
            ))}
          </g>
        </g>
      </svg>
      <div className="chicken-transmission">
        <span>{pl ? "Odbiór transmisji" : "Incoming transmission"}</span>
        <span className="decoding">{pl ? "Dekodowanie…" : "Decoding…"}</span>
        <span className="chicken-pilot" />
        <span className="interrupted">
          {pl ? "Utracono sygnał" : "Signal lost"}
        </span>
        <span>{pl ? "Źródło nieznane" : "Origin unknown"}</span>
      </div>
    </div>
  );
}
