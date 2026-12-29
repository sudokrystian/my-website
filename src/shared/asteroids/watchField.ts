// Rebuild the simulation only when its layout or motion preference changes.
export function watchField(
  compactQuery: string,
  start: (compact: boolean) => () => void,
) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compact = window.matchMedia(compactQuery);
  let stop: (() => void) | undefined;

  function sync() {
    stop?.();
    stop = reduced.matches ? undefined : start(compact.matches);
  }

  sync();
  reduced.addEventListener("change", sync);
  compact.addEventListener("change", sync);
  return () => {
    stop?.();
    reduced.removeEventListener("change", sync);
    compact.removeEventListener("change", sync);
  };
}
