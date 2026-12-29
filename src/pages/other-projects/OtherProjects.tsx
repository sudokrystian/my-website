import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import cover from "../../assets/books/front_cover_min.jpg";
import PageMeta from "../../components/page-meta/PageMeta";
import MyParticles from "../../components/particles/MyParticles";
import "./other-projects.scss";

const OtherProjects = () => (
  <main className="other-projects">
    <PageMeta
      title="Other projects"
      description="Explore Krystian’s projects beyond software, starting with the fantasy novel Island Of Peace."
    />
    <MyParticles />
    <header>
      <h1>Other projects</h1>
      <hr />
    </header>
    <Link className="books-banner" to="/books" aria-labelledby="books-title">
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
  </main>
);

export default OtherProjects;
