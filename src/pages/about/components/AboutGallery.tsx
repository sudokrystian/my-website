import { useTranslation } from "react-i18next";
import { useReducer, useRef } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import kluska from "../../../assets/my_pictures/new/kluska.webp";
import sea from "../../../assets/my_pictures/new/sea.webp";
import beer from "../../../assets/my_pictures/new/beer.webp";
import iceland from "../../../assets/my_pictures/new/iceland.webp";
import cave from "../../../assets/my_pictures/new/cave.webp";
import "../styles/about-gallery.scss";
import KluskaHunt from "./KluskaHunt";

const photos = [
  {
    src: kluska,
    id: "kluska",
  },
  {
    src: sea,
    id: "sea",
  },
  {
    src: beer,
    id: "beer",
  },
  {
    src: iceland,
    id: "iceland",
  },
  {
    src: cave,
    id: "cave",
  },
] as const;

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
  const { t } = useTranslation("about");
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
      aria-label={t("gallery.name")}
      aria-roledescription={t("gallery.carousel")}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        goTo(active + (event.key === "ArrowRight" ? 1 : -1));
      }}
    >
      <KluskaHunt enabled={active === 0 && status[0] === "ready"} />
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
        {photos.map(({ src, id }, index) => (
          <div
            className="gallery-slide"
            key={src}
            aria-hidden={index !== active}
          >
            {status[index] === "failed" ? (
              <span>{t("gallery.failed")}</span>
            ) : (
              <>
                {status[index] !== "ready" && (
                  <span>{t("gallery.loading")}</span>
                )}
                {status[index] && (
                  <img
                    src={src}
                    alt={t(`gallery.${id}.alt`)}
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
          {t("gallery.position", { number: active + 1, total: count })}.{" "}
        </span>
        {photos.map(({ id }, i) => (
          <span key={id} aria-hidden={i !== active}>
            {t(`gallery.${id}.caption`)}
          </span>
        ))}
      </p>
      <button
        type="button"
        className="gallery-prev"
        aria-label={t("gallery.previous")}
        onClick={() => goTo(active - 1)}
      >
        <FaAngleLeft />
      </button>
      <div className="gallery-dots">
        {photos.map(({ src }, i) => (
          <button
            key={src}
            type="button"
            aria-label={t("gallery.show", { number: i + 1 })}
            aria-current={active === i ? "true" : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <button
        type="button"
        className="gallery-next"
        aria-label={t("gallery.next")}
        onClick={() => goTo(active + 1)}
      >
        <FaAngleRight />
      </button>
    </section>
  );
}
