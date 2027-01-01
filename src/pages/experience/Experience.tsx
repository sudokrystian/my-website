import { useTranslation } from "react-i18next";
import "./styles/experience.scss";
import { useEffect } from "react";
import ExperienceCard from "./components/ExperienceCard";
import ExperienceNavigation from "./components/ExperienceNavigation";
import Hitchhiker from "./components/Hitchhiker";
import { FiArrowUp } from "react-icons/fi";
import PageMeta from "../../components/page-meta/PageMeta";
import { experienceDetails } from "../../shared/data/experienceData";

const Experience = () => {
  const { t, i18n } = useTranslation("experience");
  // On direct visits the browser may look for the fragment before this lazy route mounts.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === "companies" || experienceDetails.some((job) => job.id === id)) {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }
  }, [i18n.language]);

  return (
    <main className="experience-page orbit-page">
      <PageMeta title={t("metaTitle")} description={t("description")} />
      <div className="experience-content">
        <div className="experience-sky">
          <h1 className="orbit-title">{t("heading")}</h1>
          <Hitchhiker />
        </div>
        <ExperienceNavigation />
        <ol className="career-timeline" aria-label={t("timeline")} role="list">
          {experienceDetails.map((job) => (
            <li key={job.id} id={job.id} tabIndex={-1}>
              <div className="career-period">
                <span className="career-star" aria-hidden="true" />
                {job.date ?? t("currentPeriod")}
              </div>
              <ExperienceCard job={job} />
              <a className="experience-return" href="#companies">
                <FiArrowUp aria-hidden="true" />
                {t("back")}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
};

export default Experience;
