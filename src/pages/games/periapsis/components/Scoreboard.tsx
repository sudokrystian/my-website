import { formatTime, total, type Run } from "../game/scores";

type Props = { scores: Run[]; current?: Run | null };

export function Scoreboard({ scores, current }: Props) {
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
        {currentRank === 0 ? "Your best flight so far!" : "Best runs"}
      </span>
      <span className="score-list">
        {scores.map((score, index) => (
          <span key={score.id} aria-current={index === currentRank}>
            <span className="rank">#{index + 1}</span>
            {score.times.length} {score.times.length === 1 ? "level" : "levels"}
            <span className="score-time">{formatTime(total(score))}</span>
          </span>
        ))}
      </span>
    </span>
  );
}
