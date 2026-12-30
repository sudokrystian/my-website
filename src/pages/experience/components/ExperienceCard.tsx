import { useLanguage } from "../../../shared/language/language";
import { useId } from "react";
import TechnologyBadge from "../../../components/technology-badge/TechnologyBadge";
import type { ExperienceDetail } from "../../../shared/data/experienceData";
import "../styles/experience-card.scss";

export default function ExperienceCard({ job }: { job: ExperienceDetail }) {
  const { pl } = useLanguage();
  const stackId = useId();
  return (
    <article className="experience-card">
      <header>
        <img src={job.logo} alt="" />
        <div>
          <h2>{job.company}</h2>
          <span className="experience-role">{job.role}</span>
        </div>
      </header>
      <div className="experience-copy">
        {job.sections.map(({ title, content, bullets }) => (
          <section key={title}>
            <h3>{title}</h3>
            {bullets && (
              <ul>
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
            {content &&
              content
                .split("\n\n")
                .map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </section>
        ))}
      </div>
      <section className="experience-stack">
        <h3 id={stackId}>{pl ? "Technologie" : "Technology stack"}</h3>
        <ul className="technology-list" aria-labelledby={stackId}>
          {job.technologies.map(({ technology, label }) => (
            <TechnologyBadge
              key={technology}
              technology={technology}
              label={label}
            />
          ))}
        </ul>
      </section>
    </article>
  );
}
