import { chickenPosition, crossing, tickChicken } from "./chicken";
import { dt } from "./physics";

it("crosses at constant speed, waits three seconds and alternates lanes", () => {
  const state = crossing();
  for (const lane of [0.32, 0.68, 0.32]) {
    expect(chickenPosition(state)).toEqual({ progress: 0, lane });
    for (let second = 1; second <= 8; second++) {
      for (let i = 0; i < Math.round(1 / dt); i++) tickChicken(state);
      if (second < 8)
        expect(chickenPosition(state)).toEqual({ progress: second / 8, lane });
    }
    for (let i = 0; i < Math.round(3 / dt); i++) {
      expect(chickenPosition(state)).toBeNull();
      tickChicken(state);
    }
  }
});

it("calls exactly once per pass at a new time while visible", () => {
  const random = vi
    .spyOn(Math, "random")
    .mockReturnValueOnce(0)
    .mockReturnValueOnce(0.99);
  try {
    const state = crossing();
    const calls = [];
    for (let i = 0; i < Math.round(22 / dt); i++) {
      if (tickChicken(state)) calls.push(chickenPosition(state)?.progress);
    }
    expect(calls).toHaveLength(2);
    expect(calls[0]).toBeCloseTo(0.2);
    expect(calls[1]).toBeCloseTo(0.794);
  } finally {
    random.mockRestore();
  }
});
