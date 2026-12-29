import AboutMeBox from "./components/AboutMeBox";
import AboutGallery from "./components/AboutGallery";
import AboutSkills from "./components/AboutSkills";
import PageMeta from "../../components/page-meta/PageMeta";
import "./styles/about.scss";
import HobbiesSection from "./components/HobbiesSection";
import {
  experienceSummaries,
  educationData,
} from "../../shared/data/experienceData";

type EntryProps = {
  logo: string;
  title: string;
  subtitle: string;
  date: string;
  bullets: string[];
};

function Entry({ logo, title, subtitle, date, bullets }: EntryProps) {
  return (
    <article className="about-entry">
      <img src={logo} alt="" loading="lazy" />
      <div className="entry-heading">
        <h3>{title}</h3>
        <span>{subtitle}</span>
      </div>
      <span className="entry-date">{date}</span>
      <ul className="about-list">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}

const About = () => {
  return (
    <main className="about-div orbit-page">
      <PageMeta
        title="About"
        description="Backend-focused software engineer — experience at CERN and Stibo Systems, skills in Java, Elasticsearch, Gradle, and React."
      />
      <div className="about-intro about-orbit">
        <h1 className="about-title">About me</h1>
        <div className="about-me-block">
          <h2>Who I am</h2>
          <p>
            Hi, I'm <span className="about-highlight">Krystian</span> — a
            backend-focused software engineer who loves making things{" "}
            <b>fast</b>, <b>reliable</b>, and <b>easy to use</b>. My core
            playgrounds are <span className="about-highlight">Java</span>,{" "}
            <span className="about-highlight">Elasticsearch</span>,{" "}
            <span className="about-highlight">Gradle</span>, and{" "}
            <span className="about-highlight">React</span>, but I'm always up
            for exploring new tech that gets the job done right.
          </p>
        </div>

        <div className="about-me-block">
          <h2>What I Do</h2>
          <ul className="about-list">
            <li>
              <span className="about-highlight">Search performance</span>{" "}
              specialist — data structures,{" "}
              <span className="about-highlight">Big O Notation</span>, and
              squeezing out every bit of efficiency
            </li>
            <li>
              <span className="about-highlight">Mentor</span> — love helping
              junior devs and sharing what I've learned
            </li>
            <li>
              <span className="about-highlight">
                Bridge between backend, DevOps, and deployment teams
              </span>{" "}
              — keeping everyone on the same page, smoothing out the process
            </li>
            <li>
              Hands-on with <span className="about-highlight">Linux</span> 🐧,
              but platform-agnostic and tool-agnostic
            </li>
          </ul>
        </div>
      </div>
      <AboutGallery />
      <div className="about-intro about-section-gap">
        <div className="about-me-block">
          <h2>What Makes Me Different</h2>
          <ul className="about-list">
            <li>
              Worked at <span className="about-highlight">CERN</span> 🧑‍🔬 on
              custom Gradle tooling and Spring REST services
            </li>
            <li>
              Experience in both scrappy startups and large-scale corporate MDM
              (Master Data Management)
            </li>
            <li>
              Enjoy optimizing not just code, but also teams and workflows
            </li>
          </ul>
        </div>

        <div className="about-me-block">
          <h2>Beyond Code</h2>
          <ul className="about-list">
            <li>Beer and whiskey tasting with colleagues 🍻🥃</li>
            <li>Geeking out about AI, quantum computing, and new tech 🤖⚛️</li>
            <li>
              Always up for a debate on performance, data, or whiskey vs. beer!
              😎
            </li>
          </ul>
        </div>
      </div>

      <AboutMeBox />

      <section id="experience-div" className="about-section">
        <h2>Experience</h2>
        {experienceSummaries.map(({ company, role, logo, date, bullets }) => (
          <Entry
            key={company}
            title={company}
            subtitle={role}
            logo={logo}
            date={date}
            bullets={bullets}
          />
        ))}
      </section>

      <section id="skills-div" className="about-section">
        <h2>Skills</h2>
        <AboutSkills />
      </section>

      <section id="education-div" className="about-section">
        <h2>Education</h2>
        <div className="education-grid">
          {educationData.map(({ school, title, logo, date, bullets }) => (
            <Entry
              key={school}
              title={title}
              subtitle={school}
              logo={logo}
              date={date}
              bullets={bullets}
            />
          ))}
        </div>
      </section>

      <section id="hobbies-div" className="about-section">
        <h2>Hobbies</h2>
        <HobbiesSection />
      </section>
    </main>
  );
};

export default About;
