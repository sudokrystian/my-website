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
        {experienceDetails.map((job) => (
          <ExperienceCard job={job} key={job.company} />
        ))}
      </div>
    </main>
  );
};

export default Experience;
