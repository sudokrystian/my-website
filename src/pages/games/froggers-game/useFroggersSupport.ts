import { useSyncExternalStore } from "react";

// Keep the game's minimum width and catch landscape phones and touch tablets.
const unsupported = "(max-width: 768px), (hover: none) and (pointer: coarse)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia?.(unsupported);
  media?.addEventListener("change", onChange);
  return () => media?.removeEventListener("change", onChange);
}

function canPlay() {
  return !window.matchMedia?.(unsupported).matches;
}

export function useFroggersSupport() {
  return useSyncExternalStore(subscribe, canPlay);
}
