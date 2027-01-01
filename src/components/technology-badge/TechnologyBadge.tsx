import type { resources } from "../../i18n";
import { useTranslation } from "react-i18next";
import {
  getTechnologyBadge,
  type Technology,
} from "../../shared/technologies/technologyBadges";
import "./technology-badge.scss";

type BadgeKey = keyof typeof resources.en.common.technologyBadges;
const labelKeys = new Map<string, BadgeKey>([
  ["Agent orchestration", "agentOrchestration"],
  ["Reusable agent skills", "agentSkills"],
  ["Project rules", "projectRules"],
  ["Azure certificates", "azureCertificates"],
  ["Machine learning", "machineLearning"],
  ["Neural network", "neuralNetwork"],
  ["Neural Network", "neuralNetworkTitle"],
  ["Shell scripts", "shellScripts"],
  ["Gradle plugins", "gradlePlugins"],
]);
type TechnologyBadgeProps = {
  technology: Technology;
  label?: string;
};

export default function TechnologyBadge({
  technology,
  label = technology,
}: TechnologyBadgeProps) {
  const { t } = useTranslation("common", { keyPrefix: "technologyBadges" });
  const key = labelKeys.get(label);
  const badge = getTechnologyBadge(technology);
  return (
    <li className="technology-badge">
      {"image" in badge ? (
        <img src={badge.image} alt="" loading="lazy" />
      ) : (
        <badge.icon color={badge.color} aria-hidden="true" />
      )}
      {key ? t(key) : label}
    </li>
  );
}
