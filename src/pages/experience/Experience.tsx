import "./styles/experience.scss";
import ExperienceCard from "./components/ExperienceCard";
import PageMeta from "../../components/page-meta/PageMeta";
import { experienceDetails } from "../../constants/experienceData";

const Experience = () => {
  return (
    <main className="experience-page orbit-page">
      <PageMeta
        title="Experience"
        description="Work experience at Stibo Systems, CERN, VIA University College, and Holme Gruppen — Java, DevOps, and full-stack development."
      />
      <div className="experience-content">
        <h1 className="experience-title">My experience</h1>
        <ol
          className="career-timeline"
          aria-label="Career timeline"
          role="list"
        >
          {experienceDetails.map((job) => (
            <li key={job.company}>
              <div className="career-period">
                <span className="career-star" aria-hidden="true" />
                {job.date}
              </div>
              <ExperienceCard job={job} />
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
};

export default Experience;
