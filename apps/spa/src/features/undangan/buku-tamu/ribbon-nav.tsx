import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { Button, Dialog, DialogTrigger, Popover } from "react-aria-components";
import { LuBookOpen, LuMusic, LuPause } from "react-icons/lu";

import { useMusic } from "@/features/undangan/use-music";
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
  const { isPlaying, handleToggle } = useMusic(music);

  return (
    <Button
      className="bt-pen-link"
      onPress={() => {
        void handleToggle();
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
