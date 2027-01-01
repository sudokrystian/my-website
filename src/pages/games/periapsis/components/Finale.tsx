import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaRocket, FaStar, FaTrophy } from "react-icons/fa";
import { FiClock, FiFilm, FiLogOut, FiSkipForward } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../../shared/language/language";
import { formatTime } from "../game/scores";

type Props = {
  muted: boolean;
  time: number;
  best?: number;
  onPlayAgain: () => void;
};

export function Finale({ muted, time, best, onPlayAgain }: Props) {
  const { t } = useTranslation("periapsis");
  const { language, url } = useLanguage();
  const [playing, setPlaying] = useState(true);
  const film = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!playing) return;
    function finished(event: MessageEvent) {
      if (
        event.origin === location.origin &&
        event.source === film.current?.contentWindow &&
        event.data === "periapsis:ending-complete"
      )
        setPlaying(false);
    }
    window.addEventListener("message", finished);
    return () => window.removeEventListener("message", finished);
  }, [playing]);

  if (playing)
    return (
      <>
        <iframe
          ref={film}
          src={`/cinematics/ending.html?autoplay&lang=${language}&muted=${muted ? 1 : 0}`}
          title={t("victory.escape")}
          allow="autoplay"
        />
        <nav>
          <button onClick={() => setPlaying(false)}>
            {t("finale.skip")} <FiSkipForward />
          </button>
          <Link to={url("/games")} aria-label={t("menu.exit")}>
            <FiLogOut />
          </Link>
        </nav>
      </>
    );

  return (
    <section className="mission-panel debrief">
      <div className="mission-emblem" aria-hidden="true">
        <FaStar />
        <FaTrophy />
        <FaStar />
      </div>
      <h2>{t("finale.cliffhanger")}</h2>
      <dl className="finish-times">
        <div>
          <dt>
            <FiClock />
            {t(best === undefined ? "finale.practice" : "finale.time")}
          </dt>
          <dd>{formatTime(time)}</dd>
        </div>
        {best !== undefined && (
          <div>
            <dt>
              <FaTrophy />
              {t("finale.best")}
            </dt>
            <dd>{formatTime(best)}</dd>
          </div>
        )}
      </dl>
      <button autoFocus onClick={onPlayAgain}>
        <FaRocket />
        {t("finale.play")}
      </button>
      <button className="replay-film" onClick={() => setPlaying(true)}>
        <FiFilm />
        {t("finale.replay")}
      </button>
      <Link to={url("/games")}>
        <FiLogOut />
        {t("finale.games")}
      </Link>
    </section>
  );
}
