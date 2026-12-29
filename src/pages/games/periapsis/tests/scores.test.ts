import { formatTime, loadScores, saveScore, total } from "../game/scores";

afterEach(() => {
  localStorage.removeItem("periapsis.scores.v1");
  vi.restoreAllMocks();
});

it("ranks by clears before combined time and persists only three runs", () => {
  const five = { id: 1, times: [3000, 3000, 3000, 3000, 3000] };
  const four = { id: 2, times: [300, 400, 400, 400] };
  const faster = { id: 3, times: [100, 100, 100, 600] };
  for (const run of [four, faster, five, { id: 4, times: [50] }])
    saveScore([], run);
  expect(loadScores()).toEqual([five, faster, four]);
  expect(formatTime(total(five))).toBe("2:30.00");
  expect(formatTime(6091)).toBe("1:00.91");
});

it("keeps a single best checkpoint per run across clears and retries", () => {
  const first = saveScore([], { id: 1, times: [310] });
  const second = saveScore(first, { id: 1, times: [310, 420] });
  expect(second).toEqual([{ id: 1, times: [310, 420] }]);
  expect(saveScore(second, { id: 1, times: [310, 480] })).toEqual(second);
  expect(saveScore(second, { id: 1, times: [310, 370] })).toEqual([
    { id: 1, times: [310, 370] },
  ]);
});

it("ignores corrupted scores", () => {
  localStorage.setItem("periapsis.scores.v1", "{");
  expect(loadScores()).toEqual([]);
  localStorage.setItem(
    "periapsis.scores.v1",
    JSON.stringify([null, { id: 1, times: [] }, { id: 2, times: [-1] }]),
  );
  expect(loadScores()).toEqual([]);
});

it("still ranks runs in memory when storage is disabled", () => {
  const blocked = () => {
    throw new Error("blocked");
  };
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
  const run = { id: 1, times: [310] };
  expect(saveScore(loadScores(), run)).toEqual([run]);
});
