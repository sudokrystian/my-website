import { useTranslation } from "react-i18next";
import { useLanguage } from "../../shared/language/language";
import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import PageMeta from "../../components/page-meta/PageMeta";
import TechnologyBadge from "../../components/technology-badge/TechnologyBadge";
import projects from "../../shared/data/projectData";
import BlackHole from "./components/BlackHole";
import "./styles/project.scss";

function BackToProjects({ projectId }: { projectId?: number }) {
  const { url } = useLanguage();
  const { t } = useTranslation("projects");
  const to =
    projectId === undefined ? "/projects" : `/projects#project-${projectId}`;
  return (
    <Link className="project-back" to={url(to)}>
      <FiArrowLeft aria-hidden="true" /> {t("back")}
    </Link>
  );
}

export default function Project() {
  const { url } = useLanguage();
  const { t } = useTranslation("projects");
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
            {t("notFound")}
          </h1>
        </div>
      </main>
    );
  }

  const { title, summary, description } = t(`items.${project.key}`, {
    returnObjects: true,
  });
  const previous = projects.at(index - 1)!;
  const next = projects[(index + 1) % projects.length];

  return (
    <main
      className="project-page orbit-page"
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <PageMeta title={title} description={summary} />
      <div className="project-content">
        <div className="project-toolbar">
          <BackToProjects projectId={project.id} />
          <nav
            ref={navigation}
            className="project-navigation"
            aria-label={t("browse")}
          >
            <Link
              to={url(`/project/${previous.id}`)}
              aria-label={t("previous")}
            >
              <FiArrowLeft aria-hidden="true" /> <span>{t("previous")}</span>
            </Link>
            <span className="project-count">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
            <Link to={url(`/project/${next.id}`)} aria-label={t("next")}>
              <span>{t("next")}</span> <FiArrowRight aria-hidden="true" />
            </Link>
          </nav>
        </div>
        <BlackHole key={project.id} />
        <h1
          className="orbit-title"
          tabIndex={-1}
          ref={heading}
          aria-live="polite"
        >
          {title}
        </h1>
        <p className="project-summary">{summary}</p>
        <div className="project-details">
          <img className="project-art" src={project.projectImage} alt={title} />
          <div className="project-overview">
            <h2>{t("stack")}</h2>
            <ul className="technology-list">
              {project.projectTechnologies.map((technology) => (
                <TechnologyBadge key={technology} technology={technology} />
              ))}
            </ul>
            <h2>{t("about")}</h2>
            <p>{description}</p>
            <a
              className="project-source"
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub aria-hidden="true" />
              {t("source")}
              <FiExternalLink aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
