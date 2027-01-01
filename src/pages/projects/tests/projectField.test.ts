import { assignCore, revealFossil } from "../motion/projectField";

it("absorbs only the first hit on a fossil and resets on respawn", () => {
  const asteroid = document.createElement("div");
  assignCore(asteroid, 0.32);
  expect(revealFossil(asteroid)).toBe(true);
  expect(asteroid.hasAttribute("data-revealed")).toBe(true);
  expect(revealFossil(asteroid)).toBe(false);
  assignCore(asteroid, 0.32);
  expect(asteroid.hasAttribute("data-revealed")).toBe(false);
  expect(revealFossil(asteroid)).toBe(true);
  assignCore(asteroid, 0.2);
  expect(revealFossil(asteroid)).toBe(false);
  expect(asteroid.hasAttribute("data-revealed")).toBe(false);
});

it("keeps the crystal and fossil ranges exclusive and clears the core on respawn", () => {
  const asteroid = document.createElement("div");
  assignCore(asteroid, 0.1499);
  expect(asteroid.dataset.core).toBe("cyan");
  assignCore(asteroid, 0.15);
  expect(asteroid.dataset.core).toBe("violet");
  assignCore(asteroid, 0.2999);
  expect(asteroid.dataset.core).toBe("violet");
  assignCore(asteroid, 0.3);
  expect(asteroid.dataset.core).toBe("fossil");
  assignCore(asteroid, 0.3499);
  expect(asteroid.dataset.core).toBe("fossil");
  assignCore(asteroid, 0.35);
  expect(asteroid.dataset.core).toBeUndefined();
});
