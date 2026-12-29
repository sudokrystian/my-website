import { bindTouchControls } from "../game/touchControls";

function setup() {
  const events = new AbortController();
  const hud = document.createElement("div");
  document.body.append(hud);
  const [left, thrust] = ["KeyA", "KeyW"].map((code) => {
    const button = document.createElement("button");
    button.dataset.control = code;
    button.setPointerCapture = vi.fn();
    hud.append(button);
    return button;
  });
  const controls = bindTouchControls(hud, events.signal, () =>
    controls.clear(),
  );
  onTestFinished(() => {
    events.abort();
    hud.remove();
  });
  return { left, thrust, controls };
}

function touch(button: HTMLElement, type: string, pointerId: number) {
  button.dispatchEvent(
    new PointerEvent(type, { pointerType: "touch", pointerId }),
  );
}

it("releases steering independently of thrust and cancels interrupted touches", () => {
  const { left, thrust, controls } = setup();
  touch(left, "pointerdown", 1);
  touch(thrust, "pointerdown", 2);
  expect(controls.has("KeyA")).toBe(true);
  expect(controls.has("KeyW")).toBe(true);
  touch(left, "pointerup", 1);
  expect(controls.has("KeyA")).toBe(false);
  expect(controls.has("KeyW")).toBe(true);
  touch(thrust, "pointercancel", 2);
  expect(controls.has("KeyW")).toBe(false);
  expect(thrust).not.toHaveClass("held");
});

it("keeps a button pressed until its last pointer leaves", () => {
  const { thrust, controls } = setup();
  touch(thrust, "pointerdown", 1);
  touch(thrust, "pointerdown", 2);
  touch(thrust, "lostpointercapture", 1);
  expect(controls.has("KeyW")).toBe(true);
  touch(thrust, "lostpointercapture", 2);
  expect(controls.has("KeyW")).toBe(false);
});

it("clears held controls when switching back to keyboard or mouse", () => {
  const { left, controls } = setup();
  for (const event of [
    new KeyboardEvent("keydown", { code: "KeyW" }),
    new PointerEvent("pointerdown", { pointerType: "mouse" }),
  ]) {
    touch(left, "pointerdown", 1);
    expect(controls.active()).toBe(true);
    window.dispatchEvent(event);
    expect(controls.active()).toBe(false);
    expect(controls.has("KeyA")).toBe(false);
  }
});
