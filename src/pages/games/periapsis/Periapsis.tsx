import { useLanguage } from "../../../shared/language/language";
import { zones } from "./game/telemetry";
import { courses } from "./game/course";
import { FaRocket, FaTrophy, FaStar } from "react-icons/fa";
import PageMeta from "../../../components/page-meta/PageMeta";
import ResponsiveBackground from "../../../shared/components/ResponsiveBackground/ResponsiveBackground";
import sky1280 from "./assets/images/sky-wide-1280.webp";
import sky1920 from "./assets/images/sky-wide-1920.webp";
import sky2560 from "./assets/images/sky-wide-2560.webp";
import sky3840 from "./assets/images/sky-wide-3840.webp";
import portrait900 from "./assets/images/sky-portrait-900.webp";
import portrait1440 from "./assets/images/sky-portrait-1440.webp";
import { Music } from "./components/Music";
import {
  FiAlertTriangle,
  FiChevronsDown,
  FiClock,
  FiLayers,
  FiLogOut,
  FiMousePointer,
  FiPause,
  FiPlay,
  FiRotateCcw,
  FiRotateCw,
  FiSmartphone,
  FiTarget,
} from "react-icons/fi";
import {
  lazy,
  Suspense,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import { fly, type FlightOutcome, type FlightResult } from "./game/flight";
import {
  formatTime,
  loadScores,
  saveScore,
  total,
  type Run,
} from "./game/scores";
import { Scoreboard } from "./components/Scoreboard";
import chickenFlu from "./assets/images/chicken-flu.svg";
import explodingShip from "./assets/images/exploding-ship.svg";
import meteor from "./assets/images/meteor.webp";
import "./styles/periapsis.scss";
import "./styles/touch-controls.scss";
import "./styles/telemetry.scss";

const DevLevelPicker = import.meta.env.DEV
  ? lazy(() => import("./components/DevLevelPicker"))
  : null;

export default function Periapsis() {
  const { url } = useLanguage();
  const canvas = useRef<HTMLCanvasElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const restart = useRef<HTMLButtonElement>(null);
  const [level, setLevel] = useState(0);
  const [result, setResult] = useState<FlightResult>(null);
  const course = courses[level];
  const next = courses[level + 1];
  const title = "0" + (level + 1) + " · " + course.name;
  const [started, setStarted] = useState(false);
  const [scores, setScores] = useState(loadScores);
  const [run, setRun] = useState<Run | null>(null);
  const [practice, setPractice] = useState(false);
  const unranked =
    practice || (import.meta.env.DEV && course.body === "Uranus");
  const finish = useEffectEvent((...[outcome, time]: FlightOutcome) => {
    if (outcome === "victory" && !unranked) {
      const completed = {
        id: run?.id ?? Date.now(),
        times: [...(run?.times.slice(0, level) ?? []), time],
      };
      setRun(completed);
      setScores(saveScore(scores, completed));
    }
    setResult(outcome);
  });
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
    () =>
      fly(canvas.current!, hud.current!, started, course, (...args) =>
        finish(...args),
      ),
    [started, course],
  );
  return (
    <main lang="en" className="periapsis" ref={hud}>
      <PageMeta
        title="Thrust Away!"
        description="Pilot a spacecraft through orbital gates around the Moon, Mars, Jupiter and Saturn."
      />
      <ResponsiveBackground
        className="flight-sky"
        src={sky1920}
        sizes="max(100vw, 177.78vh)"
        variants={{
          1280: sky1280,
          1920: sky1920,
          2560: sky2560,
          3840: sky3840,
        }}
      >
        <source
          media="(orientation: portrait)"
          sizes="max(100vw, 50vh)"
          srcSet={`${portrait900} 900w, ${portrait1440} 1440w`}
        />
      </ResponsiveBackground>
      <canvas ref={canvas} aria-label={`Spacecraft orbiting ${course.body}`} />
      <div className="flight-frame" aria-hidden="true" />
      <header>
        <div>
          <h1>Thrust Away!</h1>
          <small>{title}</small>
        </div>
        <nav>
          <Music started={started} chicken={!!course.chickens} />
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
          <Link to={url("/games")} aria-label="Exit" title="Exit">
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
            <span className="invasion-alert">Aliens are invading!</span>
            <strong>Escape the Solar System!</strong>
            <span className="objective">
              Coast through gate 1, then aim for gate 2.
            </span>
            <span className="objective">
              Avoid {course.body}. A red path means impact.
            </span>
            <span className="flight-guide">
              <span className="launch-default">
                <FiMousePointer /> Aim with the mouse. Click and hold to thrust.
              </span>
              <span className="launch-touch">
                <FiSmartphone /> Hold and drag to steer and thrust.
              </span>
              <span className="control-alternative">
                <span className="launch-default">
                  You can also use your keyboard if you want to make it
                  harder...
                </span>
                <span className="launch-touch">
                  You can also use the buttons at the bottom if you want to make
                  it harder...
                </span>
              </span>
              <span className="control-row">
                <span>
                  <span className="launch-default">
                    <kbd>A</kbd> <kbd>D</kbd>
                  </span>
                  <span className="launch-touch">
                    <FiRotateCcw /> <FiRotateCw />
                  </span>
                  Turn
                </span>
                <span>
                  <kbd className="launch-default">W</kbd>
                  <span className="launch-touch">
                    <FaRocket />
                  </span>
                  Thrust
                </span>
                <span>
                  <kbd className="launch-default">S</kbd>
                  <span className="launch-touch">
                    <FiChevronsDown />
                  </span>
                  Brake
                </span>
              </span>
            </span>
            <Scoreboard scores={scores} />
            <b>
              <FiPlay />
              <span className="launch-default">
                Press any key or tap to launch
              </span>
              <span className="launch-touch">Tap to launch</span>
            </b>
          </span>
        </button>
      )}
      {!started && DevLevelPicker && (
        <Suspense fallback={null}>
          <DevLevelPicker
            onLaunch={(index) => {
              setPractice(true);
              setLevel(index);
              setStarted(true);
            }}
          />
        </Suspense>
      )}
      <div className="mission" hidden={!started}>
        Gates · <strong>0 / {course.gates.length}</strong>
        <span className="course-hint" hidden>
          {course.hint}
        </span>
        <span className="flight-alert" role="alert" hidden />
      </div>
      {result && result !== "victory" && (
        <div className="mission-panel failure">
          <div className="mission-emblem" aria-hidden="true">
            <FaStar />
            {result === "belt" && (
              <img className="meteor" src={meteor} alt="" />
            )}
            <img
              src={result === "chicken" ? chickenFlu : explodingShip}
              alt=""
            />
            <FaStar />
          </div>
          <div role="status">
            <h2>Mission failed!</h2>
            <p>
              {result === "belt"
                ? "You successfully escaped gravity. Unfortunately, you also discovered the asteroid belt."
                : result === "planet"
                  ? `I don't think your insurance covered crashing into ${course.body}. Gravity wins again!`
                  : "You caught a deadly case of space chicken flu!"}
            </p>
          </div>
          <button onClick={() => restart.current?.click()}>
            <FiRotateCcw /> Try again
          </button>
        </div>
      )}
      {result === "victory" && (
        <div className="mission-panel victory">
          <div className="mission-emblem" aria-hidden="true">
            <FaStar />
            <FaTrophy />
            <FaStar />
          </div>
          <div role="status">
            <h2>{next ? "Mission complete!" : "Victory!"}</h2>
            <p>
              {unranked || !run
                ? "Nice flying, pilot! Every gate cleared."
                : `${course.name} · ${formatTime(run.times[level])} · Total ${formatTime(total(run))}`}
            </p>
          </div>
          {!unranked && <Scoreboard scores={scores} current={run} />}
          {next?.body === "Jupiter" && (
            <div className="planet-warning" role="note">
              <h3>
                <FiAlertTriangle aria-hidden="true" />
                Entering Jupiter’s gravity well
              </h3>
              <p>
                Jupiter has the strongest gravity of any planet. Fly too low and
                atmospheric drag will DRAG YOU IN.
              </p>
            </div>
          )}
          {next?.body === "Saturn" && (
            <div className="planet-warning" role="note">
              <h3>
                <span aria-hidden="true">🪐</span>
                Next stop — {next.name}
              </h3>
              <p>
                Saturn’s gravity is weaker, but its rings are crawling with
                space chickens. Watch their flight paths and time your maneuvers
                carefully.
              </p>
              <p>
                <em>The rings are harmless. The chickens are not.</em>
              </p>
            </div>
          )}
          <button
            onClick={() => {
              setResult(null);
              if (next) {
                setLevel(level + 1);
              } else {
                setRun(null);
                setPractice(false);
                setLevel(0);
              }
            }}
          >
            {next ? (
              <>Next · {next.name} →</>
            ) : (
              <>
                <FiRotateCcw /> New run
              </>
            )}
          </button>
        </div>
      )}
      <aside>
        <output />
      </aside>
      <div className="touch-controls" hidden={!started || !!result}>
        <button data-control="KeyA" aria-label="Turn left">
          <FiRotateCcw />
        </button>
        <button data-control="KeyD" aria-label="Turn right">
          <FiRotateCw />
        </button>
        <button data-control="KeyS">
          <FiChevronsDown /> Brake
        </button>
        <button data-control="KeyW">
          <FaRocket /> Thrust
        </button>
      </div>
      <footer>
        <section className="telemetry" aria-label="Flight instruments">
          <div>
            <span className="instrument">
              <FiClock aria-hidden="true" /> Flight time
            </span>
            <output className="level-time" aria-live="off">
              0:00.00
            </output>
            <span className="reading">Level {level + 1}</span>
          </div>
          <div className="flight-zone">
            <span className="instrument">
              <FiLayers aria-hidden="true" /> Flight zone
            </span>
            <output />
            <span className="zone-meter reading" aria-hidden="true">
              {zones.map((zone) => (
                <span key={zone.label} data-risk={zone.risk} />
              ))}
            </span>
          </div>
          <div>
            <span className="instrument">
              <FiTarget aria-hidden="true" />
              Gravity
            </span>
            <span className="measurement">
              <output aria-label="Game gravity relative to the Moon">
                {course.gravityScale.toFixed(2)}×
              </output>
            </span>
            <span className="reading">
              {course.body === "the Moon"
                ? "Moon baseline"
                : `${course.body} vs Moon`}
            </span>
          </div>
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
