import { bindFlightAudio } from "../game/flightAudio";

afterEach(() => vi.unstubAllGlobals());

it("raises Slipstream, adds Arcade Pop only at the finish and resets pitch", async () => {
  const played: { clip: string; rate: number; volume: number }[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => ({ arrayBuffer: async () => url })),
  );
  vi.stubGlobal(
    "AudioContext",
    class {
      currentTime = 0;
      close = vi.fn();
      decodeAudioData = async (data: string) => data;
      createGain = () => ({ gain: { value: 0 }, connect: vi.fn() });
      createBufferSource = () => ({
        playbackRate: { value: 1 },
        buffer: "",
        volume: 0,
        connect(node: GainNode) {
          this.volume = node.gain.value;
        },
        start() {
          played.push({
            clip: this.buffer,
            rate: this.playbackRate.value,
            volume: this.volume,
          });
        },
      });
    },
  );
  const events = new AbortController();
  const { gate } = bindFlightAudio(events.signal);
  window.dispatchEvent(new Event("keydown"));
  await new Promise((resolve) => setTimeout(resolve, 0));
  gate(1, false);
  gate(2, false);
  gate(3, true);
  gate(1, false);
  expect(played.map(({ clip }) => clip)).toEqual([
    expect.stringContaining("slipstream"),
    expect.stringContaining("slipstream"),
    expect.stringContaining("slipstream"),
    expect.stringContaining("arcade-pop"),
    expect.stringContaining("slipstream"),
  ]);
  expect(played[0].volume).toBe(0.12);
  expect(played[1].rate).toBeGreaterThan(played[0].rate);
  expect(played[2].rate).toBeGreaterThan(played[1].rate);
  expect(played[3].rate).toBe(1);
  expect(played[4]).toEqual(played[0]);
  events.abort();
});

it("starts once per burn, fades quick taps and closes the audio context on exit", () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  const start = vi.fn();
  const stop = vi.fn();
  const close = vi.fn();
  const connect = (node: unknown) => node;
  const param = () => ({
    value: 0,
    setTargetAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
  });
  vi.stubGlobal(
    "AudioContext",
    class {
      currentTime = 0;
      sampleRate = 44100;
      close = close;
      createBuffer = () => ({
        duration: 2,
        getChannelData: () => new Float32Array(16),
      });
      createBufferSource = () => ({ start, stop, connect });
      createGain = () => ({ gain: param(), connect });
      createBiquadFilter = () => ({ frequency: param(), Q: param(), connect });
    },
  );

  const events = new AbortController();
  const { jets } = bindFlightAudio(events.signal);
  jets(true);
  expect(start).not.toHaveBeenCalled();
  window.dispatchEvent(new Event("pointerdown"));
  jets(true);
  jets(true);
  expect(start).toHaveBeenCalledTimes(1);
  jets(false);
  jets(false);
  expect(stop).toHaveBeenCalledTimes(1);
  expect(stop.mock.calls[0][0]).toBeGreaterThan(0);
  jets(true);
  expect(start).toHaveBeenCalledTimes(2);
  events.abort();
  expect(close).toHaveBeenCalledOnce();
});
