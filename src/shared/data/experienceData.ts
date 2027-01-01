import stibo from "../../assets/experience/stibo.png";
import via from "../../assets/experience/via.png";
import cern from "../../assets/experience/cern.png";
import holme from "../../assets/experience/holmegroup.png";

import type { Technology } from "../technologies/technologyBadges";

export const experienceDetails = [
  {
    id: "stibo-systems",
    company: "Stibo Systems",
    logo: stibo,
    date: null,
    sections: ["ai", "security", "foundations"],
    technologies: [
      { technology: "Java" },
      { technology: "Elasticsearch" },
      { technology: "Gradle" },
      { technology: "React" },
      { technology: "TypeScript" },
      { technology: "Claude Code" },
      { technology: "Codex" },
      { technology: "MCP" },
      { technology: "ARTEX" },
      { technology: "Keycloak" },
      { technology: "Azure Cloud", label: "Azure" },
      { technology: "Python" },
      { technology: "Jenkins" },
      { technology: "GIT", label: "git" },
      { technology: "Spring" },
      { technology: "GWT" },
      { technology: "Java Swing" },
      { technology: "OSGI" },
      { technology: "SVN" },
    ],
  },
  {
    id: "via",
    company: "VIA University College",
    logo: via,
    date: "09/2021 – 09/2022",
    sections: ["instructor", "guard"],
    technologies: [
      { technology: "Java" },
      { technology: "Python" },
      { technology: "React" },
      { technology: "Spring" },
      { technology: "Neural network", label: "Neural Network" },
      { technology: "GIT", label: "git" },
    ],
  },
  {
    id: "cern",
    company: "CERN",
    logo: cern,
    date: "08/2020 – 09/2021",
    sections: ["cernOverview", "cbng", "controlsArtifactService"],
    technologies: [
      { technology: "Java" },
      { technology: "Kotlin" },
      { technology: "Groovy" },
      { technology: "Gradle" },
      { technology: "Jenkins" },
      { technology: "Maven" },
      { technology: "Spring" },
      { technology: "JPA" },
      { technology: "JWT" },
      { technology: "Angular" },
      { technology: "TypeScript", label: "Typescript" },
      { technology: "SCSS", label: "Scss" },
      { technology: "React" },
    ],
  },
  {
    id: "holme-gruppen",
    company: "Holme Gruppen ASP",
    logo: holme,
    date: "04/2019 – 08/2020",
    sections: ["holmeOverview", "platforms", "highlights"],
    technologies: [
      { technology: "PHP" },
      { technology: "JavaScript" },
      { technology: "TypeScript" },
      { technology: "JQuery", label: "jQuery" },
      { technology: "HTML" },
      { technology: "SCSS" },
      { technology: "React" },
      { technology: "Angular" },
      { technology: "Python" },
      { technology: "Java" },
      { technology: ".NET" },
    ],
  },
] as const satisfies readonly {
  id: string;
  company: string;
  logo: string;
  date: string | null;
  sections: readonly string[];
  technologies: readonly { technology: Technology; label?: string }[];
}[];
export type ExperienceDetail = (typeof experienceDetails)[number];
