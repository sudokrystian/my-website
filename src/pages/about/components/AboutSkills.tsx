import TechnologyBadge from "../../../components/technology-badge/TechnologyBadge";
import type { Skill } from "../../../shared/technologies/technologyBadges";
import { techIcons } from "../../../shared/technologies/techIcons";

const groups: Record<string, Skill[]> = {
  Languages: [
    "Java",
    "Kotlin",
    "Groovy",
    "Python",
    "PHP",
    "C",
    "JavaScript",
    "TypeScript",
  ],
  "Backend & data": [
    "Spring",
    "Elasticsearch",
    "JPA",
    "MySQL",
    "PostgreSQL",
    ".NET",
    "Django",
    "JWT",
    "SOAP",
  ],
  "Web & apps": [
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
  "Systems & tools": [
    "Linux",
    "FreeRTOS",
    "bash",
    "Shell scripts",
    "GIT",
    "Gradle",
  ],
  "Cloud & DevOps": [
    "Jenkins",
    "Azure Cloud",
    "Google Cloud",
    "Grafana",
    "Prometheus",
    "Nginx",
  ],
  "AI & ML": ["Machine learning", "Neural network", "tensorflow"],
};

export default function AboutSkills() {
  return (
    <div className="about-skills">
      {Object.entries(groups).map(([group, skills]) => (
        <div className="skill-group" key={group}>
          <h3>{group}</h3>
          <ul className="technology-list">
            {skills.map((key) => (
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
