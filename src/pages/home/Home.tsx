import "./styles/home.scss";
import Asteroids from "./components/Asteroids";
import PageMeta from "../../components/page-meta/PageMeta";
import cv from "../../assets/documents/CV.pdf";
import portrait from "../../assets/my_pictures/new/midnight-orbit.webp";
import { Link } from "react-router-dom";
import { FaCloudDownloadAlt, FaPlay } from "react-icons/fa";

const Home = () => {
  return (
    <main className="home-root orbit-page">
      <PageMeta
        title="Home"
        description="Krystian's portfolio — software engineer specializing in Java, Elasticsearch, React, and system design."
      />
      <div className="starlight" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="welcome-row">
        <img
          src={portrait}
          alt="Krystian coding with a floating robot companion"
          className="welcome-img"
        />
        <div className="welcome-text">
          <h1>
            Hi, I'm Krystian <span>— software engineer.</span>
          </h1>
          <p>
            Building everything from backend beasts to algorithm speedruns,
            interactive web, quirky games, and mind-bending AI.
          </p>
          <div className="home-buttons">
            <Link to="/thrust-away" className="thrust-away-button">
              <span>
                <FaPlay aria-hidden="true" /> Play
              </span>
              <strong>Thrust Away!</strong>
            </Link>
            <a href={cv} target="_blank" rel="noreferrer" className="cv-button">
              <FaCloudDownloadAlt aria-hidden="true" />
              <strong>Download my CV</strong>
            </a>
          </div>
        </div>
        <Asteroids />
      </div>
    </main>
  );
};

export default Home;
