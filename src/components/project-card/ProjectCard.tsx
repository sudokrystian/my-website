import { Link } from "react-router-dom";
import projects from "../../shared/data/projectData";
import { techIcons } from "../../shared/technologies/techIcons";
import { FaQuestion } from "react-icons/fa";
import SkillBox from "../skill-box/SkillBox";
import "./project-card.scss";

const ProjectCard = (props: { projectIndex: number }) => {
  const project = projects[props.projectIndex];

  return (
    <div className="project">
      <Link to={`/project/${props.projectIndex}`} className="project-link">
        <div className="project-image-container">
          <img
            src={projects[props.projectIndex].projectImage}
            alt={projects[props.projectIndex].projectTitle}
            className="project-card-image"
          />
          <div className="project-card-overlay">
            <p className="project-card-text">
              {projects[props.projectIndex].projectTitle}
            </p>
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
