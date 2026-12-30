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
    title: "Thrust Away!",
    description: "Escape the Solar System. Avoid the chickens.",
    polish: "Ucieknij z Układu Słonecznego. Uważaj na kurczaki.",
    image: thrustAway,
    link: "/thrust-away",
    featured: true,
  },
  {
    title: "Tetris",
    description: "Clear the lines before the blocks reach the top!",
    polish: "Usuwaj linie, zanim klocki sięgną góry!",
    image: blocks,
    theme: "neon-blocks",
    link: "/tetris",
  },
  {
    title: "Froggers",
    description: "Leap through the forest and fight your way back to the pond.",
    polish: "Przeskakuj przeszkody i wywalcz sobie drogę przez las do stawu.",
    image: forest,
    theme: "emerald-forest",
    link: "/froggers",
    desktopOnly: true,
  },
];

export default function Games() {
  const { pl, url } = useLanguage();
  const froggersSupported = useFroggersSupport();
  return (
    <main className="games-page orbit-page">
      <PageMeta
        title={pl ? "Gry" : "Games"}
        description={
          pl
            ? "Zagraj w Thrust Away!, Tetris i Froggers. Gry przeglądarkowe stworzone w React i Unity."
            : "Play Thrust Away!, Tetris and Froggers — browser games built with React and Unity."
        }
      />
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
                      <FaStar aria-hidden="true" />{" "}
                      {pl ? "Polecana gra" : "Featured game"}
                    </span>
                  )}
                  <h2>{game.title}</h2>
                  <p>{pl ? game.polish : game.description}</p>
                  <div className="game-launch">
                    {!unavailable && (
                      <span className="game-play">
                        <FaPlay aria-hidden="true" />
                        {pl
                          ? game.featured
                            ? "Zagraj teraz"
                            : "Zagraj"
                          : game.featured
                            ? "Play now"
                            : "Play"}
                      </span>
                    )}
                    <span className="game-devices">
                      <FiMonitor aria-hidden="true" />
                      {!game.desktopOnly && <FiSmartphone aria-hidden="true" />}
                      {pl
                        ? game.desktopOnly
                          ? "Tylko komputer"
                          : "Komputer i telefon"
                        : game.desktopOnly
                          ? "Desktop only"
                          : "Desktop & mobile"}
                    </span>
                    {unavailable &&
                      (pl ? "Wymagana klawiatura" : "Keyboard required")}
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
