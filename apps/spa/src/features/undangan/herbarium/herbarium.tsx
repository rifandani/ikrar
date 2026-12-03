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
import {
  FernFrond,
  JasmineSprig,
  PressedLeaf,
  PressSpot,
  RagPaper,
  Specimen,
} from "@/features/undangan/herbarium/specimens";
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
import { useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/herbarium/herbarium.css";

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
    <div className="hb-choice-sheet">
      <div className="hb-choice-head">
        <PressSpot isPressed={isSaved} />
        <div>
          <p className="hb-acara-name" id={titleId}>
            {acara.name}
          </p>
          <p>
            {formatShortDate(acara.startsAt, acara.timeZone, locale)}
            {" · "}
            <span className="hb-nowrap">
              {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
            </span>
          </p>
        </div>
      </div>
      {isSaved ? (
        <p className="hb-visually-hidden">
          {t("undangan.template.herbarium.saved")}
        </p>
      ) : null}
      <RadioGroup
        aria-labelledby={titleId}
        className="hb-choices"
        isDisabled={isDisabled}
        orientation="horizontal"
        value={line.choice}
        onChange={(value) => {
          onChange({ ...line, choice: value === "yes" ? "yes" : "no" });
        }}
      >
        <RadioField value="yes">
          <RadioButton className="hb-choice">
            {t("undangan.attend")}
          </RadioButton>
        </RadioField>
        <RadioField value="no">
          <RadioButton className="hb-choice">
            {t("undangan.notAttend")}
          </RadioButton>
        </RadioField>
      </RadioGroup>
      {line.choice === "yes" ? (
        <NumberField
          className="hb-count"
          isDisabled={isDisabled}
          maxValue={seatQuota}
          minValue={1}
          step={1}
          value={line.headcount}
          onChange={(value) => {
            onChange({ ...line, headcount: Number.isNaN(value) ? 1 : value });
          }}
        >
          <Label className="hb-label">{t("undangan.headcount")}</Label>
          <Group className="hb-stepper">
            <Button className="hb-stepper-button" slot="decrement">
              <LuMinus aria-hidden="true" />
            </Button>
            <Input className="hb-stepper-input" />
            <Button className="hb-stepper-button" slot="increment">
              <LuPlus aria-hidden="true" />
            </Button>
          </Group>
          <span className="hb-label">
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
    <section aria-labelledby="hb-names" className="hb-section" id="jawaban">
      <header className="hb-sheet hb-title-sheet">
        <FernFrond className="hb-title-frond" />
        <h1 className="hb-names" id="hb-names">
          <span>{first.nickname}</span>
          <span className="hb-and">&amp;</span>
          <span>{second.nickname}</span>
        </h1>
        {opening === undefined ? null : (
          <p className="hb-date">
            {formatLongDate(opening.startsAt, opening.timeZone, locale)}
          </p>
        )}
      </header>
      <form
        className="hb-sheet hb-form"
        noValidate
        onSubmit={(event) => {
          void form.handleSubmit(event);
        }}
      >
        {guest.kind === "personal" ? (
          <div className="hb-guest-card">
            <p className="hb-label">{t("undangan.guestName")}</p>
            <p className="hb-guest">{guest.name}</p>
          </div>
        ) : (
          <TextField
            className="hb-field"
            isDisabled={!form.isOpen}
            value={form.guestName}
            onChange={form.handleGuestNameChange}
          >
            <Label className="hb-label">{t("undangan.guestName")}</Label>
            <Input
              ref={form.nameRef}
              autoComplete="name"
              className="hb-input"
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
          <Button
            className="hb-press-button"
            isDisabled={form.isSaving}
            type="submit"
          >
            {t(form.isSaving ? "undangan.saving" : "undangan.saveAnswer")}
          </Button>
        ) : null}
        <p
          aria-live="polite"
          className="hb-status"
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
    <section
      aria-labelledby="hb-mempelai"
      className="hb-section hb-sheet"
      id="mempelai"
    >
      <h2 className="hb-heading" id="hb-mempelai">
        {t("undangan.pageMempelai")}
      </h2>
      {view.openingQuote === undefined ? null : (
        <figure className="hb-quote">
          <blockquote>
            <p>{view.openingQuote.text}</p>
          </blockquote>
          <figcaption className="hb-label">
            {view.openingQuote.source}
          </figcaption>
        </figure>
      )}
      {view.mempelai.map((mempelai, index) => (
        <Fragment key={mempelai.role}>
          {index === 1 ? <JasmineSprig className="hb-divider-sprig" /> : null}
          <div className="hb-person">
            {mempelai.photoUrl === undefined ? null : (
              <span className="hb-taped">
                <img
                  alt={t("undangan.photoOf", { name: mempelai.fullName })}
                  className="hb-photo"
                  decoding="async"
                  height={200}
                  loading="lazy"
                  src={mempelai.photoUrl}
                  width={160}
                />
              </span>
            )}
            <h3 className="hb-person-name">{mempelai.nickname}</h3>
            <p className="hb-strong">{mempelai.fullName}</p>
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
    </section>
  );
};

const Events = ({ view }: { view: UndanganViewSchema }) => {
  const { t, locale } = useTranslation();
  const collectors = coupleNames(view);

  return (
    <section aria-labelledby="hb-acara" className="hb-section" id="acara">
      <h2 className="hb-heading hb-heading-loose" id="hb-acara">
        {t("undangan.pageAcara")}
      </h2>
      <ol className="hb-events">
        {view.acara.map((acara, index) => (
          <li key={acara.id} className="hb-sheet hb-specimen">
            <Specimen index={index} />
            <div className="hb-tag">
              <h3 className="hb-acara-name">
                {acara.name}
                {acara.updatedAt === undefined ? null : (
                  <span className="hb-updated">{t("undangan.updated")}</span>
                )}
              </h3>
              <dl className="hb-tag-rows">
                <div>
                  <dt>{t("undangan.template.herbarium.collectors")}</dt>
                  <dd>{collectors}</dd>
                </div>
                <div>
                  <dt>{t("undangan.template.herbarium.collected")}</dt>
                  <dd>
                    <span className="hb-strong">
                      {formatLongDate(acara.startsAt, acara.timeZone, locale)}
                    </span>
                    <br />
                    {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
                  </dd>
                </div>
                <div>
                  <dt>{t("undangan.template.herbarium.locality")}</dt>
                  <dd>
                    <span className="hb-strong">{acara.venueName}</span>
                    <br />
                    {acara.address}
                  </dd>
                </div>
              </dl>
              {acara.mapsUrl === undefined ? null : (
                <a
                  className="hb-link"
                  href={acara.mapsUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <LuMapPin aria-hidden="true" />
                  {t("undangan.openMap")}
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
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
    <section
      aria-labelledby="hb-ucapan"
      className="hb-section hb-sheet"
      id="ucapan"
    >
      <h2 className="hb-heading" id="hb-ucapan">
        {t("undangan.pageUcapan")}
      </h2>
      <p aria-live="polite" className="hb-label">
        {t("undangan.ucapanCount", { count: String(book.total) })}
      </p>
      <form
        className="hb-form"
        noValidate
        onSubmit={(event) => {
          void book.handleSubmit(event);
        }}
      >
        {book.isEditingName ? (
          <TextField
            className="hb-field"
            value={book.name}
            onChange={book.handleNameChange}
          >
            <Label className="hb-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="hb-input" />
          </TextField>
        ) : (
          <div className="hb-field">
            <p className="hb-label">{t("undangan.ucapanName")}</p>
            <p className="hb-strong">{book.name}</p>
            <Button className="hb-link" onPress={book.handleEditName}>
              {t("undangan.changeName")}
            </Button>
          </div>
        )}
        <TextField
          className="hb-field"
          value={book.message}
          onChange={book.handleMessageChange}
        >
          <Label className="hb-label">{t("undangan.ucapanMessage")}</Label>
          <TextArea
            className="hb-input hb-textarea"
            placeholder={t("undangan.ucapanPlaceholder")}
            rows={3}
          />
        </TextField>
        <Button
          className="hb-press-button"
          isDisabled={book.isSending}
          type="submit"
        >
          {t(
            book.isSending
              ? "undangan.ucapanSending"
              : "undangan.template.herbarium.ucapanSubmit"
          )}
        </Button>
        {book.problem === null ? null : (
          <p className="hb-status" data-tone="alert" role="alert">
            {book.problem}
          </p>
        )}
      </form>

      {book.visible.length === 0 ? (
        <p>{t("undangan.ucapanEmpty")}</p>
      ) : (
        <ol className="hb-wishes">
          {book.visible.map((entry, index) => (
            <li
              key={entry.id}
              className="hb-wish"
              data-fresh={book.freshIds.has(entry.id) ? "" : undefined}
            >
              <PressedLeaf index={index} />
              <div className="hb-note">
                <p className="hb-wish-name">{entry.name}</p>
                <p>{entry.message}</p>
                <p className="hb-label">
                  {formatShortDate(entry.createdAt, zone, locale)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {book.hasMore ? (
        <Button className="hb-link" onPress={book.handleShowMore}>
          {t("undangan.showMore")}
        </Button>
      ) : null}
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
      <p aria-live="polite" className="hb-strong">
        {t("undangan.giftSent")}
      </p>
    );
  }

  return (
    <div className="hb-form">
      <Button
        aria-controls={formId}
        aria-expanded={gift.phase !== "closed"}
        className="hb-link"
        onPress={gift.handleToggle}
      >
        {t("undangan.giftConfirm")}
      </Button>
      {gift.phase === "closed" ? null : (
        <form
          className="hb-form"
          id={formId}
          noValidate
          onSubmit={(event) => {
            void gift.handleSubmit(event);
          }}
        >
          <TextField
            className="hb-field"
            value={gift.name}
            onChange={gift.handleNameChange}
          >
            <Label className="hb-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="hb-input" />
          </TextField>
          <TextField
            className="hb-field"
            value={gift.note}
            onChange={gift.handleNoteChange}
          >
            <Label className="hb-label">{t("undangan.giftNote")}</Label>
            <TextArea className="hb-input hb-textarea" rows={2} />
          </TextField>
          <Button
            className="hb-press-button"
            isDisabled={gift.phase === "sending"}
            type="submit"
          >
            {t("undangan.giftSend")}
          </Button>
          {gift.problem === null ? null : (
            <p className="hb-status" data-tone="alert" role="alert">
              {gift.problem}
            </p>
          )}
        </form>
      )}
      <p className="hb-label">{t("undangan.giftHonest")}</p>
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
    <section aria-labelledby="hb-amplop" className="hb-section" id="amplop">
      <div className="hb-packet">
        <div className="hb-packet-front">
          <JasmineSprig className="hb-packet-sprig" />
          <div>
            <h2 className="hb-heading" id="hb-amplop">
              {t("undangan.pageAmplop")}
            </h2>
            <p className="hb-packet-line">
              {t("undangan.template.herbarium.packet", {
                couple: coupleNames(view),
              })}
            </p>
          </div>
        </div>
        <div className="hb-packet-body">
          <p>{t("undangan.amplopIntro")}</p>
          {view.amplop.accounts.map((entry) => {
            const isCopied = account.isCopied(entry.id);

            return (
              <div key={entry.id} className="hb-account">
                <p className="hb-label">{entry.provider}</p>
                <p className="hb-account-number">{entry.number}</p>
                <p>{t("undangan.accountHolder", { holder: entry.holder })}</p>
                <Button
                  className="hb-link"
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
              className="hb-qris"
              decoding="async"
              height={192}
              loading="lazy"
              src={view.amplop.qrisUrl}
              width={192}
            />
          )}
          <GiftForm actions={actions} view={view} />
        </div>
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
      className="hb-corner-button"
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
    <div className="hb-corner">
      {view.music === undefined ? null : <MusicButton music={view.music} />}
      <DialogTrigger>
        <Button className="hb-corner-button">{t("undangan.pages")}</Button>
        <Popover className="hb-popover" offset={6} placement="bottom end">
          <Dialog aria-label={t("undangan.pages")} className="hb-menu">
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
    <footer className="hb-colophon">
      <p>
        {t("undangan.template.herbarium.colophon")}{" "}
        <a href="/">{t("undangan.colophonLink")}</a>
      </p>
      <p className="hb-tagline">{TAGLINE}</p>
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
  palet: PaletOf<"herbarium">;
  title: string;
}) => (
  <div className="hb" data-palet={palet} lang="id">
    <RagPaper />
    <main className="hb-main hb-main-notice">
      <div className="hb-sheet hb-notice-sheet">
        <FernFrond className="hb-notice-frond" />
        <h1 className="hb-heading">{title}</h1>
        <p>{body}</p>
      </div>
      {hasColophon ? <Colophon /> : null}
    </main>
  </div>
);

export const Herbarium = ({ actions, notice, view }: TemplateProps) => {
  const { t } = useTranslation();
  const palet = viewPalet("herbarium", view);
  const isFree = view.tier === "free";

  if (view.status === "closed") {
    return (
      <Notice
        body={t("undangan.closedBody", { couple: coupleNames(view) })}
        hasColophon={isFree}
        palet={palet}
        title={t("undangan.template.herbarium.closedTitle")}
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
    <div className="hb" data-palet={palet} lang="id">
      <RagPaper />
      {notice === undefined ? null : <p className="hb-notice">{notice}</p>}
      <Corner view={view} />
      <main className="hb-main">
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
