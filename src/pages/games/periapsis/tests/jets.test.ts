import { bindJets } from "../game/jets";

afterEach(() => vi.unstubAllGlobals());

it("starts once per burn, fades quick taps and closes the audio context on exit", () => {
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
  const jets = bindJets(events.signal);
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
