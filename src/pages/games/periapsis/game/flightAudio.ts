import { engine } from "./jets";
import slipstream from "../assets/sounds/slipstream.mp3";
import arcadePop from "../assets/sounds/arcade-pop.mp3";

function prepareClip(
  context: AudioContext,
  url: string,
  volume: number,
  offset: number,
  signal: AbortSignal,
) {
  const gain = context.createGain();
  gain.gain.value = volume;
  gain.connect(context.destination);
  let clip: AudioBuffer | undefined;
  void fetch(url, { signal })
    .then((response) => response.arrayBuffer())
    .then((data) => context.decodeAudioData(data))
    .then((buffer) => {
      clip = buffer;
    })
    .catch(() => {}); // A missing effect should never interrupt a flight.

  return (rate = 1) => {
    if (!clip || signal.aborted) return;
    const source = context.createBufferSource();
    source.buffer = clip;
    source.playbackRate.value = rate;
    source.connect(gain);
    source.start(context.currentTime, offset);
  };
}

export function bindFlightAudio(signal: AbortSignal) {
  let context: AudioContext | undefined;
  let ignite: ReturnType<typeof engine> | undefined;
  let release: (() => void) | undefined;
  let sweep: ReturnType<typeof prepareClip> | undefined;
  let pop: ReturnType<typeof prepareClip> | undefined;

  // Unlock on launch, even when the ship coasts through the first gate.
  function unlock() {
    if (!window.AudioContext) return;
    if (!context) {
      context = new AudioContext();
      // Skip the quiet lead-ins so the transients land close to the crossing.
      sweep = prepareClip(context, slipstream, 0.12, 0.15, signal);
      pop = prepareClip(context, arcadePop, 0.16, 0.04, signal);
    }
    if (context.state === "suspended") void context.resume().catch(() => {});
  }

  window.addEventListener("keydown", unlock, { signal });
  window.addEventListener("pointerdown", unlock, { signal });
  window.addEventListener("pointerup", unlock, { signal });
  signal.addEventListener("abort", () => void context?.close());

  return {
    jets(active: boolean) {
      if (active && context) {
        ignite ??= engine(context);
        release ??= ignite();
      } else if (release) {
        release();
        release = undefined;
      }
    },
    gate(number: number, final: boolean) {
      // One semitone per gate keeps the sweep recognizable on longer courses.
      sweep?.(2 ** ((number - 1) / 12));
      if (final) pop?.();
    },
  };
}
