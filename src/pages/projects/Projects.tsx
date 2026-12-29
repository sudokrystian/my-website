import { useLayoutEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import cover from "../../assets/books/front_cover_min.jpg";
import PageMeta from "../../components/page-meta/PageMeta";
import ProjectCard from "../../components/project-card/ProjectCard";
import projects from "../../shared/data/projectData";
import ProjectAsteroids from "./components/ProjectAsteroids";
import "./styles/projects.scss";

const BooksBanner = () => (
  <Link
    id="books"
    className="books-banner"
    to="/books"
    aria-labelledby="book-label books-title"
  >
    <div className="books-art">
      <img src={cover} alt="Island of Peace book cover" />
    </div>
    <div className="books-preview">
      <span id="book-label">My book</span>
      <h2 id="books-title">Island of Peace</h2>
      <p>
        A noble girl and her servant uncover the secrets of a world divided by
        magic.
      </p>
      <span className="book-action">
        Discover the book <FaArrowRight aria-hidden="true" />
      </span>
    </div>
  </Link>
);

export default function Projects() {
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
  }, [hash]);

  const cards = projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
  ));

  return (
    <main className="projects orbit-page">
      <PageMeta
        title="Projects"
        description="Explore Krystian’s software projects, from games and web apps to REST APIs and embedded systems, and his fantasy novel Island of Peace."
      />
      <div className="projects-heading">
        <h1 className="orbit-title">
          <span>Projects</span>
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
