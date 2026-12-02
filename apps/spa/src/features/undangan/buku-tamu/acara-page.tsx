import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { LuMapPin } from "react-icons/lu";

import { formatAcaraTime, formatLongDate } from "@/features/undangan/format";
import { useTranslation } from "@/providers/i18n/context";

export const AcaraPage = ({
  folio,
  view,
}: {
  folio: number;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();

  return (
    <section aria-labelledby="bt-page-acara" className="bt-sheet" id="acara">
      <h2 className="bt-display-m" id="bt-page-acara">
        {t("undangan.pageAcara")}
      </h2>
      <div className="bt-gap" />

      <ol className="bt-entries">
        {view.acara.map((acara, index) => (
          <li key={acara.id} className="bt-row">
            <span className="bt-rownum">{index + 1}</span>
            <h3 className="bt-display-m">
              {acara.name}
              {acara.updatedAt === undefined ? null : (
                <span className="bt-margin-note">{t("undangan.updated")}</span>
              )}
            </h3>
            <p>{formatLongDate(acara.startsAt, acara.timeZone, locale)}</p>
            <p>{formatAcaraTime(acara, locale, t("undangan.untilDone"))}</p>
            <p className="bt-strong">{acara.venueName}</p>
            <p className="bt-quiet">{acara.address}</p>
            {acara.mapsUrl === undefined ? null : (
              <a
                className="bt-pen-link"
                href={acara.mapsUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <LuMapPin aria-hidden="true" />
                {t("undangan.openMap")}
              </a>
            )}
          </li>
        ))}
      </ol>

      <span className="bt-folio">{folio}</span>
    </section>
  );
};
