import { useLayoutEffect } from "react";
import { useLanguage } from "../../shared/language/language";
import AboutMeBox from "./components/AboutMeBox";
import AboutGallery from "./components/AboutGallery";
import AboutSkills from "./components/AboutSkills";
import PageMeta from "../../components/page-meta/PageMeta";
import "./styles/about.scss";
import HobbiesSection from "./components/HobbiesSection";
import type { SummaryGroup } from "../../shared/data/experienceData";
import * as englishExperience from "../../shared/data/experienceData";
import { polishExperience } from "../../shared/data/experienceData.pl";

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
  const { pl } = useLanguage();
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [pl]);
  const { experienceSummaries, educationData } = pl
    ? polishExperience
    : englishExperience;
  return (
    <main className="about-div orbit-page">
      <PageMeta
        title={pl ? "O mnie" : "About"}
        description={
          pl
            ? "Senior Software Engineer w Stibo Systems, wcześniej programista w CERN. Zajmuję się wydajnością wyszukiwania, cyberbezpieczeństwem i wykorzystaniem AI w pracy inżyniera."
            : "Senior software engineer at Stibo Systems and former CERN developer. I work on search performance, cybersecurity, and AI-assisted engineering."
        }
      />
      <div className="about-intro about-orbit">
        <h1 className="orbit-title">{pl ? "O mnie" : "About me"}</h1>
        {pl ? (
          <>
            <div className="about-me-block">
              <h2>Kim jestem</h2>
              <p>
                Cześć, mam na imię{" "}
                <span className="about-highlight">Krystian</span>. Jestem
                starszym inżynierem oprogramowania i uwielbiam, kiedy wszystko
                działa <b>szybko</b>, <b>niezawodnie</b> i jest{" "}
                <b>proste w obsłudze</b>.{" "}
                <span className="about-highlight">Java</span>,{" "}
                <span className="about-highlight">Elasticsearch</span>,{" "}
                <span className="about-highlight">Gradle</span> i{" "}
                <span className="about-highlight">React</span> to mój chleb
                powszedni. Odkąd do gry weszła{" "}
                <span className="about-highlight">AI</span>, straciłem rachubę,
                z ilu narzędzi korzystam.
              </p>
              <p>
                Powiedz mi, czego potrzebujesz, a jutro wrócę z działającym
                prototypem. Tylko najpierw spędzę większość dnia na
                kombinowaniu, jak sprawić, żeby algorytm, który świetnie działa
                dla tysiąca rekordów, równie dobrze poradził sobie z milionem…{" "}
                <span aria-hidden="true">🤖</span>
              </p>
            </div>
            <div className="about-me-block">
              <h2>Czym się zajmuję</h2>
              <ul className="about-list">
                <li>
                  <span className="about-highlight">Cyberbezpieczeństwo</span> —
                  w dobie AI mamy więcej dziur do załatania niż kiedykolwiek.
                  Żeby je znaleźć, zakładam biały kapelusz i odpalam{" "}
                  <span className="about-highlight">ARTEX</span>…
                </li>
                <li>
                  <span className="about-highlight">
                    Wydajność wyszukiwania
                  </span>{" "}
                  — struktury danych,{" "}
                  <span className="about-highlight">notacja dużego O</span> i
                  wyciskanie ostatnich kropli wydajności z ogromnych baz danych
                  współdzielonych przez wielu klientów.
                </li>
                <li>
                  <span className="about-highlight">Mentoring</span> — uwielbiam
                  pomagać młodszym programistom i zarażać ich pasją do
                  technologii.
                </li>
                <li>
                  <span className="about-highlight">
                    Łączę zespoły backendu, frontendu, DevOps i wdrożeń
                  </span>{" "}
                  — dbam o to, żebyśmy dobrze się rozumieli, i pomagam
                  rozwiązywać problemy po drodze.
                </li>
                <li>
                  Na co dzień korzystam z{" "}
                  <span className="about-highlight">Linuksa</span> 🐧, ale
                  chętnie sięgam po każdą platformę i narzędzia, które pozwolą
                  mi wykonać zadanie.
                </li>
              </ul>
            </div>
          </>
        ) : (
          <>
            <div className="about-me-block">
              <h2>Who I am</h2>
              <p>
                Hi, I'm <span className="about-highlight">Krystian</span> — a
                senior software engineer who loves making things <b>fast</b>,{" "}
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
                concept. Right after spending most of the day figuring out how
                to make the algorithm scale from a thousand records to a
                million... <span aria-hidden="true">🤖</span>
              </p>
            </div>

            <div className="about-me-block">
              <h2>What I do</h2>
              <ul className="about-list">
                <li>
                  <span className="about-highlight">Cybersecurity</span> — in
                  the age of AI, we've got more holes to patch than ever. To
                  figure out where they are, I put on my white hat and fire up{" "}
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
                  <span className="about-highlight">Mentor</span> — I love
                  helping junior devs and sharing my passion for tech
                </li>
                <li>
                  <span className="about-highlight">
                    Bridge between backend, frontend, DevOps, and deployment
                    teams
                  </span>{" "}
                  — I keep everyone on the same page and smooth out the rough
                  edges
                </li>
                <li>
                  Hands-on with <span className="about-highlight">Linux</span>{" "}
                  🐧, but happy to work with whatever platform and tools get the
                  job done
                </li>
              </ul>
            </div>
          </>
        )}
      </div>
      <AboutGallery />
      <div className="about-intro about-section-gap">
        {pl ? (
          <>
            <div className="about-me-block">
              <h2>Co mnie wyróżnia</h2>
              <ul className="about-list">
                <li>
                  W <span className="about-highlight">CERN</span> 🧑‍🔬 tworzyłem
                  narzędzia oparte na Gradle i usługi REST w Springu.
                </li>
                <li>
                  Pracowałem zarówno w startupach, gdzie trzeba było
                  improwizować, jak i przy dużych systemach zarządzania danymi
                  podstawowymi (MDM) dla przedsiębiorstw.
                </li>
                <li>
                  Usprawnianie pracy zespołu daje mi tyle samo frajdy co
                  przyspieszanie zapytań.
                </li>
              </ul>
            </div>
            <div className="about-me-block">
              <h2>Po godzinach</h2>
              <ul className="about-list">
                <li>Degustuję piwo i whiskey ze znajomymi z pracy 🍻🥃</li>
                <li>
                  Fascynują mnie AI, komputery kwantowe i nowe technologie 🤖⚛️
                </li>
                <li>
                  O modelach językowych, wydajności, danych, whiskey i piwie
                  mogę dyskutować zawsze! 😎
                </li>
              </ul>
            </div>
          </>
        ) : (
          <>
            <div className="about-me-block">
              <h2>What makes me different</h2>
              <ul className="about-list">
                <li>
                  I worked at <span className="about-highlight">CERN</span> 🧑‍🔬
                  on custom Gradle tooling and Spring REST services
                </li>
                <li>
                  I've worked in scrappy startups and on large-scale enterprise
                  master data management (MDM) systems
                </li>
                <li>
                  I get as much of a kick out of speeding up a team's workflow
                  as I do out of speeding up a query
                </li>
              </ul>
            </div>

            <div className="about-me-block">
              <h2>Beyond code</h2>
              <ul className="about-list">
                <li>Beer and whiskey tasting with colleagues 🍻🥃</li>
                <li>
                  Geeking out about AI, quantum computing, and new tech 🤖⚛️
                </li>
                <li>
                  Always up for a debate on LLMs, performance, data, whiskey,
                  and beer! 😎
                </li>
              </ul>
            </div>
          </>
        )}
      </div>

      <AboutMeBox />

      <section id="experience-div" className="about-section">
        <h2>{pl ? "Doświadczenie" : "Experience"}</h2>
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
        <h2>{pl ? "Umiejętności" : "Skills"}</h2>
        <AboutSkills />
      </section>

      <section id="education-div" className="about-section">
        <h2>{pl ? "Wykształcenie" : "Education"}</h2>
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
        <h2>{pl ? "Zainteresowania" : "Hobbies"}</h2>
        <HobbiesSection />
      </section>
    </main>
  );
};

export default About;
