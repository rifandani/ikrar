import { useUnmount } from "@reactuses/core";
import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { useRef, useState } from "react";

export const useMusic = (music: NonNullable<UndanganViewSchema["music"]>) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useUnmount(() => {
    audioRef.current?.pause();
  });

  const toggle = async () => {
    if (audioRef.current === null) {
      const audio = new Audio(music.url);
      audio.loop = true;
      audioRef.current = audio;
    }

    const audio = audioRef.current;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return { isPlaying, handleToggle: toggle };
};
