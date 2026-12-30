import { useLanguage } from "../../shared/language/language";
import "./styles/experience.scss";
import { useEffect } from "react";
import ExperienceCard from "./components/ExperienceCard";
import ExperienceNavigation from "./components/ExperienceNavigation";
import { FiArrowUp } from "react-icons/fi";
import PageMeta from "../../components/page-meta/PageMeta";
import { experienceDetails } from "../../shared/data/experienceData";
import { polishExperience } from "../../shared/data/experienceData.pl";

const Experience = () => {
  const { pl } = useLanguage();
  // On direct visits the browser may look for the fragment before this lazy route mounts.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === "companies" || experienceDetails.some((job) => job.id === id)) {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }
  }, [pl]);

  return (
    <main className="experience-page orbit-page">
      <PageMeta
        title={pl ? "Doświadczenie" : "Experience"}
        description={
          pl
            ? "Moja praca w Stibo Systems, CERN, VIA University College i Holme Gruppen. Java, DevOps i programowanie full stack."
            : "Work experience at Stibo Systems, CERN, VIA University College, and Holme Gruppen — Java, DevOps, and full-stack development."
        }
      />
      <div className="experience-content">
        <h1 className="orbit-title">
          {pl ? "Moje doświadczenie" : "My experience"}
        </h1>
        <ExperienceNavigation />
        <ol
          className="career-timeline"
          aria-label={pl ? "Przebieg kariery" : "Career timeline"}
          role="list"
        >
          {(pl ? polishExperience.experienceDetails : experienceDetails).map(
            (job) => (
              <li key={job.id} id={job.id} tabIndex={-1}>
                <div className="career-period">
                  <span className="career-star" aria-hidden="true" />
                  {job.date}
                </div>
                <ExperienceCard job={job} />
                <a className="experience-return" href="#companies">
                  <FiArrowUp aria-hidden="true" />
                  {pl ? "Wróć do listy firm" : "Back to companies"}
                </a>
              </li>
            ),
          )}
        </ol>
      </div>
    </main>
  );
};

export default Experience;
