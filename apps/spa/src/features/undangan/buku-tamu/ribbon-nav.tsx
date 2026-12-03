import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { Button, Dialog, DialogTrigger, Popover } from "react-aria-components";
import { LuBookOpen, LuMusic, LuPause } from "react-icons/lu";

import { undanganSections } from "@/features/undangan/sections";
import { useMusic } from "@/features/undangan/use-music";
import { useTranslation } from "@/providers/i18n/context";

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

  const pages = undanganSections(view);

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
