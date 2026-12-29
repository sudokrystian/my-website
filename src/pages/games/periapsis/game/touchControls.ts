export function bindTouchControls(
  hud: HTMLElement,
  signal: AbortSignal,
  clearInput: () => void,
) {
  const opts = { signal };
  const held = new Map<number, HTMLButtonElement>();
  const active = () => hud.classList.contains("touch-flight");

  function switchInput(touch: boolean) {
    if (active() === touch) return;
    clearInput();
    hud.classList.toggle("touch-flight", touch);
  }

  // The launch tap counts too. Keep the chosen mode across level changes.
  window.addEventListener(
    "pointerdown",
    (event) => switchInput(event.pointerType === "touch"),
    { signal, capture: true },
  );
  window.addEventListener(
    "keydown",
    (event) => {
      if (!event.repeat && !event.ctrlKey && !event.metaKey && !event.altKey)
        switchInput(false);
    },
    opts,
  );

  function release(event: PointerEvent) {
    const button = held.get(event.pointerId);
    if (!button) return;
    held.delete(event.pointerId);
    if (![...held.values()].includes(button)) button.classList.remove("held");
  }

  for (const button of hud.querySelectorAll<HTMLButtonElement>(
    "[data-control]",
  )) {
    button.addEventListener(
      "pointerdown",
      (event) => {
        if (event.pointerType !== "touch") return;
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        held.set(event.pointerId, button);
        button.classList.add("held");
      },
      opts,
    );
    button.addEventListener("pointerup", release, opts);
    button.addEventListener("pointercancel", release, opts);
    button.addEventListener("lostpointercapture", release, opts);
    button.addEventListener(
      "contextmenu",
      (event) => event.preventDefault(),
      opts,
    );
  }

  return {
    active,
    has(code: string) {
      for (const button of held.values()) {
        if (button.dataset.control === code) return true;
      }
      return false;
    },
    clear() {
      for (const button of held.values()) button.classList.remove("held");
      held.clear();
    },
  };
}
