import { useLanguage } from "../../shared/language/language";
import { useLayoutEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import cover from "../../assets/books/front_cover_min.jpg";
import PageMeta from "../../components/page-meta/PageMeta";
import ProjectCard from "../../components/project-card/ProjectCard";
import ResponsiveBackground from "../../shared/components/ResponsiveBackground/ResponsiveBackground";
import { polishProjects } from "../../shared/data/projectData.pl";
import englishProjects from "../../shared/data/projectData";
import belt1280 from "./assets/asteroid-belt-1280.webp";
import belt1920 from "./assets/asteroid-belt-1920.webp";
import belt2560 from "./assets/asteroid-belt-2560.webp";
import belt3840 from "./assets/asteroid-belt-3840.webp";
import belt5120 from "./assets/asteroid-belt-5120.webp";
import ProjectAsteroids from "./components/ProjectAsteroids";
import "./styles/projects.scss";

const BooksBanner = () => {
  const { pl, url } = useLanguage();
  return (
    <Link
      id="books"
      className="books-banner"
      to={url("/books")}
      aria-labelledby="book-label books-title"
    >
      <div className="books-art">
        <img
          src={cover}
          alt={
            pl
              ? "Okładka książki Island of Peace"
              : "Island of Peace book cover"
          }
        />
      </div>
      <div className="books-preview">
        <span id="book-label">{pl ? "Moja książka" : "My book"}</span>
        <h2 id="books-title">Island of Peace</h2>
        <p>
          {pl
            ? "Młoda szlachcianka i jej sługa odkrywają tajemnice świata podzielonego przez magię."
            : "A noble girl and her servant uncover the secrets of a world divided by magic."}
        </p>
        <span className="book-action">
          {pl ? "Poznaj książkę" : "Discover the book"}{" "}
          <FaArrowRight aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
};

export default function Projects() {
  const { pl } = useLanguage();
  const projects = pl ? polishProjects : englishProjects;
  const gallery = useRef<HTMLDivElement>(null);
  const { hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target || target.parentElement !== gallery.current) return;

    target.focus({ preventScroll: true });
    const topMargin = parseFloat(getComputedStyle(target).scrollMarginTop);
    const fits = target.offsetHeight + topMargin <= window.innerHeight;
    target.scrollIntoView({
      block: fits ? "center" : "start",
      behavior: "instant",
    });
  }, [hash, pl]);

  const cards = projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
  ));

  return (
    <main className="projects orbit-page">
      <PageMeta
        title={pl ? "Projekty" : "Projects"}
        description={
          pl
            ? "Moje gry, aplikacje internetowe, API REST i systemy wbudowane oraz powieść fantasy Island of Peace."
            : "Explore Krystian’s software projects, from games and web apps to REST APIs and embedded systems, and his fantasy novel Island of Peace."
        }
      />
      <ResponsiveBackground
        className="asteroid-belt"
        src={belt1920}
        sizes="max(100vw, 740px)"
        variants={{
          1280: belt1280,
          1920: belt1920,
          2560: belt2560,
          3840: belt3840,
          5120: belt5120,
        }}
      />
      <div className="projects-heading">
        <h1 className="orbit-title">
          <span>{pl ? "Projekty" : "Projects"}</span>
        </h1>
        <ProjectAsteroids gallery={gallery} />
      </div>
      <div className="projects-gallery" ref={gallery}>
        {cards.slice(0, 3)}
        <BooksBanner />
        {cards.slice(3)}
      </div>
    </main>
  );
}
