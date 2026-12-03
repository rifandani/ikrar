import type {
  AcaraSchema,
  MempelaiSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { useId } from "react";
import type { ReactNode } from "react";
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
  LuMenu,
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
import { useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/karcis/karcis.css";

const TAGLINE = "Dari janji hingga kenangan";

const initialOf = (name: string) =>
  name.trim().charAt(0).toLocaleUpperCase("id");

const Guilloche = () => {
  const patternId = useId();

  return (
    <svg aria-hidden="true" className="kc-guilloche" focusable="false">
      <defs>
        <pattern
          height="28"
          id={patternId}
          patternUnits="userSpaceOnUse"
          width="112"
        >
          <path d="M0 14C14 0 42 0 56 14S98 28 112 14" />
          <path d="M0 14C14 28 42 28 56 14S98 0 112 14" />
          <path d="M0 7C14 -4 42 -4 56 7S98 18 112 7" />
        </pattern>
      </defs>
      <rect fill={`url(#${patternId})`} height="100%" width="100%" />
    </svg>
  );
};

const RouteLine = () => (
  <svg
    aria-hidden="true"
    className="kc-route-line"
    focusable="false"
    preserveAspectRatio="none"
    viewBox="0 0 100 12"
  >
    <line x1="6" x2="94" y1="6" y2="6" />
    <circle cx="6" cy="6" r="5" />
    <circle cx="94" cy="6" r="5" />
  </svg>
);

const Perforation = () => <div aria-hidden="true" className="kc-perf" />;

const Field = ({ children, label }: { children: ReactNode; label: string }) => (
  <div className="kc-field">
    <dt className="kc-label">{label}</dt>
    <dd className="kc-value">{children}</dd>
  </div>
);

const Stub = ({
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
    <div className="kc-stub" data-saved={isSaved ? "" : undefined}>
      <span aria-hidden="true" className="kc-hole" />
      <p className="kc-stub-title" id={titleId}>
        {acara.name}
      </p>
      <p className="kc-stub-meta">
        {formatShortDate(acara.startsAt, acara.timeZone, locale)}
        {" · "}
        <span className="kc-nowrap">
          {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
        </span>
      </p>
      <p className="kc-stub-meta">{acara.venueName}</p>
      {isSaved ? (
        <p className="kc-visually-hidden">
          {t("undangan.template.karcis.punched")}
        </p>
      ) : null}

      <RadioGroup
        aria-labelledby={titleId}
        className="kc-choices"
        isDisabled={isDisabled}
        orientation="horizontal"
        value={line.choice}
        onChange={(value) => {
          onChange({ ...line, choice: value === "yes" ? "yes" : "no" });
        }}
      >
        <RadioField value="yes">
          <RadioButton className="kc-choice">
            {t("undangan.attend")}
          </RadioButton>
        </RadioField>
        <RadioField value="no">
          <RadioButton className="kc-choice">
            {t("undangan.notAttend")}
          </RadioButton>
        </RadioField>
      </RadioGroup>

      {line.choice === "yes" ? (
        <NumberField
          className="kc-count"
          isDisabled={isDisabled}
          maxValue={seatQuota}
          minValue={1}
          step={1}
          value={line.headcount}
          onChange={(value) => {
            onChange({ ...line, headcount: Number.isNaN(value) ? 1 : value });
          }}
        >
          <Label className="kc-label">{t("undangan.headcount")}</Label>
          <Group className="kc-stepper">
            <Button className="kc-stepper-button" slot="decrement">
              <LuMinus aria-hidden="true" />
            </Button>
            <Input className="kc-stepper-input" />
            <Button className="kc-stepper-button" slot="increment">
              <LuPlus aria-hidden="true" />
            </Button>
          </Group>
          <span className="kc-quiet">
            {t("undangan.headcountOf", { count: String(seatQuota) })}
          </span>
        </NumberField>
      ) : null}
    </div>
  );
};

const Pass = ({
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
    <section aria-labelledby="kc-route" className="kc-ticket" id="jawaban">
      <Guilloche />
      <header className="kc-pass-head">
        <h1 className="kc-route" id="kc-route">
          <span>{first.nickname}</span>
          <span className="kc-visually-hidden"> &amp; </span>
          <RouteLine />
          <span>{second.nickname}</span>
        </h1>
        {opening === undefined ? null : (
          <p className="kc-date">
            {formatLongDate(opening.startsAt, opening.timeZone, locale)}
          </p>
        )}
      </header>

      <Perforation />

      <form
        className="kc-form"
        noValidate
        onSubmit={(event) => {
          void form.handleSubmit(event);
        }}
      >
        {guest.kind === "personal" ? (
          <dl className="kc-fields">
            <Field label={t("undangan.template.karcis.passenger")}>
              <span className="kc-passenger">{guest.name}</span>
            </Field>
            <Field label={t("undangan.template.karcis.seats")}>
              {guest.seatQuota}
            </Field>
            <Field label={t("undangan.template.karcis.guestNumber")}>
              {String(guest.rowNumber).padStart(3, "0")}
            </Field>
          </dl>
        ) : (
          <>
            <TextField
              className="kc-text-field"
              isDisabled={!form.isOpen}
              value={form.guestName}
              onChange={form.handleGuestNameChange}
            >
              <Label className="kc-label">
                {t("undangan.template.karcis.passenger")}
              </Label>
              <Input
                ref={form.nameRef}
                autoComplete="name"
                className="kc-input"
                placeholder={t("undangan.writeYourName")}
              />
            </TextField>
            <dl className="kc-fields">
              <Field label={t("undangan.template.karcis.seats")}>
                {guest.seatQuota}
              </Field>
            </dl>
          </>
        )}

        {view.acara.map((acara) => (
          <div key={acara.id}>
            <Perforation />
            <Stub
              acara={acara}
              isDisabled={!form.isOpen || form.isSaving}
              isSaved={form.isSaved(acara.id)}
              line={form.lineOf(acara.id)}
              seatQuota={guest.seatQuota}
              onChange={(next) => {
                form.setLine(acara.id, next);
              }}
            />
          </div>
        ))}

        <Perforation />

        <div className="kc-validate-row">
          {form.isOpen ? (
            <Button
              className="kc-validate"
              isDisabled={form.isSaving}
              type="submit"
            >
              {t(form.isSaving ? "undangan.saving" : "undangan.saveAnswer")}
            </Button>
          ) : null}
          <p
            aria-live="polite"
            className="kc-status"
            data-tone={form.status.tone}
          >
            {form.status.text}
          </p>
        </div>
      </form>
    </section>
  );
};

const PasFoto = ({ mempelai }: { mempelai: MempelaiSchema }) => {
  const { t } = useTranslation();

  if (mempelai.photoUrl === undefined) {
    return null;
  }

  return (
    <img
      alt={t("undangan.photoOf", { name: mempelai.fullName })}
      className="kc-photo"
      decoding="async"
      height={160}
      loading="lazy"
      src={mempelai.photoUrl}
      width={120}
    />
  );
};

const Manifest = ({ view }: { view: UndanganViewSchema }) => {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="kc-mempelai" className="kc-ticket" id="mempelai">
      <Guilloche />
      <h2 className="kc-heading" id="kc-mempelai">
        {t("undangan.pageMempelai")}
      </h2>

      {view.openingQuote === undefined ? null : (
        <figure className="kc-quote">
          <blockquote>
            <p>“{view.openingQuote.text}”</p>
          </blockquote>
          <figcaption className="kc-quiet">
            {view.openingQuote.source}
          </figcaption>
        </figure>
      )}

      {view.mempelai.map((mempelai) => (
        <div key={mempelai.role}>
          <Perforation />
          <div className="kc-person">
            <PasFoto mempelai={mempelai} />
            <div>
              <h3 className="kc-person-name">{mempelai.nickname}</h3>
              <p className="kc-strong">{mempelai.fullName}</p>
              <p className="kc-quiet">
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
          </div>
        </div>
      ))}
    </section>
  );
};

const Board = ({ view }: { view: UndanganViewSchema }) => {
  const { t, locale } = useTranslation();

  return (
    <section aria-labelledby="kc-acara" className="kc-board" id="acara">
      <h2 className="kc-heading" id="kc-acara">
        {t("undangan.pageAcara")}
      </h2>
      <ol className="kc-board-rows">
        {view.acara.map((acara) => (
          <li key={acara.id} className="kc-board-row">
            <p className="kc-board-time">
              {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
            </p>
            <h3 className="kc-board-name">
              {acara.name}
              {acara.updatedAt === undefined ? null : (
                <span className="kc-flag">{t("undangan.updated")}</span>
              )}
            </h3>
            <p>{formatLongDate(acara.startsAt, acara.timeZone, locale)}</p>
            <p className="kc-strong">{acara.venueName}</p>
            <p className="kc-board-quiet">{acara.address}</p>
            {acara.mapsUrl === undefined ? null : (
              <a
                className="kc-board-link"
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
    </section>
  );
};

const Receipts = ({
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
    <section aria-labelledby="kc-ucapan" className="kc-ticket" id="ucapan">
      <Guilloche />
      <h2 className="kc-heading" id="kc-ucapan">
        {t("undangan.pageUcapan")}
      </h2>
      <p aria-live="polite" className="kc-quiet">
        {t("undangan.ucapanCount", { count: String(book.total) })}
      </p>

      <form
        className="kc-form"
        noValidate
        onSubmit={(event) => {
          void book.handleSubmit(event);
        }}
      >
        {book.isEditingName ? (
          <TextField
            className="kc-text-field"
            value={book.name}
            onChange={book.handleNameChange}
          >
            <Label className="kc-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="kc-input" />
          </TextField>
        ) : (
          <div className="kc-text-field">
            <p className="kc-label">{t("undangan.ucapanName")}</p>
            <p className="kc-strong">{book.name}</p>
            <Button className="kc-link" onPress={book.handleEditName}>
              {t("undangan.changeName")}
            </Button>
          </div>
        )}
        <TextField
          className="kc-text-field"
          value={book.message}
          onChange={book.handleMessageChange}
        >
          <Label className="kc-label">{t("undangan.ucapanMessage")}</Label>
          <TextArea
            className="kc-input kc-textarea"
            placeholder={t("undangan.ucapanPlaceholder")}
            rows={3}
          />
        </TextField>
        <Button
          className="kc-validate"
          isDisabled={book.isSending}
          type="submit"
        >
          {t(
            book.isSending
              ? "undangan.ucapanSending"
              : "undangan.template.karcis.ucapanSubmit"
          )}
        </Button>
        {book.problem === null ? null : (
          <p className="kc-status" data-tone="alert" role="alert">
            {book.problem}
          </p>
        )}
      </form>

      {book.visible.length === 0 ? (
        <p className="kc-quiet">{t("undangan.ucapanEmpty")}</p>
      ) : (
        <ol className="kc-receipts">
          {book.visible.map((entry) => (
            <li
              key={entry.id}
              className="kc-receipt"
              data-fresh={book.freshIds.has(entry.id) ? "" : undefined}
            >
              <p className="kc-strong">{entry.name}</p>
              <p>{entry.message}</p>
              <p className="kc-quiet">
                {formatShortDate(entry.createdAt, zone, locale)}
              </p>
            </li>
          ))}
        </ol>
      )}

      {book.hasMore ? (
        <Button className="kc-link" onPress={book.handleShowMore}>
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
      <p aria-live="polite" className="kc-strong">
        {t("undangan.giftSent")}
      </p>
    );
  }

  return (
    <>
      <Button
        aria-controls={formId}
        aria-expanded={gift.phase !== "closed"}
        className="kc-link"
        onPress={gift.handleToggle}
      >
        {t("undangan.giftConfirm")}
      </Button>
      {gift.phase === "closed" ? null : (
        <form
          className="kc-form"
          id={formId}
          noValidate
          onSubmit={(event) => {
            void gift.handleSubmit(event);
          }}
        >
          <TextField
            className="kc-text-field"
            value={gift.name}
            onChange={gift.handleNameChange}
          >
            <Label className="kc-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="kc-input" />
          </TextField>
          <TextField
            className="kc-text-field"
            value={gift.note}
            onChange={gift.handleNoteChange}
          >
            <Label className="kc-label">{t("undangan.giftNote")}</Label>
            <TextArea className="kc-input kc-textarea" rows={2} />
          </TextField>
          <Button
            className="kc-validate"
            isDisabled={gift.phase === "sending"}
            type="submit"
          >
            {t("undangan.giftSend")}
          </Button>
          {gift.problem === null ? null : (
            <p className="kc-status" data-tone="alert" role="alert">
              {gift.problem}
            </p>
          )}
        </form>
      )}
      <p className="kc-quiet">{t("undangan.giftHonest")}</p>
    </>
  );
};

const Counter = ({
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
    <section aria-labelledby="kc-amplop" className="kc-ticket" id="amplop">
      <Guilloche />
      <h2 className="kc-heading" id="kc-amplop">
        {t("undangan.pageAmplop")}
      </h2>
      <p>{t("undangan.amplopIntro")}</p>

      {view.amplop.accounts.map((entry) => {
        const isCopied = account.isCopied(entry.id);

        return (
          <div key={entry.id}>
            <Perforation />
            <dl className="kc-fields">
              <Field label={entry.provider}>
                <span className="kc-account">{entry.number}</span>
              </Field>
            </dl>
            <p className="kc-quiet">
              {t("undangan.accountHolder", { holder: entry.holder })}
            </p>
            <Button
              className="kc-link"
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
          className="kc-qris"
          decoding="async"
          height={192}
          loading="lazy"
          src={view.amplop.qrisUrl}
          width={192}
        />
      )}

      <Perforation />
      <GiftForm actions={actions} view={view} />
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
      className="kc-bar-button"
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

const Bar = ({ view }: { view: UndanganViewSchema }) => {
  const { t } = useTranslation();
  const [first, second] = view.mempelai;

  return (
    <div className="kc-bar">
      <p aria-hidden="true" className="kc-bar-route">
        {initialOf(first.nickname)}
        <span className="kc-bar-rail" />
        {initialOf(second.nickname)}
      </p>
      <div className="kc-bar-actions">
        {view.music === undefined ? null : <MusicButton music={view.music} />}
        <DialogTrigger>
          <Button className="kc-bar-button kc-bar-menu">
            <LuMenu aria-hidden="true" />
            {t("undangan.pages")}
          </Button>
          <Popover className="kc-popover" offset={6} placement="bottom end">
            <Dialog aria-label={t("undangan.pages")} className="kc-menu">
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
    </div>
  );
};

const Colophon = () => {
  const { t } = useTranslation();

  return (
    <footer className="kc-colophon">
      <p>
        {t("undangan.template.karcis.colophon")}{" "}
        <a href="/">{t("undangan.colophonLink")}</a>
      </p>
      <p className="kc-tagline">{TAGLINE}</p>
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
  palet: PaletOf<"karcis">;
  title: string;
}) => (
  <div className="kc" data-palet={palet} lang="id">
    <main className="kc-main kc-main-notice">
      <section className="kc-ticket">
        <Guilloche />
        <h1 className="kc-heading">{title}</h1>
        <Perforation />
        <p>{body}</p>
      </section>
      {hasColophon ? <Colophon /> : null}
    </main>
  </div>
);

export const Karcis = ({ actions, notice, view }: TemplateProps) => {
  const { t } = useTranslation();
  const palet = viewPalet("karcis", view);
  const isFree = view.tier === "free";

  if (view.status === "closed") {
    return (
      <Notice
        body={t("undangan.closedBody", { couple: coupleNames(view) })}
        hasColophon={isFree}
        palet={palet}
        title={t("undangan.template.karcis.closedTitle")}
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
    <div className="kc" data-palet={palet} lang="id">
      {notice === undefined ? null : <p className="kc-notice">{notice}</p>}
      <Bar view={view} />
      <main className="kc-main">
        <Pass actions={actions} view={view} />
        <Manifest view={view} />
        {view.acara.length > 0 ? <Board view={view} /> : null}
        <Receipts actions={actions} view={view} />
        <Counter actions={actions} view={view} />
        {isFree ? <Colophon /> : null}
      </main>
    </div>
  );
};
