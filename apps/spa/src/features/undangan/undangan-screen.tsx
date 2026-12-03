import { useSeoMeta } from "@unhead/react";
import type { UndanganLink } from "@workspace/core/undangan/api";
import { lazy, Suspense } from "react";

import { coupleNames } from "@/features/undangan/format";
import { TemplateView } from "@/features/undangan/template-view";
import { UndanganLoading } from "@/features/undangan/undangan-loading";
import { isNotFound, useUndangan } from "@/features/undangan/use-undangan";
import { LocaleScope, useTranslation } from "@/providers/i18n/context";

export const UNDANGAN_LOCALE = "id-id";

const BookCover = lazy(async () => {
  const module = await import("@/features/undangan/buku-tamu/book-states");

  return { default: module.BookCover };
});

export const useUndanganHead = (title: string) => {
  useSeoMeta({
    title,
    robots: "noindex, nofollow, noarchive",
  });
};

const UndanganBook = ({ link }: { link: UndanganLink }) => {
  const { t } = useTranslation();
  const { actions, view } = useUndangan(link);

  useUndanganHead(
    view.data === undefined ? "Ikrar" : `${coupleNames(view.data)} · Ikrar`
  );

  if (view.data !== undefined) {
    return <TemplateView actions={actions} view={view.data} />;
  }

  if (view.isError) {
    return (
      <Suspense fallback={<UndanganLoading />}>
        {isNotFound(view.error) ? (
          <BookCover
            body={t("undangan.notFoundBody")}
            cloth="garnet"
            title={t("undangan.notFoundTitle")}
          />
        ) : (
          <BookCover
            action={
              <button
                className="bt-stamp"
                type="button"
                onClick={() => {
                  void view.refetch();
                }}
              >
                {t("undangan.retry")}
              </button>
            }
            body={t("undangan.loadErrorBody")}
            cloth="garnet"
            title={t("undangan.loadErrorTitle")}
          />
        )}
      </Suspense>
    );
  }

  return <UndanganLoading />;
};

export const UndanganScreen = ({ link }: { link: UndanganLink }) => (
  <LocaleScope locale={UNDANGAN_LOCALE}>
    <UndanganBook link={link} />
  </LocaleScope>
);
