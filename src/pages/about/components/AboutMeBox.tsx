import { useLanguage } from "../../../shared/language/language";
import {
  FaBriefcase,
  FaCode,
  FaGraduationCap,
  FaGamepad,
} from "react-icons/fa";
import { FiArrowDown } from "react-icons/fi";
import "../styles/about-me-box.scss";

const sections = [
  {
    id: "experience-div",
    label: "Experience",
    polish: "Doświadczenie",
    icon: FaBriefcase,
  },
  { id: "skills-div", label: "Skills", polish: "Umiejętności", icon: FaCode },
  {
    id: "education-div",
    label: "Education",
    polish: "Wykształcenie",
    icon: FaGraduationCap,
  },
  {
    id: "hobbies-div",
    label: "Hobbies",
    polish: "Zainteresowania",
    icon: FaGamepad,
  },
];

export default function AboutMeBox() {
  const { pl } = useLanguage();
  return (
    <nav
      className="about-me-boxes"
      aria-label={pl ? "Sekcje strony o mnie" : "About sections"}
    >
      {sections.map(({ id, label, polish, icon: Icon }) => (
        <a key={id} href={`#${id}`}>
          <Icon aria-hidden="true" />
          {pl ? polish : label}
          <FiArrowDown aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
