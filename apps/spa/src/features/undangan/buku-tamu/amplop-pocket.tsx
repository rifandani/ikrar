import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import {
  Button,
  Input,
  Label,
  TextArea,
  TextField,
} from "react-aria-components";
import { LuCheck, LuCopy } from "react-icons/lu";

import { coupleNames } from "@/features/undangan/format";
import type { UndanganActions } from "@/features/undangan/types";
import { useCopyAccount } from "@/features/undangan/use-copy-account";
import { useGiftConfirmation } from "@/features/undangan/use-gift-confirmation";
import { useTranslation } from "@/providers/i18n/context";

const GiftConfirmation = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t } = useTranslation();

  const gift = useGiftConfirmation({ actions, view });

  if (gift.phase === "sent") {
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
        aria-expanded={gift.phase !== "closed"}
        className="bt-pen-link"
        onPress={gift.handleToggle}
      >
        {t("undangan.giftConfirm")}
      </Button>

      {gift.phase === "closed" ? null : (
        <form
          id="bt-gift-form"
          noValidate
          onSubmit={(event) => {
            void gift.handleSubmit(event);
          }}
        >
          <TextField value={gift.name} onChange={gift.handleNameChange}>
            <Label className="bt-quiet">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="bt-field-input" />
          </TextField>
          <TextField value={gift.note} onChange={gift.handleNoteChange}>
            <Label className="bt-quiet">{t("undangan.giftNote")}</Label>
            <TextArea className="bt-field-textarea" rows={2} />
          </TextField>
          <Button
            className="bt-stamp"
            isDisabled={gift.phase === "sending"}
            type="submit"
          >
            {t("undangan.giftSend")}
          </Button>
          {gift.problem === null ? null : (
            <p className="bt-status" data-tone="alert" role="alert">
              {gift.problem}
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
  const account = useCopyAccount();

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
        {view.amplop.accounts.map((entry) => {
          const isCopied = account.isCopied(entry.id);

          return (
            <div key={entry.id} className="bt-account">
              <p className="bt-strong">{entry.provider}</p>
              <p className="bt-account-number">{entry.number}</p>
              <p className="bt-quiet">
                {t("undangan.accountHolder", { holder: entry.holder })}
              </p>
              <Button
                className="bt-pen-link"
                onPress={() => {
                  account.copy(entry.id, entry.number);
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
