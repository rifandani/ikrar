import type {
  MempelaiSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { Fragment } from "react";

import { useTranslation } from "@/providers/i18n/context";

const Print = ({ mempelai }: { mempelai: MempelaiSchema }) => {
  const { t } = useTranslation();

  if (mempelai.photoUrl === undefined) {
    return null;
  }

  return (
    <figure className="bt-print">
      <img
        alt={t("undangan.photoOf", { name: mempelai.fullName })}
        decoding="async"
        height={192}
        loading="lazy"
        src={mempelai.photoUrl}
        width={152}
      />
      <span aria-hidden="true" className="bt-print-corner" data-at="tl" />
      <span aria-hidden="true" className="bt-print-corner" data-at="br" />
    </figure>
  );
};

export const MempelaiPage = ({
  folio,
  view,
}: {
  folio: number;
  view: UndanganViewSchema;
}) => {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="bt-page-mempelai"
      className="bt-sheet"
      id="mempelai"
    >
      <h2 className="bt-display-m" id="bt-page-mempelai">
        {t("undangan.pageMempelai")}
      </h2>
      <div className="bt-gap" />

      {view.openingQuote === undefined ? null : (
        <>
          <figure>
            <blockquote className="bt-quote">
              <p>“{view.openingQuote.text}”</p>
            </blockquote>
            <figcaption className="bt-quiet">
              {view.openingQuote.source}
            </figcaption>
          </figure>
          <div className="bt-gap" />
        </>
      )}

      {view.mempelai.map((mempelai, index) => (
        <Fragment key={mempelai.role}>
          {index === 1 ? (
            <p aria-hidden="true" className="bt-names bt-names-and">
              &amp;
            </p>
          ) : null}
          <div className="bt-mempelai">
            <Print mempelai={mempelai} />
            <h3 className="bt-names">{mempelai.nickname}</h3>
            <p className="bt-display-m">{mempelai.fullName}</p>
            <p className="bt-quiet">
              {mempelai.childOrder === undefined
                ? t("undangan.childOfPlain", {
                    father: mempelai.father,
                    mother: mempelai.mother,
                  })
                : t("undangan.childOf", {
                    order: mempelai.childOrder,
                    father: mempelai.father,
                    mother: mempelai.mother,
                  })}
            </p>
          </div>
        </Fragment>
      ))}

      <span className="bt-folio">{folio}</span>
    </section>
  );
};
