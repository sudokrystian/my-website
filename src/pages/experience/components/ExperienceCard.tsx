import { useTranslation } from "react-i18next";
import { useId } from "react";
import TechnologyBadge from "../../../components/technology-badge/TechnologyBadge";
import type { ExperienceDetail } from "../../../shared/data/experienceData";
import "../styles/experience-card.scss";

export default function ExperienceCard({ job }: { job: ExperienceDetail }) {
  const { t } = useTranslation("experience");
  const stackId = useId();
  return (
    <article className="experience-card">
      <header>
        <img src={job.logo} alt="" />
        <div>
          <h2>{job.company}</h2>
          <span className="experience-role">{t(`roles.${job.id}`)}</span>
        </div>
      </header>
      <div className="experience-copy">
        {job.sections.map((id) => {
          const section = t(`sections.${id}`, { returnObjects: true });
          return (
            <section key={id}>
              <h3>{section.title}</h3>
              {"bullets" in section && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
              {"content" in section &&
                section.content
                  .split("\n\n")
                  .map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </section>
          );
        })}
      </div>
      <section className="experience-stack">
        <h3 id={stackId}>{t("stack")}</h3>
        <ul className="technology-list" aria-labelledby={stackId}>
          {job.technologies.map((item) => (
            <TechnologyBadge key={item.technology} {...item} />
          ))}
        </ul>
      </section>
    </article>
  );
}
