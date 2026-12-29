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
    caption: "My favorite Project Manager",
  },
  {
    src: sea,
    alt: "Krystian with arms outstretched above a sunlit bay",
    caption: "One day after the release",
  },
  {
    src: beer,
    alt: "Krystian standing beside a giant wooden barrel",
    caption: "One hour after the release",
  },
  {
    src: iceland,
    alt: "Krystian leaning sideways on the coast of Iceland",
    caption:
      "When your junior accidently commits to production on Friday at 5 PM",
  },
  {
    src: cave,
    alt: "Krystian giving two thumbs up in a cave",
    caption: "Which backend developer doesn't love his cave?",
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
      aria-label="Personal photos"
      aria-roledescription="carousel"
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
        {photos.map(({ src, alt }, index) => (
          <div
            className="gallery-slide"
            key={src}
            aria-hidden={index !== active}
          >
            {status[index] === "failed" ? (
              <span>Photo unavailable</span>
            ) : (
              <>
                {status[index] !== "ready" && <span>Loading photo…</span>}
                {status[index] && (
                  <img
                    src={src}
                    alt={alt}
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
          Photo {active + 1} of {count}.{" "}
        </span>
        {photos.map(({ caption }, i) => (
          <span key={caption} aria-hidden={i !== active}>
            {caption}
          </span>
        ))}
      </p>
      <button
        type="button"
        className="gallery-prev"
        aria-label="Previous picture"
        onClick={() => goTo(active - 1)}
      >
        <FaAngleLeft />
      </button>
      <div className="gallery-dots">
        {photos.map(({ src }, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            aria-current={active === i ? "true" : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <button
        type="button"
        className="gallery-next"
        aria-label="Next picture"
        onClick={() => goTo(active + 1)}
      >
        <FaAngleRight />
      </button>
    </section>
  );
}
