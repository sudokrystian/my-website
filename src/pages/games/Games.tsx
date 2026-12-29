import { FaPlay, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import PageMeta from "../../components/page-meta/PageMeta";
import froggers from "../../assets/my_projects/froggers.png";
import tetris from "../../assets/games/tetris.webp";
import thrustAway from "../../assets/games/thrust-away.webp";
import "./styles/games.scss";

const games = [
  {
    title: "Thrust Away!",
    description: "Defy gravity and race through the gates!",
    image: thrustAway,
    link: "/thrust-away",
    platforms: "Desktop & mobile",
    featured: true,
  },
  {
    title: "Tetris",
    description: "Classic falling blocks game. Challenge your reflexes!",
    image: tetris,
    link: "/tetris",
    platforms: "Desktop & mobile",
  },
  {
    title: "Froggers",
    description: "Become a legendary frog warrior looking for his pond!",
    image: froggers,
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
      <div className="games-content">
        <h1 className="orbit-title">Games</h1>
        <div className="games-list">
          {games.map((game) => (
            <Link
              key={game.link}
              to={game.link}
              className={
                game.featured ? "game-card featured-game" : "game-card"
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
