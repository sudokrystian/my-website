import stibo from "../../assets/experience/stibo.png";
import stiboAbout from "../../assets/about/stibo.png";
import via from "../../assets/experience/via.png";
import cern from "../../assets/experience/cern.png";
import holme from "../../assets/experience/holmegroup.png";
import maskinmesterskole from "../../assets/about/maskinmesterskole.png";

import type { Technology } from "../technologies/technologyBadges";

export type SummaryGroup = { heading?: string; bullets: string[] };

export interface ExperienceSummary {
  company: string;
  logo: string;
  date: string;
  role: string;
  groups: SummaryGroup[];
}

export interface ExperienceDetail {
  id: string;
  company: string;
  logo: string;
  date: string;
  role: string;
  sections: { title: string; content: string; bullets?: string[] }[];
  technologies: { technology: Technology; label?: string }[];
}

export interface Education {
  school: string;
  logo: string;
  date: string;
  title: string;
  bullets: string[];
}

// Shared between About (summary) and Experience (detail) pages
export const experienceSummaries: ExperienceSummary[] = [
  {
    company: "Stibo Systems",
    logo: stiboAbout,
    date: "08/2022 – now",
    role: "Senior Full-Stack Software Engineer · System Design",
    groups: [
      {
        heading: "AI-Assisted Engineering",
        bullets: [
          "I use ARTEX to poke holes in our test systems, then patch them before someone else finds them.",
          "My security work ranges from unsafe frontend routing and risky JavaScript execution on the Java backend to Azure certificates and Keycloak.",
          "I orchestrate coding agents and write reusable skills, rules, and project instructions in files like CLAUDE.md. I want the next person (or robot) working on my components to know how and why they work.",
        ],
      },
      {
        heading: "Engineering Foundations",
        bullets: [
          "I build and optimize search systems with Java, Elasticsearch, and React.",
          "I mentor junior developers and design software architecture.",
          "I bring backend, DevOps, and deployment teams together across projects.",
        ],
      },
    ],
  },
  {
    company: "CERN",
    logo: cern,
    date: "08/2020 – 09/2021",
    role: "DevOps, System Design",
    groups: [
      {
        bullets: [
          "Author of a new version of CBNG — custom Gradle build tool",
          "Co-author of Controls Artifact Service — Spring REST service",
          "Support for Java, Groovy, Kotlin, Bash scripts in legacy applications",
        ],
      },
    ],
  },
  {
    company: "Holme Gruppen ASP",
    logo: holme,
    date: "04/2019 – 08/2020",
    role: "Full Stack Web Developer, System Design",
    groups: [
      {
        bullets: [
          "Maintenance and further development of old systems (PHP 5.3)",
          "Creating automated systems for loans and RKI verification",
          "Writing custom plugins for WordPress and PrestaShop with PHP 7",
          "Designing and implementing new websites",
        ],
      },
    ],
  },
];

export const experienceDetails: ExperienceDetail[] = [
  {
    id: "stibo-systems",
    company: "Stibo Systems",
    logo: stibo,
    date: "08/2022 – now",
    role: "Senior Full-Stack Software Engineer · System Design",
    sections: [
      {
        title: "AI-Assisted Engineering",
        content:
          "I've been working with large language models since 2019. I thought the first versions of ChatGPT were impressive. Seeing what I could do with Claude Mythos and the newer Fable and Opus models blew my mind.\n\nIn 2025, I started noticing a shift in my day-to-day work. Writing code was rarely the bottleneck anymore. I was spending more time on architecture, design, and testing. An agent can write a search query in seconds. How well will it perform when a customer has millions of records?\n\nI set up my projects so my teammates can use either Codex or Claude Code. The tricky part is keeping project instructions, reusable skills, and rules useful across thousands of components. What belongs in a CLAUDE.md file? Who will maintain it? What should be obvious from reading the code?\n\n2026 was hectic. Thanks to my awesome teammates, we managed to modernize our software and automate a lot of our day-to-day work.",
      },
      {
        title: "Cybersecurity — Putting on My White Hat",
        content:
          "By the end of 2026, I was spending most of my time securing the components I own. Before I could put on my white hat, I had a security problem of my own. The original ARTEX repository had been taken down, and I couldn't tell which of the unofficial forks I could trust.\n\nSo I ran ARTEX in an isolated sandbox against a test instance of our application. I also experimented with tools like Hermes to see what I'd missed. I wanted to find and fix vulnerabilities before anyone could exploit them.\n\nSome problems are a lot easier to prevent on a whiteboard than to fix in a running system. That's why I like to ask “What could go wrong here?” while we're still sketching out the design.",
      },
      {
        title: "Engineering Foundations",
        content:
          "I work with Java, Elasticsearch, Gradle, and React to build new features for our master data management platform. I also spend plenty of time digging through legacy code to keep critical systems running.\n\nSearch performance is where I really get to geek out. Working with massive datasets has taken me deep into JVM internals and memory management, and I've also worked on the challenges of supporting AI-driven data quality features.\n\nI also mentor junior developers, design solutions, and get the backend, DevOps, and deployment teams on the same page.",
      },
    ],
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
    role: "Student Instructor & Student Guard",
    sections: [
      {
        title: "Student Instructor (09/2021 – 12/2021)",
        content:
          "As a part-time Java instructor, I learned as much from my students as I taught them. Inexperience doesn't always mean being wrong—fresh perspectives often surprised me and challenged my own ways of thinking. It reminded me that even as someone who likes to think outside the box, there's always more room to grow.\n\nTeaching showed me how important communication is in programming. Sometimes, just five extra minutes of explanation or a different point of view can save hours of confusion. I really enjoyed presenting logical problems and hearing insights from students with diverse backgrounds. I encouraged teamwork, open-mindedness, and independent projects, and was proud to see several students become passionate about game development as a result.",
      },
      {
        title: "Student Guard (08/2021 – 09/2022)",
        content:
          "As a student guard, I help both students and visitors at VIA University College. This role has helped me further develop my people skills and taught me a lot about patience and cultural awareness. Interacting with people from many backgrounds, I've learned how different perspectives can either cause conflict or lead to unique insights, depending on how you approach them. Finding common ground and appreciating individual differences has made me a better communicator and teammate.",
      },
    ],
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
    role: "DevOps Engineer",
    sections: [
      {
        title: "Role & Highlights",
        content:
          "As a part of the DevOps team, I was responsible for system design, maintenance, and support across multiple projects. My two key projects—CBNG and Controls Artifact Service—became daily tools for the entire CERN Beam Department.",
      },
      {
        title: "CBNGv4 (CommonBuild Next Generation)",
        content:
          "CBNG is a custom Gradle distribution providing essential tooling for developers at CERN. It configures projects to match CERN conventions and automates deployment to internal servers via Gradle tasks. The plugin architecture allows developers to use only what they need, keeping projects lightweight and maintainable. My version, based on Gradle 7, improved modularity, versioning, and documentation workflows, and supported both JFrog Artifactory and CERN's internal systems.",
        bullets: [
          "Java",
          "Kotlin",
          "Groovy",
          "Custom Gradle distribution & plugins",
          "XML specification reader (Maven compatibility)",
          "Jenkins & JFrog integration",
        ],
      },
      {
        title: "Controls Artifact Service",
        content:
          "CAS is a custom versioning tool for CERN. Instead of specific dependency versions, aliases like PRO indicate the most stable release. CAS resolves these aliases in Gradle or Maven builds, minimizing downtime and simplifying updates. With thousands of dependencies per application, the focus was on reliability and speed—leveraging JPA Entity Graph for database efficiency. As a frontend, we built an Angular app for live alias management by admins.",
        bullets: [
          "Java",
          "Spring REST Service",
          "Two-factor JWT authentication",
          "Optimized JPA Entity Graph queries",
          "Angular",
        ],
      },
    ],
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
    role: "Web Developer",
    sections: [
      {
        title: "Role & Overview",
        content:
          "Like many developers, I kicked off my career with web development—working with a wide variety of systems and CMSs. This was definitely the job where I had to be the most versatile.",
      },
      {
        title: "Key Technologies & Platforms",
        content: "",
        bullets: [
          "PHP",
          "JavaScript & jQuery",
          "TypeScript",
          "HTML, SCSS, CSS",
          "Python, Java, .NET",
          "WordPress, OpenCart, Prestashop plugins",
        ],
      },
      {
        title: "Highlights",
        content:
          "Holme Gruppen delivers a huge variety of services, from e-commerce shops to financial broker sites and product comparison platforms. The work required a high level of adaptability—sometimes I had to learn a new framework or language in hours to resolve urgent issues.\n\nAll sites were live revenue generators, so any downtime meant lost profits. This created a high-pressure environment where I learned to stay cool and solve problems in a calm, organized way.",
      },
    ],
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
];

export const educationData: Education[] = [
  {
    school: "VIA Horsens",
    logo: via,
    date: "2018 – 2022",
    title: "ICT Software Engineering",
    bullets: [
      "System architecture",
      "Agile driven development",
      "Full-stack Software Engineering",
    ],
  },
  {
    school: "Erhvervsakademi Aarhus",
    logo: maskinmesterskole,
    date: "2016 – 2018",
    title: "Automotive Technology",
    bullets: ["ECU programming", "Physics and Mathematics", "Engine design"],
  },
];
