import { useLayoutEffect } from "react";
import { Trans, useTranslation } from "react-i18next";
import AboutMeBox from "./components/AboutMeBox";
import AboutGallery from "./components/AboutGallery";
import EarthOrbit from "./components/EarthOrbit";
import AboutSkills from "./components/AboutSkills";
import PageMeta from "../../components/page-meta/PageMeta";
import "./styles/about.scss";
import HobbiesSection from "./components/HobbiesSection";
import stibo from "../../assets/about/stibo.png";
import via from "../../assets/experience/via.png";
import cern from "../../assets/experience/cern.png";
import holme from "../../assets/experience/holmegroup.png";
import aarhus from "../../assets/about/maskinmesterskole.png";

function Copy({ text }: { text: string }) {
  return (
    <Trans
      ns="about"
      defaults={text}
      components={{
        accent: <span className="about-highlight" />,
        emoji: <span aria-hidden="true" />,
        i: <i />,
        b: <b />,
      }}
    />
  );
}

function IntroList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div className="about-me-block">
      <h2>{heading}</h2>
      <ul className="about-list">
        {items.map((item) => (
          <li key={item}>
            <Copy text={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

type EntryProps = {
  logo: string;
  title: string;
  subtitle: string;
  date: string;
  groups: { heading?: string; bullets: string[] }[];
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
              <li key={bullet}>
                <Copy text={bullet} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}

const About = () => {
  const { t, i18n } = useTranslation("about");
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, [i18n.language]);
  const experienceSummaries = [
    {
      company: "Stibo Systems",
      logo: stibo,
      ...t("stibo", { returnObjects: true }),
    },
    {
      company: "CERN",
      logo: cern,
      date: "08/2020 – 09/2021",
      ...t("cern", { returnObjects: true }),
    },
    {
      company: "Holme Gruppen ASP",
      logo: holme,
      date: "04/2019 – 08/2020",
      ...t("holme", { returnObjects: true }),
    },
  ];
  const educationData = [
    {
      school: "VIA Horsens",
      logo: via,
      date: "2018 – 2022",
      ...t("via", { returnObjects: true }),
    },
    {
      school: "Erhvervsakademi Aarhus",
      logo: aarhus,
      date: "2016 – 2018",
      ...t("aarhus", { returnObjects: true }),
    },
  ];
  return (
    <main className="about-div orbit-page">
      <PageMeta title={t("metaTitle")} description={t("description")} />
      <div className="about-intro about-orbit">
        <EarthOrbit />
        <h1 className="orbit-title">{t("title")}</h1>
        <div className="about-me-block">
          {t("intro")
            .split("\n\n")
            .map((p) => (
              <p key={p}>
                <Copy text={p} />
              </p>
            ))}
        </div>
      </div>
      <AboutGallery />
      <div className="about-intro about-section-gap">
        <IntroList {...t("work", { returnObjects: true })} />
        <IntroList {...t("different", { returnObjects: true })} />
        <IntroList {...t("beyond", { returnObjects: true })} />
      </div>
      <AboutMeBox />

      <section id="experience-div" className="about-section">
        <h2>{t("sections.experience")}</h2>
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
        <h2>{t("sections.skills")}</h2>
        <AboutSkills />
      </section>

      <section id="education-div" className="about-section">
        <h2>{t("sections.education")}</h2>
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
        <h2>{t("sections.hobbies")}</h2>
        <HobbiesSection />
      </section>
    </main>
  );
};

export default About;
