import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import PageMeta from "../../components/page-meta/PageMeta";
import TechnologyBadge from "../../components/technology-badge/TechnologyBadge";
import projects from "../../shared/data/projectData";
import "./styles/project.scss";

function BackToProjects() {
  return (
    <Link className="project-back" to="/projects">
      <FiArrowLeft aria-hidden="true" /> Back to projects
    </Link>
  );
}

export default function Project() {
  const { id } = useParams();
  const index = projects.findIndex((entry) => String(entry.id) === id);
  const project = projects[index];
  const navigation = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (!navigation.current?.contains(document.activeElement)) {
      heading.current?.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  if (!project) {
    return (
      <main className="project-page orbit-page">
        <div className="project-content">
          <div className="project-toolbar">
            <BackToProjects />
          </div>
          <h1 className="orbit-title" tabIndex={-1} ref={heading}>
            Project not found.
          </h1>
        </div>
      </main>
    );
  }

  const previous = projects.at(index - 1)!;
  const next = projects[(index + 1) % projects.length];

  return (
    <main
      className="project-page orbit-page"
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <PageMeta title={project.projectTitle} description={project.summary} />
      <div className="project-content">
        <div className="project-toolbar">
          <BackToProjects />
          <nav
            ref={navigation}
            className="project-navigation"
            aria-label="Browse projects"
          >
            <Link to={`/project/${previous.id}`} aria-label="Previous">
              <FiArrowLeft aria-hidden="true" /> <span>Previous</span>
            </Link>
            <span className="project-count">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
            <Link to={`/project/${next.id}`} aria-label="Next">
              <span>Next</span> <FiArrowRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
        <h1
          className="orbit-title"
          tabIndex={-1}
          ref={heading}
          aria-live="polite"
        >
          {project.projectTitle}
        </h1>
        <p className="project-summary">{project.summary}</p>
        <div className="project-details">
          <a
            className="project-preview-link"
            href={project.projectUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.projectTitle} on GitHub`}
          >
            <img
              className="project-art"
              src={project.projectImage}
              alt={project.projectTitle}
            />
          </a>
          <div className="project-overview">
            <h2>Technology stack</h2>
            <ul className="technology-list">
              {project.projectTechnologies.map((technology) => (
                <TechnologyBadge key={technology} technology={technology} />
              ))}
            </ul>
            <h2>About the project</h2>
            <p>{project.projectDescription}</p>
            <a
              className="project-source"
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub aria-hidden="true" />
              View source on GitHub
              <FiExternalLink aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
