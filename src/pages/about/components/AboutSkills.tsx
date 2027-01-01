import { useTranslation } from "react-i18next";
import TechnologyBadge from "../../../components/technology-badge/TechnologyBadge";
import type { Skill } from "../../../shared/technologies/technologyBadges";
import { techIcons } from "../../../shared/technologies/techIcons";

const groups = {
  languages: [
    "Java",
    "Kotlin",
    "Groovy",
    "Python",
    "PHP",
    "C",
    "JavaScript",
    "TypeScript",
  ],
  ai: [
    "Claude Code",
    "Codex",
    "MCP",
    "Agent orchestration",
    "Reusable agent skills",
    "Project rules",
  ],
  backend: [
    "Spring",
    "Elasticsearch",
    "JPA",
    "MySQL",
    "PostgreSQL",
    ".NET",
    "Django",
    "SOAP",
  ],
  web: [
    "React",
    "Angular",
    "JQuery",
    "HTML",
    "SCSS",
    "Razor",
    "JavaFX",
    "Android",
    "Unity",
  ],
  systems: ["Linux", "FreeRTOS", "bash", "Shell scripts", "GIT", "Gradle"],
  cloud: [
    "Jenkins",
    "Azure Cloud",
    "Google Cloud",
    "Grafana",
    "Prometheus",
    "Nginx",
  ],
  security: ["ARTEX", "Hermes", "Keycloak", "JWT", "Azure certificates"],
  ml: ["Machine learning", "Neural network", "tensorflow"],
} satisfies Record<string, Skill[]>;

export default function AboutSkills() {
  const { t } = useTranslation("about");
  return (
    <div className="about-skills">
      {(Object.keys(groups) as Array<keyof typeof groups>).map((group) => (
        <div className="skill-group" key={group}>
          <h3>{t(`skills.${group}`)}</h3>
          <ul className="technology-list">
            {groups[group].map((key) => (
              <TechnologyBadge
                key={key}
                technology={key}
                label={techIcons[key].text}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
