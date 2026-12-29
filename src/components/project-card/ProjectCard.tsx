import { Link } from "react-router-dom";
import type { ProjectData } from "../../shared/data/projectData";
import { techIcons } from "../../shared/technologies/techIcons";
import { FaQuestion } from "react-icons/fa";
import SkillBox from "../skill-box/SkillBox";
import "./project-card.scss";

const ProjectCard = ({ project }: { project: ProjectData }) => {
  return (
    <div className="project">
      <Link to={`/project/${project.id}`} className="project-link">
        <div className="project-image-container">
          <img
            src={project.projectImage}
            alt={project.projectTitle}
            className="project-card-image"
          />
          <div className="project-card-overlay">
            <p className="project-card-text">{project.projectTitle}</p>
            <div className="project-card-technologies skills-grid">
              {project.projectTechnologies.map((tech, idx) => {
                const techData = techIcons[tech];
                const icon =
                  techData && techData.icon ? techData.icon : FaQuestion;
                const text = techData ? techData.text : tech;
                const color = techData ? techData.color : undefined;
                if (!techData) {
                  console.warn(`Missing icon for tech: ${tech}`);
                }
                return (
                  <SkillBox
                    key={tech + "-" + idx}
                    icon={icon}
                    text={text}
                    color={color}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProjectCard;
