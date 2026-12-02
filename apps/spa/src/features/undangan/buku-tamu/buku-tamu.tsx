import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";

import { AcaraPage } from "@/features/undangan/buku-tamu/acara-page";
import { AmplopPocket } from "@/features/undangan/buku-tamu/amplop-pocket";
import { BookCover, Colophon } from "@/features/undangan/buku-tamu/book-states";
import { GuestRow } from "@/features/undangan/buku-tamu/guest-row";
import { MempelaiPage } from "@/features/undangan/buku-tamu/mempelai-page";
import { RibbonNav } from "@/features/undangan/buku-tamu/ribbon-nav";
import { UcapanPage } from "@/features/undangan/buku-tamu/ucapan-page";
import {
  coupleNames,
  firstAcara,
  formatLongDate,
} from "@/features/undangan/format";
import type { UndanganActions } from "@/features/undangan/types";
import { useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/buku-tamu/buku-tamu.css";

export const BukuTamu = ({
  actions,
  notice,
  view,
}: {
  actions: UndanganActions;
  notice?: string | undefined;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();
  const [first, second] = view.mempelai;
  const opening = firstAcara(view);

  if (view.status === "closed") {
    return (
      <BookCover
        body={t("undangan.closedBody", { couple: coupleNames(view) })}
        hasColophon={view.tier === "free"}
        cloth={view.cloth}
        title={t("undangan.closedTitle")}
      />
    );
  }

  if (view.status === "off") {
    return (
      <BookCover
        body={t("undangan.offBody")}
        hasColophon={view.tier === "free"}
        cloth={view.cloth}
        title={t("undangan.offTitle")}
      />
    );
  }

  const hasAcara = view.acara.length > 0;
  const ucapanFolio = hasAcara ? 4 : 3;

  return (
    <div className="bt" lang="id" data-cloth={view.cloth}>
      {notice === undefined ? null : <p className="bt-notice">{notice}</p>}
      <RibbonNav view={view} />

      <main className="bt-book">
        <section aria-labelledby="bt-names" className="bt-sheet" id="jawaban">
          <h1 className="bt-names" id="bt-names">
            {first.nickname}
            <br />
            <span className="bt-names-and">&amp;</span> {second.nickname}
          </h1>
          {opening === undefined ? null : (
            <p>{formatLongDate(opening.startsAt, opening.timeZone, locale)}</p>
          )}
          <div className="bt-gap" />
          <GuestRow actions={actions} view={view} />
          <span className="bt-folio">1</span>
        </section>

        <MempelaiPage folio={2} view={view} />
        {hasAcara ? <AcaraPage folio={3} view={view} /> : null}
        <UcapanPage actions={actions} folio={ucapanFolio} view={view} />
        <AmplopPocket actions={actions} view={view} />

        {view.tier === "free" ? <Colophon /> : null}
      </main>
    </div>
  );
};
