import { Link } from "react-aria-components";

import { TEMPLATE_IDS, TEMPLATES } from "@/features/undangan/templates";
import type { PaletOf, TemplateId } from "@/features/undangan/templates";
import { useSeo } from "@/hooks/use-seo";
import { useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/buku-tamu/buku-tamu.css";
import "@/features/undangan/gallery.css";

const PALET_GROUND = {
  "buku-tamu": {
    garnet: "#6b1f2a",
    jade: "#0f4d3f",
    indigo: "#22305c",
    plum: "#4a2340",
  },
  karcis: {
    kereta: "#163a70",
    senja: "#a8401a",
    arang: "#24272c",
  },
  majalah: {
    fuchsia: "#ff3e8e",
    kobalt: "#1f3fd6",
    limau: "#c9ef2f",
  },
  wastra: {
    indigo: "#1b285a",
    soga: "#5a2e17",
    kunyit: "#d39220",
  },
  layar: {
    beludru: "#5e0f1a",
    seluloid: "#3a2818",
    malam: "#0d1430",
  },
  "cetak-biru": {
    prusia: "#0f3b78",
    kalkir: "#ecebe4",
    diazo: "#3b3aa8",
  },
  herbarium: {
    pakis: "#3f5a3a",
    mawar: "#9a5a63",
    melati: "#efe8d6",
  },
} as const satisfies { [T in TemplateId]: Record<PaletOf<T>, string> };

const groundOf = (template: TemplateId, palet: string) =>
  Object.entries(PALET_GROUND[template]).find(([id]) => id === palet)?.[1];

const TemplateEntry = ({
  index,
  template,
}: {
  index: number;
  template: TemplateId;
}) => {
  const { t } = useTranslation();
  const { palets, tier } = TEMPLATES[template];
  const name = t(`undangan.template.${template}.name`);
  const headingId = `gl-${template}`;

  return (
    <li aria-labelledby={headingId} className="bt-row gl-entry">
      <span className="bt-rownum">{index + 1}</span>
      <h2 className="bt-display-m" id={headingId}>
        {name}
        <span className="bt-margin-note" data-tier={tier}>
          {t(
            tier === "free"
              ? "undangan.gallery.free"
              : "undangan.gallery.premium"
          )}
        </span>
      </h2>
      <p className="gl-measure">
        {t(`undangan.template.${template}.description`)}
      </p>
      <p className="bt-quiet">{t("undangan.gallery.palets")}</p>
      <ul className="gl-palets">
        {palets.map((palet) => {
          const paletName = t(`undangan.palet.${palet}`);

          return (
            <li key={palet}>
              <Link
                aria-label={t("undangan.gallery.openPalet", {
                  palet: paletName,
                  template: name,
                })}
                className="gl-swatch"
                href={`/contoh/${template}?palet=${palet}`}
              >
                <span
                  aria-hidden="true"
                  className="gl-chip"
                  style={{ backgroundColor: groundOf(template, palet) }}
                />
                {paletName}
              </Link>
            </li>
          );
        })}
      </ul>
      <Link className="bt-stamp" href={`/contoh/${template}`}>
        {t("undangan.gallery.openSample", { template: name })}
      </Link>
    </li>
  );
};

export const TemplateGallery = () => {
  const { t } = useTranslation();

  useSeo({
    description: t("undangan.gallery.intro"),
    title: t("undangan.gallery.seoTitle"),
  });

  return (
    <div className="bt gl" data-cloth="garnet">
      <main className="bt-book">
        <section aria-labelledby="gl-title" className="bt-sheet">
          <h1 className="bt-names gl-title" id="gl-title">
            {t("undangan.gallery.title")}
          </h1>
          <div className="bt-gap" />
          <p className="gl-measure">{t("undangan.gallery.intro")}</p>
          <p className="bt-quiet">{t("undangan.gallery.sampleNote")}</p>
          <div className="bt-gap" />
          <ol className="bt-entries">
            {TEMPLATE_IDS.map((template, index) => (
              <TemplateEntry key={template} index={index} template={template} />
            ))}
          </ol>
          <div className="bt-gap" />
          <p className="bt-quiet">{t("undangan.gallery.premiumNote")}</p>
          <Link className="bt-pen-link" href="/">
            {t("undangan.gallery.back")}
          </Link>
        </section>
      </main>
    </div>
  );
};
