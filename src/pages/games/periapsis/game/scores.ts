import { readSetting, writeSetting } from "./storage";

const key = "periapsis.scores.v1";

export type Run = {
  id: number;
  times: number[]; // Centiseconds for each completed level, in campaign order.
};

export function total(run: Run) {
  return run.times.reduce((sum, time) => sum + time, 0);
}

export function formatTime(time: number) {
  const minutes = Math.floor(time / 6000);
  const seconds = Math.floor(time / 100) % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}.${String(time % 100).padStart(2, "0")}`;
}

function isRun(value: unknown): value is Run {
  return (
    !!value &&
    typeof value === "object" &&
    "id" in value &&
    Number.isSafeInteger(value.id) &&
    "times" in value &&
    Array.isArray(value.times) &&
    value.times.length > 0 &&
    value.times.every((time) => Number.isSafeInteger(time) && time > 0)
  );
}

function topThree(runs: Run[]) {
  const ranked = runs.sort(
    (a, b) => b.times.length - a.times.length || total(a) - total(b),
  );
  // Keep the best checkpoint of each run, even if a level is replayed.
  return ranked
    .filter((run, i) => ranked.findIndex((other) => other.id === run.id) === i)
    .slice(0, 3);
}

export function loadScores(): Run[] {
  try {
    const data: unknown = JSON.parse(readSetting(key) ?? "[]");
    return Array.isArray(data) ? topThree(data.filter(isRun)) : [];
  } catch {
    return [];
  }
}

export function saveScore(scores: Run[], run: Run) {
  const best = topThree([run, ...scores, ...loadScores()]);
  writeSetting(key, JSON.stringify(best));
  return best;
}
