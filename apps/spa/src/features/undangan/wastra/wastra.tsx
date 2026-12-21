import type {
  AcaraSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { Fragment, useId } from "react";
import {
  Button,
  Dialog,
  DialogTrigger,
  Group,
  Input,
  Label,
  NumberField,
  Popover,
  RadioButton,
  RadioField,
  RadioGroup,
  TextArea,
  TextField,
} from "react-aria-components";
import {
  LuCheck,
  LuCopy,
  LuMapPin,
  LuMinus,
  LuMusic,
  LuPause,
  LuPlus,
} from "react-icons/lu";

import {
  coupleNames,
  firstAcara,
  formatAcaraTime,
  formatLongDate,
  formatShortDate,
  viewTimeZone,
} from "@/features/undangan/format";
import type { Line } from "@/features/undangan/rsvp-form";
import { undanganSections } from "@/features/undangan/sections";
import { viewPalet } from "@/features/undangan/templates";
import type { PaletOf } from "@/features/undangan/templates";
import type { TemplateProps, UndanganActions } from "@/features/undangan/types";
import { useCopyAccount } from "@/features/undangan/use-copy-account";
import { useGiftConfirmation } from "@/features/undangan/use-gift-confirmation";
import { useMusic } from "@/features/undangan/use-music";
import { useRsvpForm } from "@/features/undangan/use-rsvp-form";
import { useUcapanBook } from "@/features/undangan/use-ucapan-book";
import { Bloom, TruntumField, Tumpal } from "@/features/undangan/wastra/motif";
import { useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/wastra/wastra.css";

const TAGLINE = "Dari janji hingga kenangan";

const AcaraChoice = ({
  acara,
  isDisabled,
  isSaved,
  line,
  onChange,
  seatQuota,
}: {
  acara: AcaraSchema;
  isDisabled: boolean;
  isSaved: boolean;
  line: Line;
  onChange: (line: Line) => void;
  seatQuota: number;
}) => {
  const { t, locale } = useTranslation();
  const titleId = useId();

  return (
    <div className="ws-acara-choice">
      <div className="ws-acara-head">
        <Bloom isOpen={isSaved} />
        <div>
          <p className="ws-acara-name" id={titleId}>
            {acara.name}
          </p>
          <p className="ws-meta">
            {formatShortDate(acara.startsAt, acara.timeZone, locale)}
            {" · "}
            <span className="ws-nowrap">
              {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
            </span>
          </p>
        </div>
      </div>
      {isSaved ? (
        <p className="ws-visually-hidden">
          {t("undangan.template.wastra.saved")}
        </p>
      ) : null}
      <RadioGroup
        aria-labelledby={titleId}
        className="ws-choices"
        isDisabled={isDisabled}
        orientation="horizontal"
        value={line.choice}
        onChange={(value) => {
          onChange({ ...line, choice: value === "yes" ? "yes" : "no" });
        }}
      >
        <RadioField value="yes">
          <RadioButton className="ws-choice">
            {t("undangan.attend")}
          </RadioButton>
        </RadioField>
        <RadioField value="no">
          <RadioButton className="ws-choice">
            {t("undangan.notAttend")}
          </RadioButton>
        </RadioField>
      </RadioGroup>
      {line.choice === "yes" ? (
        <NumberField
          className="ws-count"
          isDisabled={isDisabled}
          maxValue={seatQuota}
          minValue={1}
          step={1}
          value={line.headcount}
          onChange={(value) => {
            onChange({ ...line, headcount: Number.isNaN(value) ? 1 : value });
          }}
        >
          <Label className="ws-label">{t("undangan.headcount")}</Label>
          <Group className="ws-stepper">
            <Button className="ws-stepper-button" slot="decrement">
              <LuMinus aria-hidden="true" />
            </Button>
            <Input className="ws-stepper-input" />
            <Button className="ws-stepper-button" slot="increment">
              <LuPlus aria-hidden="true" />
            </Button>
          </Group>
          <span className="ws-label">
            {t("undangan.headcountOf", { count: String(seatQuota) })}
          </span>
        </NumberField>
      ) : null}
    </div>
  );
};

const Answer = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();
  const form = useRsvpForm({ actions, view });
  const { guest } = view;
  const [first, second] = view.mempelai;
  const opening = firstAcara(view);

  return (
    <section aria-labelledby="ws-names" className="ws-section" id="jawaban">
      <header className="ws-head">
        <h1 className="ws-names" id="ws-names">
          <span>{first.nickname}</span>
          <span className="ws-and">&amp;</span>
          <span>{second.nickname}</span>
        </h1>
        {opening === undefined ? null : (
          <p className="ws-date">
            {formatLongDate(opening.startsAt, opening.timeZone, locale)}
          </p>
        )}
      </header>
      <Tumpal />
      <form
        className="ws-panel ws-form"
        noValidate
        onSubmit={(event) => {
          void form.handleSubmit(event);
        }}
      >
        {guest.kind === "personal" ? (
          <div>
            <p className="ws-label">{t("undangan.guestName")}</p>
            <p className="ws-guest">{guest.name}</p>
          </div>
        ) : (
          <TextField
            className="ws-field"
            isDisabled={!form.isOpen}
            value={form.guestName}
            onChange={form.handleGuestNameChange}
          >
            <Label className="ws-label">{t("undangan.guestName")}</Label>
            <Input
              ref={form.nameRef}
              autoComplete="name"
              className="ws-input"
              placeholder={t("undangan.writeYourName")}
            />
          </TextField>
        )}
        <p>{t("undangan.seatsForYou", { count: String(guest.seatQuota) })}</p>

        {view.acara.map((acara) => (
          <AcaraChoice
            key={acara.id}
            acara={acara}
            isDisabled={!form.isOpen || form.isSaving}
            isSaved={form.isSaved(acara.id)}
            line={form.lineOf(acara.id)}
            seatQuota={guest.seatQuota}
            onChange={(next) => {
              form.setLine(acara.id, next);
            }}
          />
        ))}

        {form.isOpen ? (
          <Button className="ws-dye" isDisabled={form.isSaving} type="submit">
            {t(form.isSaving ? "undangan.saving" : "undangan.saveAnswer")}
          </Button>
        ) : null}
        <p
          aria-live="polite"
          className="ws-status"
          data-tone={form.status.tone}
        >
          {form.status.text}
        </p>
      </form>
    </section>
  );
};

const Couple = ({ view }: { view: UndanganViewSchema }) => {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="ws-mempelai" className="ws-section" id="mempelai">
      <Tumpal />
      <div className="ws-panel">
        <h2 className="ws-heading" id="ws-mempelai">
          {t("undangan.pageMempelai")}
        </h2>
        {view.openingQuote === undefined ? null : (
          <figure className="ws-quote">
            <blockquote>
              <p>{view.openingQuote.text}</p>
            </blockquote>
            <figcaption className="ws-label">
              {view.openingQuote.source}
            </figcaption>
          </figure>
        )}
        {view.mempelai.map((mempelai, index) => (
          <Fragment key={mempelai.role}>
            {index === 1 ? (
              <p aria-hidden="true" className="ws-and ws-and-block">
                &amp;
              </p>
            ) : null}
            <div className="ws-person">
              {mempelai.photoUrl === undefined ? null : (
                <img
                  alt={t("undangan.photoOf", { name: mempelai.fullName })}
                  className="ws-photo"
                  decoding="async"
                  height={200}
                  loading="lazy"
                  src={mempelai.photoUrl}
                  width={160}
                />
              )}
              <h3 className="ws-person-name">{mempelai.nickname}</h3>
              <p className="ws-strong">{mempelai.fullName}</p>
              <p>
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
      </div>
    </section>
  );
};

const Events = ({ view }: { view: UndanganViewSchema }) => {
  const { t, locale } = useTranslation();

  return (
    <section aria-labelledby="ws-acara" className="ws-section" id="acara">
      <Tumpal />
      <div className="ws-panel">
        <h2 className="ws-heading" id="ws-acara">
          {t("undangan.pageAcara")}
        </h2>
        <ol className="ws-events">
          {view.acara.map((acara) => (
            <li key={acara.id} className="ws-event">
              <h3 className="ws-acara-name">
                {acara.name}
                {acara.updatedAt === undefined ? null : (
                  <span className="ws-updated">{t("undangan.updated")}</span>
                )}
              </h3>
              <p className="ws-strong">
                {formatLongDate(acara.startsAt, acara.timeZone, locale)}
              </p>
              <p>{formatAcaraTime(acara, locale, t("undangan.untilDone"))}</p>
              <p className="ws-strong">{acara.venueName}</p>
              <p>{acara.address}</p>
              {acara.mapsUrl === undefined ? null : (
                <a
                  className="ws-link"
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
      </div>
    </section>
  );
};

const Wishes = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();
  const book = useUcapanBook({ actions, view });
  const zone = viewTimeZone(view);

  return (
    <section aria-labelledby="ws-ucapan" className="ws-section" id="ucapan">
      <Tumpal />
      <div className="ws-panel">
        <h2 className="ws-heading" id="ws-ucapan">
          {t("undangan.pageUcapan")}
        </h2>
        <p aria-live="polite" className="ws-label">
          {t("undangan.ucapanCount", { count: String(book.total) })}
        </p>
        <form
          className="ws-form"
          noValidate
          onSubmit={(event) => {
            void book.handleSubmit(event);
          }}
        >
          {book.isEditingName ? (
            <TextField
              className="ws-field"
              value={book.name}
              onChange={book.handleNameChange}
            >
              <Label className="ws-label">{t("undangan.ucapanName")}</Label>
              <Input autoComplete="name" className="ws-input" />
            </TextField>
          ) : (
            <div className="ws-field">
              <p className="ws-label">{t("undangan.ucapanName")}</p>
              <p className="ws-strong">{book.name}</p>
              <Button className="ws-link" onPress={book.handleEditName}>
                {t("undangan.changeName")}
              </Button>
            </div>
          )}
          <TextField
            className="ws-field"
            value={book.message}
            onChange={book.handleMessageChange}
          >
            <Label className="ws-label">{t("undangan.ucapanMessage")}</Label>
            <TextArea
              className="ws-input ws-textarea"
              placeholder={t("undangan.ucapanPlaceholder")}
              rows={3}
            />
          </TextField>
          <Button className="ws-dye" isDisabled={book.isSending} type="submit">
            {t(
              book.isSending
                ? "undangan.ucapanSending"
                : "undangan.template.wastra.ucapanSubmit"
            )}
          </Button>
          {book.problem === null ? null : (
            <p className="ws-status" data-tone="alert" role="alert">
              {book.problem}
            </p>
          )}
        </form>

        {book.visible.length === 0 ? (
          <p>{t("undangan.ucapanEmpty")}</p>
        ) : (
          <ol className="ws-wishes">
            {book.visible.map((entry) => (
              <li
                key={entry.id}
                className="ws-wish"
                data-fresh={book.freshIds.has(entry.id) ? "" : undefined}
              >
                <p className="ws-wish-name">{entry.name}</p>
                <p>{entry.message}</p>
                <p className="ws-label">
                  {formatShortDate(entry.createdAt, zone, locale)}
                </p>
              </li>
            ))}
          </ol>
        )}
        {book.hasMore ? (
          <Button className="ws-link" onPress={book.handleShowMore}>
            {t("undangan.showMore")}
          </Button>
        ) : null}
      </div>
    </section>
  );
};

const GiftForm = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t } = useTranslation();
  const gift = useGiftConfirmation({ actions, view });
  const formId = useId();

  if (gift.phase === "sent") {
    return (
      <p aria-live="polite" className="ws-strong">
        {t("undangan.giftSent")}
      </p>
    );
  }

  return (
    <div className="ws-form">
      <Button
        aria-controls={formId}
        aria-expanded={gift.phase !== "closed"}
        className="ws-link"
        onPress={gift.handleToggle}
      >
        {t("undangan.giftConfirm")}
      </Button>
      {gift.phase === "closed" ? null : (
        <form
          className="ws-form"
          id={formId}
          noValidate
          onSubmit={(event) => {
            void gift.handleSubmit(event);
          }}
        >
          <TextField
            className="ws-field"
            value={gift.name}
            onChange={gift.handleNameChange}
          >
            <Label className="ws-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="ws-input" />
          </TextField>
          <TextField
            className="ws-field"
            value={gift.note}
            onChange={gift.handleNoteChange}
          >
            <Label className="ws-label">{t("undangan.giftNote")}</Label>
            <TextArea className="ws-input ws-textarea" rows={2} />
          </TextField>
          <Button
            className="ws-dye"
            isDisabled={gift.phase === "sending"}
            type="submit"
          >
            {t("undangan.giftSend")}
          </Button>
          {gift.problem === null ? null : (
            <p className="ws-status" data-tone="alert" role="alert">
              {gift.problem}
            </p>
          )}
        </form>
      )}
      <p className="ws-label">{t("undangan.giftHonest")}</p>
    </div>
  );
};

const Gifts = ({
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
    <section aria-labelledby="ws-amplop" className="ws-section" id="amplop">
      <Tumpal />
      <div className="ws-panel">
        <h2 className="ws-heading" id="ws-amplop">
          {t("undangan.pageAmplop")}
        </h2>
        <p>{t("undangan.amplopIntro")}</p>
        {view.amplop.accounts.map((entry) => {
          const isCopied = account.isCopied(entry.id);

          return (
            <div key={entry.id} className="ws-account">
              <p className="ws-label">{entry.provider}</p>
              <p className="ws-account-number">{entry.number}</p>
              <p>{t("undangan.accountHolder", { holder: entry.holder })}</p>
              <Button
                className="ws-link"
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
            className="ws-qris"
            decoding="async"
            height={192}
            loading="lazy"
            src={view.amplop.qrisUrl}
            width={192}
          />
        )}
        <GiftForm actions={actions} view={view} />
      </div>
    </section>
  );
};

const MusicButton = ({
  music,
}: {
  music: NonNullable<UndanganViewSchema["music"]>;
}) => {
  const { t } = useTranslation();
  const { isPlaying, handleToggle } = useMusic(music);

  return (
    <Button
      aria-label={t(isPlaying ? "undangan.pauseMusic" : "undangan.playMusic")}
      className="ws-corner-button"
      onPress={() => {
        void handleToggle();
      }}
    >
      {isPlaying ? (
        <LuPause aria-hidden="true" />
      ) : (
        <LuMusic aria-hidden="true" />
      )}
    </Button>
  );
};

const Corner = ({ view }: { view: UndanganViewSchema }) => {
  const { t } = useTranslation();

  return (
    <div className="ws-corner">
      {view.music === undefined ? null : <MusicButton music={view.music} />}
      <DialogTrigger>
        <Button className="ws-corner-button">{t("undangan.pages")}</Button>
        <Popover className="ws-popover" offset={6} placement="bottom end">
          <Dialog aria-label={t("undangan.pages")} className="ws-menu">
            {({ close }) => (
              <ul>
                {undanganSections(view).map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} onClick={close}>
                      {t(`undangan.${section.key}`)}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Dialog>
        </Popover>
      </DialogTrigger>
    </div>
  );
};

const Colophon = () => {
  const { t } = useTranslation();

  return (
    <footer className="ws-colophon">
      <p>
        {t("undangan.template.wastra.colophon")}{" "}
        <a href="/">{t("undangan.colophonLink")}</a>
      </p>
      <p className="ws-tagline">{TAGLINE}</p>
    </footer>
  );
};

const Notice = ({
  body,
  hasColophon,
  palet,
  title,
}: {
  body: string;
  hasColophon: boolean;
  palet: PaletOf<"wastra">;
  title: string;
}) => (
  <div className="ws" data-palet={palet} lang="id">
    <TruntumField />
    <main className="ws-main ws-main-notice">
      <div className="ws-panel">
        <h1 className="ws-heading">{title}</h1>
        <p>{body}</p>
      </div>
      {hasColophon ? <Colophon /> : null}
    </main>
  </div>
);

export const Wastra = ({ actions, notice, view }: TemplateProps) => {
  const { t } = useTranslation();
  const palet = viewPalet("wastra", view);
  const isFree = view.tier === "free";

  if (view.status === "closed") {
    return (
      <Notice
        body={t("undangan.closedBody", { couple: coupleNames(view) })}
        hasColophon={isFree}
        palet={palet}
        title={t("undangan.template.wastra.closedTitle")}
      />
    );
  }

  if (view.status === "off") {
    return (
      <Notice
        body={t("undangan.offBody")}
        hasColophon={isFree}
        palet={palet}
        title={t("undangan.offTitle")}
      />
    );
  }

  return (
    <div className="ws" data-palet={palet} lang="id">
      <TruntumField />
      {notice === undefined ? null : <p className="ws-notice">{notice}</p>}
      <Corner view={view} />
      <main className="ws-main">
        <Answer actions={actions} view={view} />
        <Couple view={view} />
        {view.acara.length > 0 ? <Events view={view} /> : null}
        <Wishes actions={actions} view={view} />
        <Gifts actions={actions} view={view} />
        {isFree ? <Colophon /> : null}
      </main>
    </div>
  );
};
