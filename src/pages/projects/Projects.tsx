import { useEffect } from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import cover from "../../assets/books/front_cover_min.jpg";
import PageMeta from "../../components/page-meta/PageMeta";
import MyParticles from "../../components/particles/MyParticles";
import ProjectCard from "../../components/project-card/ProjectCard";
import projects from "../../shared/data/projectData";
import "./styles/projects.scss";

const BooksBanner = () => (
  <Link
    id="books"
    className="books-banner"
    to="/books"
    aria-labelledby="books-title"
  >
    <div className="books-art">
      <img src={cover} alt="Island Of Peace book cover" />
    </div>
    <div className="books-preview">
      <h2 id="books-title">Books</h2>
      <p>
        In <em>Island Of Peace</em>, a noble girl and her servant uncover the
        secrets of a world divided by magic.
      </p>
      <span>
        Explore books <FaArrowRight aria-hidden="true" />
      </span>
    </div>
  </Link>
);

export default function Projects() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#books") {
      document.getElementById("books")?.scrollIntoView({ block: "center" });
    }
  }, [hash]);

  const cards = projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
  ));

  return (
    <main className="projects">
      <PageMeta
        title="Projects"
        description="Explore Krystian’s software projects, from games and web apps to REST APIs and embedded systems, and his fantasy novel Island Of Peace."
      />
      <MyParticles />
      <header>
        <h1>Projects</h1>
        <hr />
      </header>
      <div className="projects-gallery">
        {cards.slice(0, 3)}
        <BooksBanner />
        {cards.slice(3)}
      </div>
    </main>
  );
}
