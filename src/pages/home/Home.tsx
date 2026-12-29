import "./styles/home.scss";
import Asteroids from "./components/Asteroids";
import ResponsiveBackground from "../../shared/components/ResponsiveBackground/ResponsiveBackground";
import nebulaPortrait from "./assets/nebula-portrait.webp";
import nebula1280 from "./assets/nebula-1280.webp";
import nebula1920 from "./assets/nebula-1920.webp";
import nebula2560 from "./assets/nebula-2560.webp";
import nebula3840 from "./assets/nebula-3840.webp";
import nebula5120 from "./assets/nebula-5120.webp";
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
        description="Krystian's portfolio — senior software engineer working on scalable systems, search performance, cybersecurity, and AI-assisted engineering."
      />
      <ResponsiveBackground
        className="home-nebula"
        src={nebula1920}
        variants={{
          1280: nebula1280,
          1920: nebula1920,
          2560: nebula2560,
          3840: nebula3840,
          5120: nebula5120,
        }}
      >
        <source
          media="(orientation: portrait), (max-width: 760px)"
          srcSet={nebulaPortrait}
        />
      </ResponsiveBackground>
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
            Hi, I'm Krystian <span>— senior software engineer.</span>
          </h1>
          <p>
            I build <strong>scalable systems</strong>, squeeze{" "}
            <strong>performance</strong> out of algorithms, poke holes in my own
            software, and orchestrate <strong>AI agents</strong> to help me do
            it all.
            <em>Occasionally, I send chickens into space.</em>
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
