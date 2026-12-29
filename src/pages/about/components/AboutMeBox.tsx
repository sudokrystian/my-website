import {
  FaBriefcase,
  FaCode,
  FaGraduationCap,
  FaGamepad,
} from "react-icons/fa";
import { FiArrowDown } from "react-icons/fi";
import "../styles/about-me-box.scss";

const sections = [
  { id: "experience-div", label: "Experience", icon: FaBriefcase },
  { id: "skills-div", label: "Skills", icon: FaCode },
  { id: "education-div", label: "Education", icon: FaGraduationCap },
  { id: "hobbies-div", label: "Hobbies", icon: FaGamepad },
];

export default function AboutMeBox() {
  return (
    <nav className="about-me-boxes" aria-label="About sections">
      {sections.map(({ id, label, icon: Icon }) => (
        <a key={id} href={`#${id}`}>
          <Icon aria-hidden="true" />
          {label}
          <FiArrowDown aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
