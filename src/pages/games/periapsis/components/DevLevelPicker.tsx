import { courses } from "../game/course";
import "../styles/dev-level-picker.scss";

export default function DevLevelPicker({
  onLaunch,
}: {
  onLaunch: (index: number) => void;
}) {
  return (
    <div
      className="dev-level-picker"
      role="group"
      aria-label="Launch a level"
      onKeyDown={(event) => {
        // Let the focused button handle activation before the launch shortcut.
        if (event.key === "Enter" || event.key === " ") event.stopPropagation();
      }}
    >
      <small>Dev · Level select</small>
      {courses.map((course, index) => (
        <button key={course.name} onClick={() => onLaunch(index)}>
          <b>{String(index + 1).padStart(2, "0")}</b> {course.name}
        </button>
      ))}
    </div>
  );
}
