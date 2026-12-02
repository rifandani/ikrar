import type {
  UcapanSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { useState } from "react";
import type { SubmitEvent } from "react";
import { Button, Label, TextArea, TextField } from "react-aria-components";

import { formatShortDate, viewTimeZone } from "@/features/undangan/format";
import { settle } from "@/features/undangan/types";
import type { UndanganActions } from "@/features/undangan/types";
import { useTranslation } from "@/providers/i18n/context";

const PAGE_SIZE = 8;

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

  const [name, setName] = useState(
    view.guest.kind === "personal" ? view.guest.name : ""
  );

  const [isEditingName, setIsEditingName] = useState(
    view.guest.kind !== "personal"
  );

  const [message, setMessage] = useState("");
  const [written, setWritten] = useState<readonly UcapanSchema[]>([]);
  const [shown, setShown] = useState(PAGE_SIZE);
  const [isSending, setIsSending] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const fresh = written.filter(
    (entry) => !view.ucapan.items.some((item) => item.id === entry.id)
  );

  const freshIds = new Set(fresh.map((entry) => entry.id));
  const entries = [...fresh, ...view.ucapan.items];
  const total = view.ucapan.total + fresh.length;

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim() === "") {
      setProblem(t("undangan.nameRequired"));

      return;
    }

    if (message.trim() === "") {
      setProblem(t("undangan.ucapanMessageRequired"));

      return;
    }

    setIsSending(true);

    const result = await settle(
      actions.postUcapan({ name: name.trim(), message: message.trim() }),
      t("errorGeneric")
    );

    setIsSending(false);

    if (result.ok) {
      setWritten((current) => [result.value, ...current]);
      setMessage("");
      setProblem(null);
    } else {
      setProblem(result.error.message);
    }
  };

  return (
    <section aria-labelledby="bt-page-ucapan" className="bt-sheet" id="ucapan">
      <h2 className="bt-display-m" id="bt-page-ucapan">
        {t("undangan.pageUcapan")}
      </h2>
      <p aria-live="polite" className="bt-quiet">
        {t("undangan.ucapanCount", { count: String(total) })}
      </p>
      <div className="bt-gap" />

      <form
        noValidate
        onSubmit={(event) => {
          void submit(event);
        }}
      >
        {isEditingName ? (
          <TextField value={name} onChange={setName}>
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
            <p className="bt-hand">{name}</p>
            <Button
              className="bt-pen-link"
              onPress={() => {
                setIsEditingName(true);
              }}
            >
              {t("undangan.changeName")}
            </Button>
          </>
        )}
        <TextField value={message} onChange={setMessage}>
          <Label className="bt-quiet">{t("undangan.ucapanMessage")}</Label>
          <TextArea
            className="bt-field-textarea"
            placeholder={t("undangan.ucapanPlaceholder")}
            rows={3}
          />
        </TextField>
        <Button className="bt-stamp" isDisabled={isSending} type="submit">
          {t(isSending ? "undangan.ucapanSending" : "undangan.ucapanSubmit")}
        </Button>
        {problem === null ? null : (
          <p className="bt-status" data-tone="alert" role="alert">
            {problem}
          </p>
        )}
      </form>

      <div className="bt-gap" />

      {entries.length === 0 ? (
        <p className="bt-quiet">{t("undangan.ucapanEmpty")}</p>
      ) : (
        <ol className="bt-entries">
          {entries.slice(0, shown).map((entry) => (
            <li
              key={entry.id}
              className={freshIds.has(entry.id) ? "bt-ucapan-new" : undefined}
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

      {entries.length > shown ? (
        <Button
          className="bt-pen-link"
          onPress={() => {
            setShown((current) => current + PAGE_SIZE);
          }}
        >
          {t("undangan.showMore")}
        </Button>
      ) : null}

      <span className="bt-folio">{folio}</span>
    </section>
  );
};
