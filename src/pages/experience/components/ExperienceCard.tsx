import type { ExperienceDetail } from "../../../constants/experienceData";
import "../styles/experience-card.scss";

export default function ExperienceCard({ job }: { job: ExperienceDetail }) {
  return (
    <article className="experience-card">
      <header>
        <img src={job.logo} alt="" />
        <div>
          <h2>{job.company}</h2>
          <span className="experience-role">{job.role}</span>
        </div>
        <span className="experience-date">{job.date}</span>
      </header>
      <div className="experience-body">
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
        <div className="experience-logos">
          {job.techImages.map(({ src, alt }) => (
            <img key={alt} src={src} alt={alt} loading="lazy" />
          ))}
        </div>
      </div>
    </article>
  );
}
