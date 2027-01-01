import type { Technology } from "../technologies/technologyBadges";
import starWars from "../../assets/my_projects/star_wars_login.jpg";
import movietoo from "../../assets/my_projects/movietoo-min.png";
import api from "../../assets/my_projects/api.jpg";
import myWebsite from "../../assets/my_projects/my-website.webp";
import embedded from "../../assets/my_projects/embedded.jpg";
import jpa from "../../assets/my_projects/jpa.png";
import scrum from "../../assets/my_projects/scrum.png";
import spring from "../../assets/my_projects/spring.png";
import froggers from "../../assets/my_projects/froggers.png";

// Public /project/:id links must survive reordering. Never reuse an ID.
const projects = [
  {
    id: 3,
    key: "website",
    accent: "#87c6ff",
    projectImage: myWebsite,
    projectTechnologies: ["React", "TypeScript", "Google Cloud"],
    projectUrl: "https://github.com/sudokrystian/my-website",
  },
  {
    id: 8,
    key: "froggers",
    accent: "#ffce70",
    projectImage: froggers,
    projectTechnologies: ["Unity", ".NET"],
    projectUrl: "https://github.com/sudokrystian/Game-2D",
  },
  {
    id: 4,
    key: "sensors",
    accent: "#52dfcf",
    projectImage: embedded,
    projectTechnologies: ["C", "FreeRTOS"],
    projectUrl:
      "https://github.com/sudokrystian/Multi-threaded-embedded-sensors-and-transmitter",
  },
  {
    id: 0,
    key: "starWars",
    accent: "#b9a2ff",
    projectImage: starWars,
    projectTechnologies: ["Java", "JavaFX"],
    projectUrl: "https://github.com/sudokrystian/StarWars-game-client",
  },
  {
    id: 1,
    key: "movieToo",
    accent: "#ffac80",
    projectImage: movietoo,
    projectTechnologies: ["Angular", "TypeScript", "JWT", "Azure Cloud"],
    projectUrl: "https://github.com/sudokrystian/SEP6-frontend",
  },
  {
    id: 2,
    key: "moviesApi",
    accent: "#71d8ff",
    projectImage: api,
    projectTechnologies: ["Python", "Django", "JWT", "Azure Cloud"],
    projectUrl: "https://github.com/sudokrystian/SEP6-backend",
  },
  {
    id: 5,
    key: "scrumData",
    accent: "#abc1ff",
    projectImage: jpa,
    projectTechnologies: ["Java", "Spring", "JPA"],
    projectUrl:
      "https://github.com/sudokrystian/Scrum-management-tool-Data-Layer",
  },
  {
    id: 6,
    key: "scrumClient",
    accent: "#d2a4ff",
    projectImage: scrum,
    projectTechnologies: [".NET", "Razor", "JavaScript"],
    projectUrl: "https://github.com/sudokrystian/Scrum-management-tool-Client",
  },
  {
    id: 7,
    key: "scrumBusiness",
    accent: "#a4e77b",
    projectImage: spring,
    projectTechnologies: ["Java", "Spring"],
    projectUrl:
      "https://github.com/sudokrystian/Scrum-management-tool-Business-layer",
  },
] as const satisfies readonly {
  id: number;
  key: string;
  accent: string;
  projectImage: string;
  projectTechnologies: readonly Technology[];
  projectUrl: string;
}[];
export type ProjectData = (typeof projects)[number];
export default projects;
