import { useLanguage } from "../../shared/language/language";
import {
  getTechnologyBadge,
  type Technology,
} from "../../shared/technologies/technologyBadges";
import "./technology-badge.scss";

const polishLabels: Record<string, string> = {
  "Agent orchestration": "Orkiestracja agentów",
  "Reusable agent skills": "Umiejętności agentów",
  "Project rules": "Reguły projektu",
  "Azure certificates": "Certyfikaty Azure",
  "Machine learning": "Uczenie maszynowe",
  "Neural network": "Sieć neuronowa",
  "Neural Network": "Sieć neuronowa",
  "Shell scripts": "Skrypty powłoki",
  "Gradle plugins": "Wtyczki Gradle",
};
type TechnologyBadgeProps = {
  technology: Technology;
  label?: string;
};

export default function TechnologyBadge({
  technology,
  label = technology,
}: TechnologyBadgeProps) {
  const { pl } = useLanguage();
  const badge = getTechnologyBadge(technology);
  return (
    <li className="technology-badge">
      {"image" in badge ? (
        <img src={badge.image} alt="" loading="lazy" />
      ) : (
        <badge.icon color={badge.color} aria-hidden="true" />
      )}
      {pl ? (polishLabels[label] ?? label) : label}
    </li>
  );
}
