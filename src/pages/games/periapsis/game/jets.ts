// Reuse one noise buffer across burns. A fresh envelope per ignition lets
// a quick second tap start while the previous exhaust is still fading.
function engine(context: AudioContext) {
  const noise = context.createBuffer(
    1,
    context.sampleRate * 2,
    context.sampleRate,
  );
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  return function ignite() {
    const now = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const output = context.createGain();
    output.gain.value = 0;
    output.gain.linearRampToValueAtTime(1, now + 0.018);
    output.connect(context.destination);

    function layer(
      from: number,
      to: number,
      resonance: number,
      volume: number,
      attack = 0.22,
    ) {
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.Q.value = resonance;
      filter.frequency.value = from;
      filter.frequency.setTargetAtTime(to, now, attack);
      const gain = context.createGain();
      gain.gain.value = volume;
      source.connect(filter).connect(gain).connect(output);
    }

    layer(210, 74, 16, 0.22, 0.045); // Ignition kick settling into a low rumble
    layer(95, 165, 12, 0.3); // Combustion chamber
    layer(650, 2150, -4, 0.095); // Exhaust rush
    source.start(now, Math.random() * noise.duration);

    return () => {
      const release = Math.max(now + 0.018, context.currentTime);
      output.gain.setTargetAtTime(0, release, 0.024);
      source.stop(release + 0.14);
    };
  };
}

export function bindJets(signal: AbortSignal) {
  let context: AudioContext | undefined;
  let ignite: ReturnType<typeof engine> | undefined;
  let release: (() => void) | undefined;

  // Mobile browsers require a user gesture to unlock Web Audio.
  function unlock() {
    if (!window.AudioContext) return;
    if (!context) {
      context = new AudioContext();
      ignite = engine(context);
    }
    if (context.state === "suspended") void context.resume().catch(() => {});
  }

  window.addEventListener("keydown", unlock, { signal });
  window.addEventListener("pointerdown", unlock, { signal });
  window.addEventListener("pointerup", unlock, { signal });
  signal.addEventListener("abort", () => void context?.close());

  return function setBurning(active: boolean) {
    if (active) {
      release ??= ignite?.();
    } else if (release) {
      release();
      release = undefined;
    }
  };
}
