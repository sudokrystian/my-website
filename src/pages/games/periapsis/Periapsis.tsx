import { useTranslation } from "react-i18next";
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
  useMemo,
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
  const { t, i18n } = useTranslation("periapsis");
  const flight = useMemo(() => t("flight", { returnObjects: true }), [t]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hud = useRef<HTMLDivElement>(null);
  const restart = useRef<HTMLButtonElement>(null);
  const [level, setLevel] = useState(0);
  const [result, setResult] = useState<FlightResult>(null);
  const course = courses[level];
  const next = courses[level + 1];
  const current = t(`levels.${course.id}`, { returnObjects: true });
  const title = "0" + (level + 1) + " · " + current.name;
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
      fly(canvas.current!, hud.current!, started, course, flight, (...args) =>
        finish(...args),
      ),
    [started, course, flight],
  );
  return (
    <main lang={i18n.language} className="periapsis" ref={hud}>
      <PageMeta title="Thrust Away!" description={t("description")} />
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
      <canvas ref={canvas} aria-label={t("orbit", { body: current.orbit })} />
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
            <span>{t("flight.pause")}</span>
          </button>
          <button
            ref={restart}
            data-reset
            disabled={!started}
            aria-label={t("menu.restart")}
            title={t("menu.restart")}
          >
            <FiRotateCcw />
            <span>{t("menu.restart")}</span>
          </button>
          <Link
            to={url("/games")}
            aria-label={t("menu.exit")}
            title={t("menu.exit")}
          >
            <FiLogOut />
            <span>{t("menu.exit")}</span>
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
            <span className="invasion-alert">{t("briefing.alert")}</span>
            <strong>{t("briefing.goal")}</strong>
            <span className="objective">{t("briefing.gates")}</span>
            <span className="objective">{t("briefing.avoid")}</span>
            <span className="flight-guide">
              <span className="launch-default">
                <FiMousePointer /> {t("briefing.mouse")}
              </span>
              <span className="launch-touch">
                <FiSmartphone /> {t("briefing.touch")}
              </span>
              <span className="control-alternative">
                <span className="launch-default">{t("briefing.keyboard")}</span>
                <span className="launch-touch">{t("briefing.buttons")}</span>
              </span>
              <span className="control-row">
                <span>
                  <span className="launch-default">
                    <kbd>A</kbd> <kbd>D</kbd>
                  </span>
                  <span className="launch-touch">
                    <FiRotateCcw /> <FiRotateCw />
                  </span>
                  {t("controls.turn")}
                </span>
                <span>
                  <kbd className="launch-default">W</kbd>
                  <span className="launch-touch">
                    <FaRocket />
                  </span>
                  {t("controls.thrust")}
                </span>
                <span>
                  <kbd className="launch-default">S</kbd>
                  <span className="launch-touch">
                    <FiChevronsDown />
                  </span>
                  {t("controls.brake")}
                </span>
              </span>
            </span>
            <Scoreboard scores={scores} />
            <b>
              <FiPlay />
              <span className="launch-default">{t("briefing.launch")}</span>
              <span className="launch-touch">{t("briefing.tap")}</span>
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
        {t("hud.gates")} · <strong>0 / {course.gates.length}</strong>
        <span className="course-hint" hidden />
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
              src={
                result === "chicken" || result === "spit"
                  ? chickenFlu
                  : explodingShip
              }
              alt=""
            />
            <FaStar />
          </div>
          <div role="status">
            <h2>{t("failure.title")}</h2>
            <p>
              {result === "planet"
                ? t("failure.planet", { body: current.collision })
                : t(`failure.${result}`)}
            </p>
          </div>
          <button onClick={() => restart.current?.click()}>
            <FiRotateCcw /> {t("failure.retry")}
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
            <h2>{t(next ? "victory.complete" : "victory.win")}</h2>
            <p>
              {unranked || !run
                ? t("victory.practice")
                : t("victory.time", {
                    name: current.name,
                    time: formatTime(run.times[level]),
                    total: formatTime(total(run)),
                  })}
            </p>
          </div>
          {!unranked && <Scoreboard scores={scores} current={run} />}
          {next?.body === "Jupiter" && (
            <div className="planet-warning" role="note">
              <h3>
                <FiAlertTriangle aria-hidden="true" />
                {t("victory.jupiter")}
              </h3>
              <p>{t("victory.drag")}</p>
            </div>
          )}
          {next?.body === "Saturn" && (
            <div className="planet-warning" role="note">
              <h3>
                <span aria-hidden="true">🪐</span>
                {t("victory.saturn", { name: t(`levels.${next.id}.name`) })}
              </h3>
              <p>{t("victory.flock")}</p>
              <p>
                <em>{t("victory.rings")}</em>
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
              <>{t("victory.next", { name: t(`levels.${next.id}.name`) })}</>
            ) : (
              <>
                <FiRotateCcw /> {t("victory.again")}
              </>
            )}
          </button>
        </div>
      )}
      <aside>
        <output />
      </aside>
      <div className="touch-controls" hidden={!started || !!result}>
        <button data-control="KeyA" aria-label={t("controls.left")}>
          <FiRotateCcw />
        </button>
        <button data-control="KeyD" aria-label={t("controls.right")}>
          <FiRotateCw />
        </button>
        <button data-control="KeyS">
          <FiChevronsDown /> {t("controls.brake")}
        </button>
        <button data-control="KeyW">
          <FaRocket /> {t("controls.thrust")}
        </button>
      </div>
      <footer>
        <section className="telemetry" aria-label={t("hud.instruments")}>
          <div>
            <span className="instrument">
              <FiClock aria-hidden="true" /> {t("hud.time")}
            </span>
            <output className="level-time" aria-live="off">
              0:00.00
            </output>
            <span className="reading">
              {t("hud.level", { number: level + 1 })}
            </span>
          </div>
          <div className="flight-zone">
            <span className="instrument">
              <FiLayers aria-hidden="true" /> {t("hud.zone")}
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
              {t("hud.gravity")}
            </span>
            <span className="measurement">
              <output aria-label={t("hud.relative")}>
                {course.gravityScale.toLocaleString(i18n.language, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                ×
              </output>
            </span>
            <span className="reading">{current.gravity}</span>
          </div>
        </section>
        <div className="guide">
          <b>{t("controls.hold")}</b> {t("controls.direction")}
          <br /> {t("controls.keys")}
          <br />
          {t("controls.shortcuts")}
        </div>
      </footer>
    </main>
  );
}
