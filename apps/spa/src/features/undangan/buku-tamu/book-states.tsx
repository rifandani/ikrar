import type { ClothSchema } from "@workspace/core/undangan/schemas";
import type { ReactNode } from "react";

import { useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/buku-tamu/buku-tamu.css";

const TAGLINE = "Dari janji hingga kenangan";

export const Colophon = () => {
  const { t } = useTranslation();

  return (
    <footer className="bt-colophon">
      <p>
        {t("undangan.colophon")} <a href="/">{t("undangan.colophonLink")}</a>
      </p>
      <p className="bt-tagline">{TAGLINE}</p>
    </footer>
  );
};

export const BookCover = ({
  action,
  body,
  cloth,
  hasColophon = false,
  title,
}: {
  action?: ReactNode;
  body: string;
  cloth: ClothSchema;
  hasColophon?: boolean;
  title: string;
}) => (
  <div className="bt" lang="id" data-cloth={cloth}>
    <main className="bt-cover">
      <div>
        <div className="bt-label">
          <h1 className="bt-display-m">{title}</h1>
          <div className="bt-gap" />
          <p>{body}</p>
          {action}
        </div>
        {hasColophon ? <Colophon /> : null}
      </div>
    </main>
  </div>
);

export const BookLoading = ({ label }: { label: string }) => (
  <div aria-busy="true" className="bt" data-cloth="garnet" lang="id">
    <div className="bt-book">
      <div className="bt-sheet bt-loading">
        <output className="bt-visually-hidden">{label}</output>
      </div>
    </div>
  </div>
);
