import { Trans, useTranslation } from "react-i18next";
import { useLanguage } from "../../shared/language/language";
import "./styles/home.scss";
import Asteroids from "./components/Asteroids";
import chicken from "./assets/space-chicken.svg";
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
  const { url } = useLanguage();
  const { t } = useTranslation("home");
  return (
    <main className="home-root orbit-page">
      <PageMeta title={t("meta.title")} description={t("meta.description")} />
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
        <img src={portrait} alt={t("portrait")} className="welcome-img" />
        <div className="welcome-text">
          <h1>
            {t("greeting")} <span>{t("role")}</span>
          </h1>
          <p>
            <Trans ns="home" i18nKey="introduction" />
            <em>{t("chickens")}</em>
          </p>
          <div className="home-buttons">
            <Link to={url("/thrust-away")} className="thrust-away-button">
              <img className="banner-chicken" src={chicken} alt="" />
              <span>
                <FaPlay aria-hidden="true" /> {t("play")}
              </span>
              <strong>{t("gameTitle")}</strong>
            </Link>
            <a href={cv} target="_blank" rel="noreferrer" className="cv-button">
              <FaCloudDownloadAlt aria-hidden="true" />
              <strong>{t("downloadCV")}</strong>
            </a>
          </div>
        </div>
        <Asteroids />
      </div>
    </main>
  );
};

export default Home;
