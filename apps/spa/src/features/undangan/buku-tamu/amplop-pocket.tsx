import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { useState } from "react";
import type { SubmitEvent } from "react";
import {
  Button,
  Input,
  Label,
  TextArea,
  TextField,
} from "react-aria-components";
import { LuCheck, LuCopy } from "react-icons/lu";

import { coupleNames } from "@/features/undangan/format";
import { settle } from "@/features/undangan/types";
import type { UndanganActions } from "@/features/undangan/types";
import { useClipboard } from "@/hooks/use-clipboard";
import { useTranslation } from "@/providers/i18n/context";

const GiftConfirmation = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t } = useTranslation();

  const [phase, setPhase] = useState<"closed" | "open" | "sending" | "sent">(
    "closed"
  );

  const [name, setName] = useState(
    view.guest.kind === "personal" ? view.guest.name : ""
  );

  const [note, setNote] = useState("");
  const [problem, setProblem] = useState<string | null>(null);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim() === "") {
      setProblem(t("undangan.nameRequired"));

      return;
    }

    setPhase("sending");

    const result = await settle(
      actions.confirmGift(
        note.trim() === ""
          ? { name: name.trim() }
          : { name: name.trim(), note: note.trim() }
      ),
      t("errorGeneric")
    );

    setPhase(result.ok ? "sent" : "open");
    setProblem(result.ok ? null : result.error.message);
  };

  if (phase === "sent") {
    return (
      <p aria-live="polite" className="bt-hand">
        {t("undangan.giftSent")}
      </p>
    );
  }

  return (
    <>
      <Button
        aria-controls="bt-gift-form"
        aria-expanded={phase !== "closed"}
        className="bt-pen-link"
        onPress={() => {
          setPhase((current) => (current === "closed" ? "open" : "closed"));
        }}
      >
        {t("undangan.giftConfirm")}
      </Button>

      {phase === "closed" ? null : (
        <form
          id="bt-gift-form"
          noValidate
          onSubmit={(event) => {
            void submit(event);
          }}
        >
          <TextField value={name} onChange={setName}>
            <Label className="bt-quiet">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="bt-field-input" />
          </TextField>
          <TextField value={note} onChange={setNote}>
            <Label className="bt-quiet">{t("undangan.giftNote")}</Label>
            <TextArea className="bt-field-textarea" rows={2} />
          </TextField>
          <Button
            className="bt-stamp"
            isDisabled={phase === "sending"}
            type="submit"
          >
            {t("undangan.giftSend")}
          </Button>
          {problem === null ? null : (
            <p className="bt-status" data-tone="alert" role="alert">
              {problem}
            </p>
          )}
        </form>
      )}

      <p className="bt-quiet">{t("undangan.giftHonest")}</p>
    </>
  );
};

export const AmplopPocket = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t } = useTranslation();
  const { copied, copy } = useClipboard();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (view.amplop === undefined) {
    return null;
  }

  return (
    <section aria-labelledby="bt-page-amplop" className="bt-pocket" id="amplop">
      <h2 className="bt-pocket-title" id="bt-page-amplop">
        {t("undangan.pageAmplop")}
      </h2>
      <p className="bt-pocket-intro">{t("undangan.amplopIntro")}</p>

      <div aria-hidden="true" className="bt-pocket-mouth" />
      <div className="bt-sheet">
        {view.amplop.accounts.map((account) => {
          const isCopied = copied && copiedId === account.id;

          return (
            <div key={account.id} className="bt-account">
              <p className="bt-strong">{account.provider}</p>
              <p className="bt-account-number">{account.number}</p>
              <p className="bt-quiet">
                {t("undangan.accountHolder", { holder: account.holder })}
              </p>
              <Button
                className="bt-pen-link"
                onPress={() => {
                  setCopiedId(account.id);
                  void copy(account.number.replaceAll(" ", ""));
                }}
              >
                {isCopied ? (
                  <LuCheck aria-hidden="true" />
                ) : (
                  <LuCopy aria-hidden="true" />
                )}
                <span aria-live="polite">
                  {t(isCopied ? "undangan.copied" : "undangan.copyNumber")}
                </span>
              </Button>
            </div>
          );
        })}

        {view.amplop.qrisUrl === undefined ? null : (
          <img
            alt={t("undangan.qrisAlt", { couple: coupleNames(view) })}
            className="bt-qris"
            decoding="async"
            height={192}
            loading="lazy"
            src={view.amplop.qrisUrl}
            width={192}
          />
        )}

        <div className="bt-gap" />
        <GiftConfirmation actions={actions} view={view} />
      </div>
      <div aria-hidden="true" className="bt-pocket-flap" />
    </section>
  );
};
