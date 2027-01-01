import { useTranslation } from "react-i18next";
import { useLanguage } from "../../shared/language/language";
import { FaPlay, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FiMonitor, FiSmartphone } from "react-icons/fi";
import { useFroggersSupport } from "./froggers-game/useFroggersSupport";
import GamesSky from "./components/GamesSky";
import PageMeta from "../../components/page-meta/PageMeta";
import ResponsiveBackground from "../../shared/components/ResponsiveBackground/ResponsiveBackground";
import frontier1280 from "./assets/neon-frontier-1280.webp";
import frontier1920 from "./assets/neon-frontier-1920.webp";
import frontier2560 from "./assets/neon-frontier-2560.webp";
import frontier3840 from "./assets/neon-frontier-3840.webp";
import frontier5120 from "./assets/neon-frontier-5120.webp";
import forest from "./assets/forest.webp";
import blocks from "./assets/blocks.webp";
import thrustAway from "./assets/thrust-away.webp";
import "./styles/games.scss";

const games = [
  {
    id: "thrustAway" as const,
    image: thrustAway,
    link: "/thrust-away",
    featured: true,
  },
  {
    id: "tetris" as const,
    image: blocks,
    theme: "neon-blocks",
    link: "/tetris",
  },
  {
    id: "froggers" as const,
    image: forest,
    theme: "emerald-forest",
    link: "/froggers",
    desktopOnly: true,
  },
];

export default function Games() {
  const { url } = useLanguage();
  const { t } = useTranslation("games");
  const froggersSupported = useFroggersSupport();
  return (
    <main className="games-page orbit-page">
      <PageMeta title={t("title")} description={t("description")} />
      <ResponsiveBackground
        className="neon-frontier"
        src={frontier1920}
        sizes="max(100vw, 600px)"
        variants={{
          1280: frontier1280,
          1920: frontier1920,
          2560: frontier2560,
          3840: frontier3840,
          5120: frontier5120,
        }}
      />
      <GamesSky />
      <div className="games-content">
        <div className="games-list">
          {games.map((game) => {
            const unavailable = game.desktopOnly && !froggersSupported;
            const className = game.featured
              ? "game-card featured-game"
              : `game-card arcade-game ${game.theme}`;
            const content = (
              <>
                <img src={game.image} alt="" />
                <div className="game-info">
                  {game.featured && (
                    <span className="game-feature">
                      <FaStar aria-hidden="true" /> {t("featured")}
                    </span>
                  )}
                  <h2>{t(`${game.id}.title`)}</h2>
                  <p>{t(`${game.id}.summary`)}</p>
                  <div className="game-launch">
                    {!unavailable && (
                      <span className="game-play">
                        <FaPlay aria-hidden="true" />
                        {t(game.featured ? "playNow" : "play")}
                      </span>
                    )}
                    <span className="game-devices">
                      <FiMonitor aria-hidden="true" />
                      {!game.desktopOnly && <FiSmartphone aria-hidden="true" />}
                      {t(game.desktopOnly ? "desktopOnly" : "desktopMobile")}
                    </span>
                    {unavailable && t("keyboard")}
                  </div>
                </div>
              </>
            );
            return unavailable ? (
              <article key={game.link} className={className}>
                {content}
              </article>
            ) : (
              <Link key={game.link} to={url(game.link)} className={className}>
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
