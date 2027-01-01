import { useTranslation } from "react-i18next";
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
    id: "experience",
    icon: FaBriefcase,
  },
  { id: "skills", icon: FaCode },
  {
    id: "education",
    icon: FaGraduationCap,
  },
  {
    id: "hobbies",
    icon: FaGamepad,
  },
] as const;

export default function AboutMeBox() {
  const { t } = useTranslation("about");
  return (
    <nav className="about-me-boxes" aria-label={t("navigation")}>
      {sections.map(({ id, icon: Icon }) => (
        <a key={id} href={`#${id}-div`}>
          <Icon aria-hidden="true" />
          {t(`sections.${id}`)}
          <FiArrowDown aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
