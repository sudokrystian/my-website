import { Music } from "./Music";
import { FiPause, FiPlay, FiRotateCcw, FiLogOut } from "react-icons/fi";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fly } from "./flight";
import "./periapsis.scss";

export default function Periapsis() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (started) return;
    function start(e: KeyboardEvent) {
      if (
        e.repeat ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        ["Tab", "Shift", "Escape"].includes(e.key)
      )
        return;
      if (
        (e.key === " " || e.key === "Enter") &&
        e.target instanceof HTMLElement &&
        e.target.closest("nav")
      )
        return;
      e.preventDefault();
      setStarted(true);
    }
    window.addEventListener("keydown", start);
    return () => window.removeEventListener("keydown", start);
  }, [started]);
  useEffect(() => fly(canvas.current!, hud.current!, started), [started]);
  return (
    <main className="periapsis" ref={hud}>
      <canvas ref={canvas} aria-label="Spacecraft orbiting the moon" />
      <header>
        <div>
          <h1>Thrust Away!</h1>
          <small>01 · Lunar orbit</small>
        </div>
        <nav>
          <Music started={started} />
          <button data-pause disabled={!started}>
            <FiPause />
            <FiPlay />
            <span>Pause</span>
          </button>
          <button
            data-reset
            disabled={!started}
            aria-label="Restart"
            title="Restart"
          >
            <FiRotateCcw />
            <span>Restart</span>
          </button>
          <Link to="/games" aria-label="Exit" title="Exit">
            <FiLogOut />
            <span>Exit</span>
          </Link>
        </nav>
      </header>
      {!started && (
        <button className="briefing" onClick={() => setStarted(true)}>
          <span className="briefing-card">
            <small>01 / Lunar orbit</small>
            <strong>Fly through all 3 gates</strong>
            <span>Follow the numbers. Aim for the glowing green gate.</span>
            <span>Avoid the moon. A red path means impact.</span>
            <b>
              <FiPlay /> Press any key or tap to launch
            </b>
          </span>
        </button>
      )}
      <div className="mission" hidden={!started}>
        Gates · <strong>0 / 3</strong>
      </div>
      <div className="result" role="status"></div>
      <aside>
        <output />
      </aside>
      <footer>
        <section>
          {["Speed · km/s", "Altitude · km", "Gravity · km/s²"].map((label) => (
            <div key={label}>
              {label}
              <output />
            </div>
          ))}
        </section>
        <div className="guide">
          <b>Hold to thrust</b> toward pointer
          <br /> A / D turn · W thrust · S brake
          <br />
          Scroll to zoom · P pause · R restart
        </div>
      </footer>
    </main>
  );
}
