import { useLanguage } from "../../../shared/language/language";
import { useReducer, useRef } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import kluska from "../../../assets/my_pictures/new/kluska.webp";
import sea from "../../../assets/my_pictures/new/sea.webp";
import beer from "../../../assets/my_pictures/new/beer.webp";
import iceland from "../../../assets/my_pictures/new/iceland.webp";
import cave from "../../../assets/my_pictures/new/cave.webp";
import "../styles/about-gallery.scss";

const photos = [
  {
    src: kluska,
    alt: "Krystian relaxing with an orange cat",
    altPl: "Krystian odpoczywa z rudym kotem",
    caption: "My favorite Project Manager",
    captionPl: "Mój ulubiony kierownik projektu",
  },
  {
    src: sea,
    alt: "Krystian with arms outstretched above a sunlit bay",
    altPl: "Krystian z rozłożonymi rękami nad słoneczną zatoką",
    caption: "One day after the release",
    captionPl: "Dzień po wdrożeniu",
  },
  {
    src: beer,
    alt: "Krystian standing beside a giant wooden barrel",
    altPl: "Krystian przy ogromnej drewnianej beczce",
    caption: "One hour after the release",
    captionPl: "Godzinę po wdrożeniu",
  },
  {
    src: iceland,
    alt: "Krystian leaning sideways on the coast of Iceland",
    altPl: "Krystian przechyla się na bok na wybrzeżu Islandii",
    caption:
      "When your junior accidently commits to production on Friday at 5 PM",
    captionPl:
      "Kiedy junior przez przypadek wrzuca zmiany na produkcję w piątek o 17:00",
  },
  {
    src: cave,
    alt: "Krystian giving two thumbs up in a cave",
    altPl: "Krystian pokazuje dwa kciuki w górę w jaskini",
    caption: "Which backend developer doesn't love his cave?",
    captionPl: "Który backendowiec nie kocha swojej jaskini?",
  },
];

const count = photos.length;
const wrap = (index: number) => (index + count) % count;

type Gallery = {
  active: number;
  status: Partial<Record<number, "loading" | "ready" | "failed">>;
};
type Action = { index: number; type: "select" | "ready" | "failed" };

function updateGallery(state: Gallery, { index, type }: Action): Gallery {
  if (type === "select" && index === state.active) return state;
  const active = type === "select" ? index : state.active;
  const status = { ...state.status };
  if (type !== "select") status[index] = type;

  // Keep the first request exclusive, even if the visitor swipes immediately.
  // A failure also releases the queue so that the other photos remain usable.
  if (status[0] !== "loading") {
    if (!status[active]) {
      status[active] = "loading";
    } else if (!Object.values(status).includes("loading")) {
      const neighbor = [wrap(active + 1), wrap(active - 1)].find(
        (i) => !status[i],
      );
      if (neighbor !== undefined) status[neighbor] = "loading";
    }
  }
  return { active, status };
}

export default function AboutGallery() {
  const { pl } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  const [{ active, status }, dispatch] = useReducer(updateGallery, {
    active: 0,
    status: { 0: "loading" },
  });

  function goTo(index: number) {
    const target = wrap(index);
    const element = track.current!;
    element.scrollTo({
      left: target * element.clientWidth,
      // Avoid scrolling through every intermediate photo on wrap or dot jumps.
      behavior: Math.abs(target - active) === 1 ? "auto" : "instant",
    });
  }

  return (
    <section
      className="about-gallery"
      aria-label={pl ? "Zdjęcia prywatne" : "Personal photos"}
      aria-roledescription={pl ? "karuzela" : "carousel"}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        goTo(active + (event.key === "ArrowRight" ? 1 : -1));
      }}
    >
      <div
        className="gallery-track"
        ref={track}
        onScroll={({ currentTarget }) => {
          const { scrollLeft, clientWidth } = currentTarget;
          if (!clientWidth) return;
          const index = Math.round(scrollLeft / clientWidth);
          if (index >= 0 && index < count && index !== active)
            dispatch({ type: "select", index });
        }}
      >
        {photos.map(({ src, alt, altPl }, index) => (
          <div
            className="gallery-slide"
            key={src}
            aria-hidden={index !== active}
          >
            {status[index] === "failed" ? (
              <span>{pl ? "Zdjęcie niedostępne" : "Photo unavailable"}</span>
            ) : (
              <>
                {status[index] !== "ready" && (
                  <span>{pl ? "Wczytywanie zdjęcia…" : "Loading photo…"}</span>
                )}
                {status[index] && (
                  <img
                    src={src}
                    alt={pl ? altPl : alt}
                    fetchPriority={
                      index === 0 || index === active ? "high" : "low"
                    }
                    onLoad={async ({ currentTarget }) => {
                      try {
                        await currentTarget.decode();
                        dispatch({ type: "ready", index });
                      } catch {
                        dispatch({ type: "failed", index });
                      }
                    }}
                    onError={() => dispatch({ type: "failed", index })}
                  />
                )}
              </>
            )}
          </div>
        ))}
      </div>
      <p className="gallery-caption" aria-live="polite" aria-atomic="true">
        <span className="visually-hidden">
          {pl ? "Zdjęcie" : "Photo"} {active + 1} {pl ? "z" : "of"} {count}
          .{" "}
        </span>
        {photos.map(({ caption, captionPl }, i) => (
          <span key={caption} aria-hidden={i !== active}>
            {pl ? captionPl : caption}
          </span>
        ))}
      </p>
      <button
        type="button"
        className="gallery-prev"
        aria-label={pl ? "Poprzednie zdjęcie" : "Previous picture"}
        onClick={() => goTo(active - 1)}
      >
        <FaAngleLeft />
      </button>
      <div className="gallery-dots">
        {photos.map(({ src }, i) => (
          <button
            key={src}
            type="button"
            aria-label={pl ? `Pokaż zdjęcie ${i + 1}` : `Show photo ${i + 1}`}
            aria-current={active === i ? "true" : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <button
        type="button"
        className="gallery-next"
        aria-label={pl ? "Następne zdjęcie" : "Next picture"}
        onClick={() => goTo(active + 1)}
      >
        <FaAngleRight />
      </button>
    </section>
  );
}
