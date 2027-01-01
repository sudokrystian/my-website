import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { writeSetting } from "../game/storage";
import type { Course } from "../game/course";
import { FiVolume2, FiVolumeX } from "react-icons/fi";
import squawk from "../assets/sounds/squawk.wav";
import chickenImpact from "../assets/sounds/chicken-impact.wav";
import spit from "../assets/sounds/ptooey.wav";
import explosion from "../assets/sounds/explosion.wav";
import nebulite from "../../../../assets/music/Nebulite - Back To Synthwave.mp3";
import cassiopeia from "../../../../assets/music/Zambolino - Cassiopeia.mp3";
import nightDrive from "../../../../assets/music/Walen - Night Drive.mp3";
import neon from "../../../../assets/music/ESCP - Neon Metaphor.mp3";
import hawk from "../../../../assets/music/HiLau - Night Hawk.mp3";
import signal from "../../../../assets/music/Johny Grimes - Signal.mp3";
import midnight from "../../../../assets/music/Sunborn - Midnight Drive.mp3";

const tracks = [nightDrive, cassiopeia, nebulite, neon, hawk, signal, midnight];

export function Music({
  started,
  chicken,
  muted,
  setMuted,
}: {
  started: boolean;
  chicken: Course["chickens"];
  muted: boolean;
  setMuted: (muted: boolean) => void;
}) {
  const { t } = useTranslation("periapsis");
  const player = useRef<HTMLAudioElement>(null);
  const [track, setTrack] = useState(0);
  useEffect(() => {
    const audio = player.current!;
    audio.volume = 0.25;
    function sync() {
      if (!started || muted || document.hidden) {
        audio.pause();
        return;
      }
      void audio.play().catch((error) => {
        if (error.name === "NotAllowedError") setMuted(true);
      });
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      audio.pause();
    };
  }, [started, muted, track, setMuted]);
  const label = t(muted ? "menu.unmute" : "menu.mute");
  return (
    <>
      <audio
        ref={player}
        src={tracks[track]}
        preload="none"
        onEnded={() => setTrack((i) => (i + 1) % tracks.length)}
      />
      <audio data-explosion src={explosion} muted={muted} preload="auto" />
      {chicken && (
        <>
          <audio data-squawk src={squawk} muted={muted} preload="auto" />
          <audio data-impact src={chickenImpact} muted={muted} preload="auto" />
          {(chicken === "spitfire" || chicken === "patrol") && (
            <audio data-spit src={spit} muted={muted} preload="auto" />
          )}
        </>
      )}
      <button
        aria-label={label}
        title={label}
        onClick={(event) => {
          if (event.detail > 0) event.currentTarget.blur();
          writeSetting("periapsis.muted", String(!muted));
          setMuted(!muted);
        }}
      >
        {muted ? <FiVolumeX /> : <FiVolume2 />}
        <span>{label}</span>
      </button>
    </>
  );
}
