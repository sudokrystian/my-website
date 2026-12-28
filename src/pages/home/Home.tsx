import "./home.scss";
import PageMeta from "../../components/page-meta/PageMeta";
import MyParticles from "../../components/particles/MyParticles";
import cv from "../../assets/documents/CV.pdf";
import ghibli from "../../assets/my_pictures/new/ghibli.webp";
import { Link } from "react-router-dom";
import { FaCloudDownloadAlt, FaPlay } from "react-icons/fa";

const Home = () => {
  return (
    <div className="home-root">
      <PageMeta
        title="Home"
        description="Krystian's portfolio — software engineer specializing in Java, Elasticsearch, React, and system design."
      />
      <MyParticles />
      <div className="welcome-section">
        <div className="welcome-row">
          <img src={ghibli} alt="Krystian meditating" className="welcome-img" />
          <div className="welcome-text">
            <h1>Hi, I'm Krystian — software engineer.</h1>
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
              <a
                href={cv}
                target="_blank"
                rel="noreferrer"
                className="cv-button"
              >
                <FaCloudDownloadAlt aria-hidden="true" />
                <strong>Download my CV</strong>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
