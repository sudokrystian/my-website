import { useLanguage } from "../../shared/language/language";
import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import PageMeta from "../../components/page-meta/PageMeta";
import TechnologyBadge from "../../components/technology-badge/TechnologyBadge";
import { polishProjects } from "../../shared/data/projectData.pl";
import englishProjects from "../../shared/data/projectData";
import "./styles/project.scss";

function BackToProjects({ projectId }: { projectId?: number }) {
  const { pl, url } = useLanguage();
  const to =
    projectId === undefined ? "/projects" : `/projects#project-${projectId}`;
  return (
    <Link className="project-back" to={url(to)}>
      <FiArrowLeft aria-hidden="true" />{" "}
      {pl ? "Wróć do projektów" : "Back to projects"}
    </Link>
  );
}

export default function Project() {
  const { pl, url } = useLanguage();
  const projects = pl ? polishProjects : englishProjects;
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
            {pl ? "Nie znaleziono projektu." : "Project not found."}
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
          <BackToProjects projectId={project.id} />
          <nav
            ref={navigation}
            className="project-navigation"
            aria-label={pl ? "Przeglądaj projekty" : "Browse projects"}
          >
            <Link
              to={url(`/project/${previous.id}`)}
              aria-label={pl ? "Poprzedni" : "Previous"}
            >
              <FiArrowLeft aria-hidden="true" />{" "}
              <span>{pl ? "Poprzedni" : "Previous"}</span>
            </Link>
            <span className="project-count">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
            <Link
              to={url(`/project/${next.id}`)}
              aria-label={pl ? "Następny" : "Next"}
            >
              <span>{pl ? "Następny" : "Next"}</span>{" "}
              <FiArrowRight aria-hidden="true" />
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
          <img
            className="project-art"
            src={project.projectImage}
            alt={project.projectTitle}
          />
          <div className="project-overview">
            <h2>{pl ? "Technologie" : "Technology stack"}</h2>
            <ul className="technology-list">
              {project.projectTechnologies.map((technology) => (
                <TechnologyBadge key={technology} technology={technology} />
              ))}
            </ul>
            <h2>{pl ? "O projekcie" : "About the project"}</h2>
            <p>{project.projectDescription}</p>
            <a
              className="project-source"
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub aria-hidden="true" />
              {pl ? "Zobacz kod na GitHubie" : "View source on GitHub"}
              <FiExternalLink aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
