import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { Button, Label, TextArea, TextField } from "react-aria-components";

import { formatShortDate, viewTimeZone } from "@/features/undangan/format";
import type { UndanganActions } from "@/features/undangan/types";
import { useUcapanBook } from "@/features/undangan/use-ucapan-book";
import { useTranslation } from "@/providers/i18n/context";

export const UcapanPage = ({
  actions,
  folio,
  view,
}: {
  actions: UndanganActions;
  folio: number;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();
  const zone = viewTimeZone(view);

  const book = useUcapanBook({ actions, view });

  return (
    <section aria-labelledby="bt-page-ucapan" className="bt-sheet" id="ucapan">
      <h2 className="bt-display-m" id="bt-page-ucapan">
        {t("undangan.pageUcapan")}
      </h2>
      <p aria-live="polite" className="bt-quiet">
        {t("undangan.ucapanCount", { count: String(book.total) })}
      </p>
      <div className="bt-gap" />

      <form
        noValidate
        onSubmit={(event) => {
          void book.handleSubmit(event);
        }}
      >
        {book.isEditingName ? (
          <TextField value={book.name} onChange={book.handleNameChange}>
            <Label className="bt-quiet">{t("undangan.ucapanName")}</Label>
            <TextArea
              autoComplete="name"
              className="bt-field-textarea"
              rows={1}
            />
          </TextField>
        ) : (
          <>
            <p className="bt-quiet">{t("undangan.ucapanName")}</p>
            <p className="bt-hand">{book.name}</p>
            <Button className="bt-pen-link" onPress={book.handleEditName}>
              {t("undangan.changeName")}
            </Button>
          </>
        )}
        <TextField value={book.message} onChange={book.handleMessageChange}>
          <Label className="bt-quiet">{t("undangan.ucapanMessage")}</Label>
          <TextArea
            className="bt-field-textarea"
            placeholder={t("undangan.ucapanPlaceholder")}
            rows={3}
          />
        </TextField>
        <Button className="bt-stamp" isDisabled={book.isSending} type="submit">
          {t(
            book.isSending ? "undangan.ucapanSending" : "undangan.ucapanSubmit"
          )}
        </Button>
        {book.problem === null ? null : (
          <p className="bt-status" data-tone="alert" role="alert">
            {book.problem}
          </p>
        )}
      </form>

      <div className="bt-gap" />

      {book.visible.length === 0 ? (
        <p className="bt-quiet">{t("undangan.ucapanEmpty")}</p>
      ) : (
        <ol className="bt-entries">
          {book.visible.map((entry) => (
            <li
              key={entry.id}
              className={
                book.freshIds.has(entry.id) ? "bt-ucapan-new" : undefined
              }
            >
              <p className="bt-hand">{entry.name}</p>
              <p className="bt-hand">{entry.message}</p>
              <p className="bt-quiet">
                {formatShortDate(entry.createdAt, zone, locale)}
              </p>
            </li>
          ))}
        </ol>
      )}

      {book.hasMore ? (
        <Button className="bt-pen-link" onPress={book.handleShowMore}>
          {t("undangan.showMore")}
        </Button>
      ) : null}

      <span className="bt-folio">{folio}</span>
    </section>
  );
};
