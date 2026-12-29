import { techIcons } from "../../../constants/techIcons";

// Keep the dark-background icon colors local to About.
const groups = {
  Languages: {
    Java: "#ff906d",
    Kotlin: "#bf9aff",
    Groovy: "#8bc9e2",
    Python: "#ffd765",
    PHP: "#b3baff",
    C: "#91baff",
    JavaScript: "#f7df1e",
    TypeScript: "#68afff",
  },
  "Backend & data": {
    Spring: "#89d863",
    Elasticsearch: "#50d7ca",
    JPA: "#9fc6ff",
    MySQL: "#82cffa",
    PostgreSQL: "#88baf5",
    ".NET": "#b6a0ff",
    Django: "#61d5a5",
    JWT: "#fa89cf",
    SOAP: "#86dbff",
  },
  "Web & apps": {
    React: "#61dafb",
    Angular: "#ff7287",
    JQuery: "#75c3ff",
    HTML: "#ff936f",
    SCSS: "#f294c1",
    Razor: "#b6a0ff",
    JavaFX: "#ff906d",
    Android: "#70e79f",
    Unity: "#e1ecff",
  },
  "Systems & tools": {
    Linux: "#ffda65",
    FreeRTOS: "#9cd978",
    bash: "#95e7bb",
    "Shell scripts": "#95e7bb",
    GIT: "#ff8164",
    Gradle: "#64dacf",
  },
  "Cloud & DevOps": {
    Jenkins: "#ff9186",
    "Azure Cloud": "#65bdff",
    "Google Cloud": "#84adff",
    Grafana: "#ffb353",
    Prometheus: "#ff8164",
    Nginx: "#63de90",
  },
  "AI & ML": {
    "Machine learning": "#87c9ff",
    "Neural network": "#c0a3ff",
    tensorflow: "#ffb353",
  },
};

export default function AboutSkills() {
  return (
    <div className="about-skills">
      {Object.entries(groups).map(([group, skills]) => (
        <div className="skill-group" key={group}>
          <h3>{group}</h3>
          <ul>
            {Object.entries(skills).map(([key, color]) => {
              const { icon: Icon, text } = techIcons[key];
              return (
                <li key={key}>
                  <Icon color={color} aria-hidden="true" />
                  {text}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
