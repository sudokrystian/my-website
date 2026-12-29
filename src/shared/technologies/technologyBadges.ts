import { SiApachemaven, SiSubversion } from "react-icons/si";
import gwt from "../../assets/experience/technologies/gwt.png";
import swing from "../../assets/experience/technologies/swing.png";
import osgi from "../../assets/experience/technologies/osgi.png";
import { techIcons } from "./techIcons";

const iconColors = {
  Java: "#ff906d",
  Kotlin: "#bf9aff",
  Groovy: "#8bc9e2",
  Python: "#ffd765",
  PHP: "#b3baff",
  C: "#91baff",
  JavaScript: "#f7df1e",
  TypeScript: "#68afff",
  Spring: "#89d863",
  Elasticsearch: "#50d7ca",
  JPA: "#9fc6ff",
  MySQL: "#82cffa",
  PostgreSQL: "#88baf5",
  ".NET": "#b6a0ff",
  Django: "#61d5a5",
  JWT: "#fa89cf",
  SOAP: "#86dbff",
  React: "#61dafb",
  Angular: "#ff7287",
  JQuery: "#75c3ff",
  HTML: "#ff936f",
  SCSS: "#f294c1",
  Razor: "#b6a0ff",
  JavaFX: "#ff906d",
  Android: "#70e79f",
  Unity: "#e1ecff",
  Linux: "#ffda65",
  FreeRTOS: "#9cd978",
  bash: "#95e7bb",
  "Shell scripts": "#95e7bb",
  GIT: "#ff8164",
  Gradle: "#64dacf",
  Jenkins: "#ff9186",
  "Azure Cloud": "#65bdff",
  "Google Cloud": "#84adff",
  Grafana: "#ffb353",
  Prometheus: "#ff8164",
  Nginx: "#63de90",
  "Claude Code": "#ff9976",
  Codex: "#87c9ff",
  MCP: "#c0a3ff",
  "Agent orchestration": "#64dacf",
  "Reusable agent skills": "#ffd765",
  "Project rules": "#a7c7ff",
  ARTEX: "#ff9186",
  Hermes: "#c0a3ff",
  Keycloak: "#64dacf",
  "Azure certificates": "#65bdff",
  "Machine learning": "#87c9ff",
  "Neural network": "#c0a3ff",
  tensorflow: "#ffb353",
};

export type Skill = keyof typeof iconColors;

const extraBadges = {
  Maven: { icon: SiApachemaven, color: "#ff8aa3" },
  SVN: { icon: SiSubversion, color: "#a7c7ff" },
  GWT: { image: gwt },
  "Java Swing": { image: swing },
  OSGI: { image: osgi },
};

export type Technology = Skill | keyof typeof extraBadges;

function isSkill(technology: Technology): technology is Skill {
  return Object.hasOwn(iconColors, technology);
}

export function getTechnologyBadge(technology: Technology) {
  if (!isSkill(technology)) return extraBadges[technology];
  return { icon: techIcons[technology].icon, color: iconColors[technology] };
}
