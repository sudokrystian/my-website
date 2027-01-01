import { useTranslation } from "react-i18next";
import { courses } from "../game/course";
import "../styles/dev-level-picker.scss";

export default function DevLevelPicker({
  onLaunch,
}: {
  onLaunch: (index: number) => void;
}) {
  const { t } = useTranslation("periapsis");
  return (
    <div
      className="dev-level-picker"
      role="group"
      aria-label={t("menu.select")}
      onKeyDown={(event) => {
        // Let the focused button handle activation before the launch shortcut.
        if (event.key === "Enter" || event.key === " ") event.stopPropagation();
      }}
    >
      <small>{t("menu.dev")}</small>
      {courses.map((course, index) => (
        <button key={course.id} onClick={() => onLaunch(index)}>
          <b>{String(index + 1).padStart(2, "0")}</b>{" "}
          {t(`levels.${course.id}.name`)}
        </button>
      ))}
    </div>
  );
}
