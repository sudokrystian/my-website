import AboutMeBox from "./components/AboutMeBox";
import AboutGallery from "./components/AboutGallery";
import AboutSkills from "./components/AboutSkills";
import PageMeta from "../../components/page-meta/PageMeta";
import "./styles/about.scss";
import HobbiesSection from "./components/HobbiesSection";
import {
  type SummaryGroup,
  experienceSummaries,
  educationData,
} from "../../shared/data/experienceData";

type EntryProps = {
  logo: string;
  title: string;
  subtitle: string;
  date: string;
  groups: SummaryGroup[];
};

function Entry({ logo, title, subtitle, date, groups }: EntryProps) {
  return (
    <article className="about-entry">
      <img src={logo} alt="" loading="lazy" />
      <div className="entry-heading">
        <h3>{title}</h3>
        <span>{subtitle}</span>
      </div>
      <span className="entry-date">{date}</span>
      {groups.map(({ heading, bullets }) => (
        <div className="entry-group" key={heading ?? title}>
          {heading && <h4>{heading}</h4>}
          <ul className="about-list">
            {bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}

const About = () => {
  return (
    <main className="about-div orbit-page">
      <PageMeta
        title="About"
        description="Senior software engineer at Stibo Systems and former CERN developer. I work on search performance, cybersecurity, and AI-assisted engineering."
      />
      <div className="about-intro about-orbit">
        <h1 className="orbit-title">About me</h1>
        <div className="about-me-block">
          <h2>Who I am</h2>
          <p>
            Hi, I'm <span className="about-highlight">Krystian</span> — a senior
            software engineer who loves making things <b>fast</b>,{" "}
            <b>reliable</b>, and <b>easy to use</b>.{" "}
            <span className="about-highlight">Java</span>,{" "}
            <span className="about-highlight">Elasticsearch</span>,{" "}
            <span className="about-highlight">Gradle</span>, and{" "}
            <span className="about-highlight">React</span> are my bread and
            butter. Since <span className="about-highlight">AI</span> came
            along, I've lost count of how many tools are in my stack.
          </p>
          <p>
            Tell me what you need and I'll be back tomorrow with a proof of
            concept. Right after spending most of the day figuring out how to
            make the algorithm scale from a thousand records to a million...{" "}
            <span aria-hidden="true">🤖</span>
          </p>
        </div>

        <div className="about-me-block">
          <h2>What I do</h2>
          <ul className="about-list">
            <li>
              <span className="about-highlight">Cybersecurity</span> — in the
              age of AI, we've got more holes to patch than ever. To figure out
              where they are, I put on my white hat and fire up{" "}
              <span className="about-highlight">ARTEX</span>…
            </li>
            <li>
              <span className="about-highlight">Search performance</span>{" "}
              specialist — data structures,{" "}
              <span className="about-highlight">Big O notation</span>, and
              squeezing every last bit of performance out of massive
              multi-tenant databases
            </li>
            <li>
              <span className="about-highlight">Mentor</span> — I love helping
              junior devs and sharing my passion for tech
            </li>
            <li>
              <span className="about-highlight">
                Bridge between backend, frontend, DevOps, and deployment teams
              </span>{" "}
              — I keep everyone on the same page and smooth out the rough edges
            </li>
            <li>
              Hands-on with <span className="about-highlight">Linux</span> 🐧,
              but happy to work with whatever platform and tools get the job
              done
            </li>
          </ul>
        </div>
      </div>
      <AboutGallery />
      <div className="about-intro about-section-gap">
        <div className="about-me-block">
          <h2>What makes me different</h2>
          <ul className="about-list">
            <li>
              I worked at <span className="about-highlight">CERN</span> 🧑‍🔬 on
              custom Gradle tooling and Spring REST services
            </li>
            <li>
              I've worked in scrappy startups and on large-scale enterprise
              master data management (MDM) systems
            </li>
            <li>
              I get as much of a kick out of speeding up a team's workflow as I
              do out of speeding up a query
            </li>
          </ul>
        </div>

        <div className="about-me-block">
          <h2>Beyond code</h2>
          <ul className="about-list">
            <li>Beer and whiskey tasting with colleagues 🍻🥃</li>
            <li>Geeking out about AI, quantum computing, and new tech 🤖⚛️</li>
            <li>
              Always up for a debate on LLMs, performance, data, whiskey, and
              beer! 😎
            </li>
          </ul>
        </div>
      </div>

      <AboutMeBox />

      <section id="experience-div" className="about-section">
        <h2>Experience</h2>
        {experienceSummaries.map(({ company, role, logo, date, groups }) => (
          <Entry
            key={company}
            title={company}
            subtitle={role}
            logo={logo}
            date={date}
            groups={groups}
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
              groups={[{ bullets }]}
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
