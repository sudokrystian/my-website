import { useLanguage } from "../../shared/language/language";
import type { CSSProperties } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import type { ProjectData } from "../../shared/data/projectData";
import TechnologyBadge from "../technology-badge/TechnologyBadge";
import "./project-card.scss";

export default function ProjectCard({ project }: { project: ProjectData }) {
  const { pl, url } = useLanguage();
  const titleId = `project-title-${project.id}`;
  return (
    <Link
      id={`project-${project.id}`}
      to={url(`/project/${project.id}`)}
      className="project-card"
      aria-labelledby={titleId}
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <div className="project-preview">
        <img
          src={project.projectImage}
          alt={project.projectTitle}
          loading="lazy"
        />
      </div>
      <div className="project-info">
        <h2 id={titleId}>
          {project.projectTitle}
          <FiArrowUpRight aria-hidden="true" />
        </h2>
        <p>{project.summary}</p>
        <ul
          className="technology-list"
          aria-label={pl ? "Technologie" : "Technologies"}
        >
          {project.projectTechnologies.map((technology) => (
            <TechnologyBadge key={technology} technology={technology} />
          ))}
        </ul>
      </div>
    </Link>
  );
}
