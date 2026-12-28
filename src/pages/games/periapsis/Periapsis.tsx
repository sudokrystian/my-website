import { courses, poultryInMotion } from "./course";
import { FaRocket, FaTrophy, FaStar } from "react-icons/fa";
import PageMeta from "../../../components/page-meta/PageMeta";
import { Music } from "./Music";
import { FiPause, FiPlay, FiRotateCcw, FiLogOut } from "react-icons/fi";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { fly } from "./flight";
import "./periapsis.scss";

const DevLevelPicker = import.meta.env.DEV
  ? lazy(() => import("./DevLevelPicker"))
  : null;

export default function Periapsis() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const restart = useRef<HTMLButtonElement>(null);
  const [level, setLevel] = useState(0);
  const [won, setWon] = useState(false);
  const course = courses[level];
  const next = courses[level + 1];
  const title = "0" + (level + 1) + " · " + course.name;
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
  useEffect(
    () => fly(canvas.current!, hud.current!, started, course, setWon),
    [started, course],
  );
  return (
    <main className="periapsis" ref={hud}>
      <PageMeta
        title="Thrust Away!"
        description="Pilot a spacecraft through orbital gates around the Moon, Mars and Jupiter."
      />
      <canvas ref={canvas} aria-label={`Spacecraft orbiting ${course.body}`} />
      <header>
        <div>
          <h1>Thrust Away!</h1>
          <small>{title}</small>
        </div>
        <nav>
          <Music started={started} chicken={course === poultryInMotion} />
          <button data-pause disabled={!started}>
            <FiPause />
            <FiPlay />
            <span>Pause</span>
          </button>
          <button
            ref={restart}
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
          <span className="mission-panel briefing-card">
            <span className="mission-emblem" aria-hidden="true">
              <FaStar />
              <FaRocket />
              <FaStar />
            </span>
            <strong>{course.name}</strong>
            <span>Coast through gate 1, then steer toward gate 2.</span>
            <span>Avoid {course.body}. A red path means impact.</span>
            <b>
              <FiPlay /> Press any key or tap to launch
            </b>
          </span>
        </button>
      )}
      {!started && DevLevelPicker && (
        <Suspense fallback={null}>
          <DevLevelPicker
            onLaunch={(index) => {
              setLevel(index);
              setStarted(true);
            }}
          />
        </Suspense>
      )}
      <div className="mission" hidden={!started}>
        Gates · <strong>0 / {course.gates.length}</strong>
        <span hidden>{course.hint}</span>
      </div>
      <div className="result impact" role="status"></div>
      {won && (
        <div className="mission-panel victory">
          <div className="mission-emblem" aria-hidden="true">
            <FaStar />
            <FaTrophy />
            <FaStar />
          </div>
          <div role="status">
            <h2>{next ? "Mission complete!" : "Victory!"}</h2>
            <p>
              {course.name} · All {course.gates.length} gates cleared
            </p>
          </div>
          <button
            onClick={() => {
              if (next) {
                setWon(false);
                setLevel(level + 1);
              } else {
                restart.current?.click();
              }
            }}
          >
            {next ? (
              <>Next · {next.name} →</>
            ) : (
              <>
                <FiRotateCcw /> Fly again
              </>
            )}
          </button>
        </div>
      )}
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
