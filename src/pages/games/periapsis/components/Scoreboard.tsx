import { useTranslation } from "react-i18next";
import { formatTime, total, type Run } from "../game/scores";

type Props = { scores: Run[]; current?: Run | null };

export function Scoreboard({ scores, current }: Props) {
  const { t } = useTranslation("periapsis");
  if (!scores.length) return null;
  const currentRank = scores.findIndex(
    (score) =>
      score.id === current?.id &&
      score.times.length === current.times.length &&
      total(score) === total(current),
  );
  return (
    <span className="scoreboard">
      <span className="score-title">
        {t(currentRank === 0 ? "scores.best" : "scores.title")}
      </span>
      <span className="score-list">
        {scores.map((score, index) => (
          <span key={score.id} aria-current={index === currentRank}>
            <span className="rank">#{index + 1}</span>
            {t("scores.levels", { count: score.times.length })}
            <span className="score-time">{formatTime(total(score))}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
