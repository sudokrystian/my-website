import { FiArrowDown } from "react-icons/fi";
import { experienceDetails } from "../../../shared/data/experienceData";
import "../styles/experience-navigation.scss";

export default function ExperienceNavigation() {
  return (
    <nav
      id="companies"
      className="experience-navigation"
      aria-label="Companies"
      tabIndex={-1}
    >
      {experienceDetails.map(({ id, company, logo }) => (
        <a key={id} href={`#${id}`}>
          <img src={logo} alt="" />
          <span>{company}</span>
          <FiArrowDown aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
