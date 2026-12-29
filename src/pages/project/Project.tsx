import { useNavigate, useParams } from "react-router-dom";
import projects from "../../shared/data/projectData";
import SkillBox from "../../components/skill-box/SkillBox";
import git from "../../assets/my_projects/git.png";
import { techIcons } from "../../shared/technologies/techIcons";
import { FaQuestion } from "react-icons/fa";
import "./project.scss";

const Project = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const index = projects.findIndex((project) => String(project.id) === id);
  const project = projects[index];

  if (!project) {
    return <div>Project not found.</div>;
  }

  function getNextProject() {
    const next = index !== projects.length - 1 ? index + 1 : 0;
    navigate(`/project/${projects[next].id}`);
  }

  function getPreviousProject() {
    const prev = index !== 0 ? index - 1 : projects.length - 1;
    navigate(`/project/${projects[prev].id}`);
  }

  return (
    <div className="project-div">
      <h3 className="project-title">{project.projectTitle}</h3>
      <hr />
      <div className="project-description-buttons">
        <button onClick={getPreviousProject}>Previous</button>
        <button onClick={getNextProject}>Next</button>
      </div>
      <div className="project-content-container">
        <a href={project.projectUrl} target="_blank" rel="noreferrer">
          <img
            src={project.projectImage}
            alt={project.projectTitle}
            onMouseOver={(e) => (e.currentTarget.src = git)}
            onMouseLeave={(e) => (e.currentTarget.src = project.projectImage)}
          />
        </a>

        <div className="project-content-text">
          <div className="project-technologies skills-grid">
            {project.projectTechnologies.map((tech, idx) => {
              const techData = techIcons[tech];
              const icon =
                techData && techData.icon ? techData.icon : FaQuestion;
              const text = techData ? techData.text : tech;
              const color = techData ? techData.color : undefined;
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
          <p className="project-description">{project.projectDescription}</p>
          <a
            href={project.projectUrl}
            target="_blank"
            rel="noreferrer"
            className="project-repository-button"
          >
            Source code
          </a>
        </div>
      </div>
    </div>
  );
};

export default Project;
