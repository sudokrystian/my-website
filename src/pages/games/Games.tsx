import { FaPlay, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import PageMeta from "../../components/page-meta/PageMeta";
import forest from "./assets/forest.webp";
import blocks from "./assets/blocks.webp";
import thrustAway from "./assets/thrust-away.webp";
import "./styles/games.scss";
import "./styles/chicken-mode.scss";

const games = [
  {
    title: "Thrust Away!",
    description: "Escape the Solar System. Avoid the chickens.",
    image: thrustAway,
    link: "/thrust-away",
    platforms: "Desktop & mobile",
    featured: true,
  },
  {
    title: "Tetris",
    description: "Clear the lines before the blocks reach the top!",
    image: blocks,
    theme: "neon-blocks",
    link: "/tetris",
    platforms: "Desktop & mobile",
  },
  {
    title: "Froggers",
    description: "Leap through the forest and fight your way back to the pond.",
    image: forest,
    theme: "emerald-forest",
    link: "/froggers",
    platforms: "Desktop only",
  },
];

export default function Games() {
  return (
    <main className="games-page orbit-page">
      <PageMeta
        title="Games"
        description="Play Thrust Away!, Tetris and Froggers — browser games built with React and Unity."
      />
      <div className="games-sky">
        <h1 className="games-content orbit-title">
          <span className="games-title">Games</span>
          <span className="chicken-title" aria-hidden="true">
            Chicken Arcade
            <span className="golden-chicken" />
          </span>
        </h1>
        <div className="chicken-flight" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="games-content">
        <div className="games-list">
          {games.map((game) => (
            <Link
              key={game.link}
              to={game.link}
              className={
                game.featured
                  ? "game-card featured-game"
                  : `game-card arcade-game ${game.theme}`
              }
            >
              <img src={game.image} alt="" />
              <div className="game-info">
                {game.featured && (
                  <span className="game-feature">
                    <FaStar aria-hidden="true" /> Featured game
                  </span>
                )}
                <h2>{game.title}</h2>
                <p>{game.description}</p>
                <div className="game-launch">
                  <span>
                    <FaPlay aria-hidden="true" />
                    {game.featured ? "Play now" : "Play"}
                  </span>
                  {game.platforms}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
