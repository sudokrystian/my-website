import "./styles/experience.scss";
import { useEffect } from "react";
import ExperienceCard from "./components/ExperienceCard";
import ExperienceNavigation from "./components/ExperienceNavigation";
import { FiArrowUp } from "react-icons/fi";
import PageMeta from "../../components/page-meta/PageMeta";
import { experienceDetails } from "../../shared/data/experienceData";

const Experience = () => {
  // On direct visits the browser may look for the fragment before this lazy route mounts.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === "companies" || experienceDetails.some((job) => job.id === id)) {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  return (
    <main className="experience-page orbit-page">
      <PageMeta
        title="Experience"
        description="Work experience at Stibo Systems, CERN, VIA University College, and Holme Gruppen — Java, DevOps, and full-stack development."
      />
      <div className="experience-content">
        <h1 className="experience-title">My experience</h1>
        <ExperienceNavigation />
        <ol
          className="career-timeline"
          aria-label="Career timeline"
          role="list"
        >
          {experienceDetails.map((job) => (
            <li key={job.id} id={job.id} tabIndex={-1}>
              <div className="career-period">
                <span className="career-star" aria-hidden="true" />
                {job.date}
              </div>
              <ExperienceCard job={job} />
              <a className="experience-return" href="#companies">
                <FiArrowUp aria-hidden="true" />
                Back to companies
              </a>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
};

export default Experience;
