import { useUnmount } from "@reactuses/core";
import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { useRef, useState } from "react";
import { Button, Dialog, DialogTrigger, Popover } from "react-aria-components";
import { LuBookOpen, LuMusic, LuPause } from "react-icons/lu";

import { useTranslation } from "@/providers/i18n/context";

type PageKey =
  | "pageAnswer"
  | "pageMempelai"
  | "pageAcara"
  | "pageUcapan"
  | "pageAmplop";

interface PageLink {
  readonly id: string;
  readonly key: PageKey;
}

const MusicToggle = ({
  music,
}: {
  music: NonNullable<UndanganViewSchema["music"]>;
}) => {
  const { t } = useTranslation();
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

  return (
    <Button
      className="bt-pen-link"
      onPress={() => {
        void toggle();
      }}
    >
      {isPlaying ? (
        <LuPause aria-hidden="true" />
      ) : (
        <LuMusic aria-hidden="true" />
      )}
      {t(isPlaying ? "undangan.pauseMusic" : "undangan.playMusic")}
    </Button>
  );
};

export const RibbonNav = ({ view }: { view: UndanganViewSchema }) => {
  const { t } = useTranslation();

  const pages: readonly PageLink[] = [
    { id: "jawaban", key: "pageAnswer" },
    { id: "mempelai", key: "pageMempelai" },
    ...(view.acara.length > 0
      ? [{ id: "acara", key: "pageAcara" } as const]
      : []),
    { id: "ucapan", key: "pageUcapan" },
    ...(view.amplop === undefined
      ? []
      : [{ id: "amplop", key: "pageAmplop" } as const]),
  ];

  return (
    <>
      <DialogTrigger>
        <Button aria-label={t("undangan.pages")} className="bt-ribbon">
          <LuBookOpen aria-hidden="true" />
        </Button>
        <Popover offset={8} placement="bottom end">
          <Dialog aria-label={t("undangan.pages")} className="bt-slip">
            {({ close }) => (
              <ul className="bt-slip-list">
                {pages.map((page) => (
                  <li key={page.id}>
                    <a
                      className="bt-pen-link"
                      href={`#${page.id}`}
                      onClick={close}
                    >
                      {t(`undangan.${page.key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Dialog>
        </Popover>
      </DialogTrigger>
      {view.music === undefined ? null : (
        <div className="bt-music">
          <MusicToggle music={view.music} />
        </div>
      )}
    </>
  );
};
