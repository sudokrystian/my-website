import { useLanguage } from "../../../shared/language/language";
import { useId, useState, type CSSProperties } from "react";
import { FaStar } from "react-icons/fa";
import "../styles/hobbies-section.scss";

const hobbies = [
  {
    label: "Music",
    labelPl: "Muzyka",
    caption: "Ukulele addict",
    captionPl: "Nie rozstaję się z ukulele",
    color: "#bca4ff",
    path: "M43 69 35 78 22 79 16 72 23 64 34 61 43 63 43 22 94 10 94 57 86 66 73 67 67 60 74 52 85 49 94 51 M43 35 94 23",
  },
  {
    label: "Gaming",
    labelPl: "Gry",
    caption: "RPG and Strategy",
    captionPl: "RPG i strategie",
    color: "#67dfff",
    path: "M60 24 38 19 24 24 17 39 10 66 15 73 24 72 39 57 81 57 96 72 105 73 110 66 103 39 96 24 82 19 60 24 M29 40 47 40 M38 31 38 49 M78 44 88 35",
  },
  {
    label: "Hiking",
    labelPl: "Górskie wędrówki",
    caption: "The higher, the better",
    captionPl: "Im wyżej, tym lepiej",
    color: "#5ce4c5",
    path: "M7 72 36 30 48 46 69 12 112 72 7 72 M48 46 32 72 M54 36 64 32 72 40 78 30 85 34",
  },
  {
    label: "Reading",
    labelPl: "Książki",
    caption: "Fantasy Escapism",
    captionPl: "Ucieczka w świat fantasy",
    color: "#ffcb81",
    path: "M60 75 40 65 15 63 15 17 39 19 60 29 81 19 105 17 105 63 80 65 60 75 60 29 M26 34 40 36 49 41 M71 41 80 36 94 34",
  },
  {
    label: "Coding",
    labelPl: "Programowanie",
    caption: "Side projects forever",
    captionPl: "Zawsze jakiś projekt na boku",
    color: "#81bdff",
    path: "M36 22 10 45 36 68 M49 78 71 12 M84 22 110 45 84 68",
  },
  {
    label: "Travel",
    labelPl: "Podróże",
    caption: "World nomad",
    captionPl: "Obywatel świata",
    color: "#ffab91",
    path: "M12 38 108 11 76 78 54 57 36 70 36 50 12 38 M36 50 108 11 54 57 36 70",
  },
  {
    label: "Consciousness",
    labelPl: "Świadomość",
    caption: "Philosophy and Psychology",
    captionPl: "Filozofia i psychologia",
    color: "#ddabff",
    path: "M6 45 29 25 60 15 91 25 114 45 91 65 60 75 29 65 6 45 M60 27 76 36 76 54 60 63 44 54 44 36 60 27 M58 45 62 45",
  },
  {
    label: "Nerd",
    labelPl: "Geek",
    caption: "D&D and board games",
    captionPl: "D&D i planszówki",
    color: "#ff94be",
    path: "M60 6 94 25 94 65 60 84 26 65 26 25 60 6 60 20 86 59 34 59 60 20 26 25 34 59 26 65 M34 59 60 84 86 59 94 65 M86 59 94 25 60 20",
  },
];

function Constellation({ path }: { path: string }) {
  // Put a star at every vertex, including the ends of disconnected strokes.
  const id = useId();
  const star = `url(#${id})`;
  return (
    <svg className="constellation" viewBox="0 0 120 90" aria-hidden="true">
      <defs>
        <marker
          id={id}
          markerUnits="userSpaceOnUse"
          markerWidth="8"
          markerHeight="8"
          refX="4"
          refY="4"
        >
          <circle cx="4" cy="4" r="2.4" fill="currentColor" />
          <circle cx="4" cy="4" r="1.25" fill="white" />
        </marker>
      </defs>
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        markerStart={star}
        markerMid={star}
        markerEnd={star}
      />
      <path
        className="star-trace"
        d={path}
        pathLength="1"
        fill="none"
        stroke="white"
      />
    </svg>
  );
}

export default function HobbiesSection() {
  const { pl } = useLanguage();
  const [lit, setLit] = useState<string[]>([]);
  const complete = lit.length === hobbies.length;

  function toggle(label: string) {
    setLit((current) =>
      current.includes(label)
        ? current.filter((name) => name !== label)
        : [...current, label],
    );
  }

  return (
    <>
      <div className="hobby-progress" role="status">
        <FaStar aria-hidden="true" />
        {pl
          ? complete
            ? "Wszystkie gwiazdozbiory świecą!"
            : "Rozświetl gwiazdozbiory"
          : complete
            ? "All constellations lit!"
            : "Light up the constellations"}
        <span>
          {lit.length} / {hobbies.length}
        </span>
      </div>
      <div className="hobbies-grid">
        {hobbies.map(({ label, caption, labelPl, captionPl, color, path }) => (
          <button
            type="button"
            className="hobby-card"
            key={label}
            aria-pressed={lit.includes(label)}
            onClick={() => toggle(label)}
            style={{ "--star": color } as CSSProperties}
          >
            <Constellation path={path} />
            <span className="hobby-label">{pl ? labelPl : label}</span>
            <span className="hobby-caption">{pl ? captionPl : caption}</span>
          </button>
        ))}
        {complete && <span className="shooting-star" aria-hidden="true" />}
      </div>
    </>
  );
}
