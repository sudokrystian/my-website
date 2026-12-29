import {
  getTechnologyBadge,
  type Technology,
} from "../../shared/technologies/technologyBadges";
import "./technology-badge.scss";

type TechnologyBadgeProps = {
  technology: Technology;
  label?: string;
};

export default function TechnologyBadge({
  technology,
  label = technology,
}: TechnologyBadgeProps) {
  const badge = getTechnologyBadge(technology);
  return (
    <li className="technology-badge">
      {"image" in badge ? (
        <img src={badge.image} alt="" loading="lazy" />
      ) : (
        <badge.icon color={badge.color} aria-hidden="true" />
      )}
      {label}
    </li>
  );
}
