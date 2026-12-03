import type {
  AcaraSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { Fragment, useId } from "react";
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

import "@/features/undangan/layar/layar.css";

const TAGLINE = "Dari janji hingga kenangan";

const Theatre = () => (
  <>
    <div aria-hidden="true" className="ly-curtain" />
    <div aria-hidden="true" className="ly-beam" />
    <div aria-hidden="true" className="ly-grain" />
  </>
);

const Marquee = ({ children }: { children: ReactNode }) => (
  <div className="ly-marquee">
    <span aria-hidden="true" className="ly-bulbs" />
    <span aria-hidden="true" className="ly-bulbs ly-bulbs-chase" />
    <div className="ly-marquee-board">{children}</div>
  </div>
);

const Frame = ({
  children,
  id,
  labelledBy,
}: {
  children: ReactNode;
  id: string;
  labelledBy: string;
}) => (
  <section aria-labelledby={labelledBy} className="ly-frame" id={id}>
    {children}
  </section>
);

const ValidStamp = ({ isValid }: { isValid: boolean }) => {
  const { t } = useTranslation();

  return (
    <span
      aria-hidden="true"
      className="ly-stamp"
      data-valid={isValid ? "" : undefined}
    >
      {t("undangan.template.layar.valid")}
    </span>
  );
};

const AcaraStub = ({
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
    <div className="ly-stub" data-saved={isSaved ? "" : undefined}>
      <div className="ly-stub-head">
        <div>
          <p className="ly-stub-name" id={titleId}>
            {acara.name}
          </p>
          <p className="ly-stub-meta">
            {formatShortDate(acara.startsAt, acara.timeZone, locale)}
            {" · "}
            <span className="ly-nowrap">
              {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
            </span>
          </p>
        </div>
        <ValidStamp isValid={isSaved} />
      </div>
      {isSaved ? (
        <p className="ly-visually-hidden">
          {t("undangan.template.layar.saved")}
        </p>
      ) : null}
      <RadioGroup
        aria-labelledby={titleId}
        className="ly-choices"
        isDisabled={isDisabled}
        orientation="horizontal"
        value={line.choice}
        onChange={(value) => {
          onChange({ ...line, choice: value === "yes" ? "yes" : "no" });
        }}
      >
        <RadioField value="yes">
          <RadioButton className="ly-choice">
            {t("undangan.attend")}
          </RadioButton>
        </RadioField>
        <RadioField value="no">
          <RadioButton className="ly-choice">
            {t("undangan.notAttend")}
          </RadioButton>
        </RadioField>
      </RadioGroup>
      {line.choice === "yes" ? (
        <NumberField
          className="ly-count"
          isDisabled={isDisabled}
          maxValue={seatQuota}
          minValue={1}
          step={1}
          value={line.headcount}
          onChange={(value) => {
            onChange({ ...line, headcount: Number.isNaN(value) ? 1 : value });
          }}
        >
          <Label className="ly-label">{t("undangan.headcount")}</Label>
          <Group className="ly-stepper">
            <Button className="ly-stepper-button" slot="decrement">
              <LuMinus aria-hidden="true" />
            </Button>
            <Input className="ly-stepper-input" />
            <Button className="ly-stepper-button" slot="increment">
              <LuPlus aria-hidden="true" />
            </Button>
          </Group>
          <span className="ly-label">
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
    <section aria-labelledby="ly-names" className="ly-opening" id="jawaban">
      <Marquee>
        <h1 className="ly-names" id="ly-names">
          <span>{first.nickname}</span>
          <span className="ly-and">&amp;</span>
          <span>{second.nickname}</span>
        </h1>
      </Marquee>
      {opening === undefined ? null : (
        <p className="ly-date">
          {formatLongDate(opening.startsAt, opening.timeZone, locale)}
        </p>
      )}
      <form
        className="ly-ticket"
        noValidate
        onSubmit={(event) => {
          void form.handleSubmit(event);
        }}
      >
        <p aria-hidden="true" className="ly-admit">
          {t("undangan.template.layar.admit")}
        </p>
        {guest.kind === "personal" ? (
          <div>
            <p className="ly-label">{t("undangan.guestName")}</p>
            <p className="ly-guest">{guest.name}</p>
          </div>
        ) : (
          <TextField
            className="ly-field"
            isDisabled={!form.isOpen}
            value={form.guestName}
            onChange={form.handleGuestNameChange}
          >
            <Label className="ly-label">{t("undangan.guestName")}</Label>
            <Input
              ref={form.nameRef}
              autoComplete="name"
              className="ly-input"
              placeholder={t("undangan.writeYourName")}
            />
          </TextField>
        )}
        <p className="ly-seats">
          {t("undangan.seatsForYou", { count: String(guest.seatQuota) })}
        </p>

        {view.acara.map((acara) => (
          <AcaraStub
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
          <Button className="ly-press" isDisabled={form.isSaving} type="submit">
            {t(form.isSaving ? "undangan.saving" : "undangan.saveAnswer")}
          </Button>
        ) : null}
        <p
          aria-live="polite"
          className="ly-status"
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
    <Frame id="mempelai" labelledBy="ly-mempelai">
      <div className="ly-credits">
        <h2 className="ly-heading" id="ly-mempelai">
          {t("undangan.pageMempelai")}
        </h2>
        {view.openingQuote === undefined ? null : (
          <figure className="ly-quote">
            <blockquote>
              <p>{view.openingQuote.text}</p>
            </blockquote>
            <figcaption className="ly-quiet">
              {view.openingQuote.source}
            </figcaption>
          </figure>
        )}
        {view.mempelai.map((mempelai, index) => (
          <Fragment key={mempelai.role}>
            {index === 1 ? (
              <p aria-hidden="true" className="ly-and ly-and-block">
                &amp;
              </p>
            ) : null}
            <div className="ly-person">
              {mempelai.photoUrl === undefined ? null : (
                <img
                  alt={t("undangan.photoOf", { name: mempelai.fullName })}
                  className="ly-photo"
                  decoding="async"
                  height={200}
                  loading="lazy"
                  src={mempelai.photoUrl}
                  width={160}
                />
              )}
              <h3 className="ly-person-name">{mempelai.nickname}</h3>
              <p className="ly-strong">{mempelai.fullName}</p>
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
    </Frame>
  );
};

const Showtimes = ({ view }: { view: UndanganViewSchema }) => {
  const { t, locale } = useTranslation();

  return (
    <Frame id="acara" labelledBy="ly-acara">
      <h2 className="ly-heading" id="ly-acara">
        {t("undangan.pageAcara")}
      </h2>
      <ol className="ly-showtimes">
        {view.acara.map((acara) => (
          <li key={acara.id} className="ly-showtime">
            <p className="ly-showtime-time">
              {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
            </p>
            <div className="ly-showtime-body">
              <h3 className="ly-showtime-name">
                {acara.name}
                {acara.updatedAt === undefined ? null : (
                  <span className="ly-updated">{t("undangan.updated")}</span>
                )}
              </h3>
              <p className="ly-strong">
                {formatLongDate(acara.startsAt, acara.timeZone, locale)}
              </p>
              <p className="ly-strong">{acara.venueName}</p>
              <p>{acara.address}</p>
              {acara.mapsUrl === undefined ? null : (
                <a
                  className="ly-link"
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
    </Frame>
  );
};

const EndCredits = ({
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
    <Frame id="ucapan" labelledBy="ly-ucapan">
      <h2 className="ly-heading" id="ly-ucapan">
        {t("undangan.pageUcapan")}
      </h2>
      <p aria-live="polite" className="ly-quiet">
        {t("undangan.ucapanCount", { count: String(book.total) })}
      </p>
      <form
        className="ly-form"
        noValidate
        onSubmit={(event) => {
          void book.handleSubmit(event);
        }}
      >
        {book.isEditingName ? (
          <TextField
            className="ly-field"
            value={book.name}
            onChange={book.handleNameChange}
          >
            <Label className="ly-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="ly-input" />
          </TextField>
        ) : (
          <div className="ly-field">
            <p className="ly-label">{t("undangan.ucapanName")}</p>
            <p className="ly-strong">{book.name}</p>
            <Button className="ly-link" onPress={book.handleEditName}>
              {t("undangan.changeName")}
            </Button>
          </div>
        )}
        <TextField
          className="ly-field"
          value={book.message}
          onChange={book.handleMessageChange}
        >
          <Label className="ly-label">{t("undangan.ucapanMessage")}</Label>
          <TextArea
            className="ly-input ly-textarea"
            placeholder={t("undangan.ucapanPlaceholder")}
            rows={3}
          />
        </TextField>
        <Button className="ly-press" isDisabled={book.isSending} type="submit">
          {t(
            book.isSending
              ? "undangan.ucapanSending"
              : "undangan.template.layar.ucapanSubmit"
          )}
        </Button>
        {book.problem === null ? null : (
          <p className="ly-status" data-tone="alert" role="alert">
            {book.problem}
          </p>
        )}
      </form>

      {book.visible.length === 0 ? (
        <p>{t("undangan.ucapanEmpty")}</p>
      ) : (
        <ol className="ly-roll">
          {book.visible.map((entry) => (
            <li
              key={entry.id}
              className="ly-roll-entry"
              data-fresh={book.freshIds.has(entry.id) ? "" : undefined}
            >
              <p className="ly-roll-name">{entry.name}</p>
              <p>{entry.message}</p>
              <p className="ly-quiet">
                {formatShortDate(entry.createdAt, zone, locale)}
              </p>
            </li>
          ))}
        </ol>
      )}
      {book.hasMore ? (
        <Button className="ly-link ly-center" onPress={book.handleShowMore}>
          {t("undangan.showMore")}
        </Button>
      ) : null}
    </Frame>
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
      <p aria-live="polite" className="ly-strong">
        {t("undangan.giftSent")}
      </p>
    );
  }

  return (
    <div className="ly-form">
      <Button
        aria-controls={formId}
        aria-expanded={gift.phase !== "closed"}
        className="ly-link"
        onPress={gift.handleToggle}
      >
        {t("undangan.giftConfirm")}
      </Button>
      {gift.phase === "closed" ? null : (
        <form
          className="ly-form"
          id={formId}
          noValidate
          onSubmit={(event) => {
            void gift.handleSubmit(event);
          }}
        >
          <TextField
            className="ly-field"
            value={gift.name}
            onChange={gift.handleNameChange}
          >
            <Label className="ly-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="ly-input" />
          </TextField>
          <TextField
            className="ly-field"
            value={gift.note}
            onChange={gift.handleNoteChange}
          >
            <Label className="ly-label">{t("undangan.giftNote")}</Label>
            <TextArea className="ly-input ly-textarea" rows={2} />
          </TextField>
          <Button
            className="ly-press"
            isDisabled={gift.phase === "sending"}
            type="submit"
          >
            {t("undangan.giftSend")}
          </Button>
          {gift.problem === null ? null : (
            <p className="ly-status" data-tone="alert" role="alert">
              {gift.problem}
            </p>
          )}
        </form>
      )}
      <p className="ly-quiet">{t("undangan.giftHonest")}</p>
    </div>
  );
};

const BoxOffice = ({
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
    <Frame id="amplop" labelledBy="ly-amplop">
      <div className="ly-window">
        <h2 className="ly-heading" id="ly-amplop">
          {t("undangan.pageAmplop")}
        </h2>
        <p>{t("undangan.amplopIntro")}</p>
        {view.amplop.accounts.map((entry) => {
          const isCopied = account.isCopied(entry.id);

          return (
            <div key={entry.id} className="ly-account">
              <p className="ly-quiet">{entry.provider}</p>
              <p className="ly-account-number">{entry.number}</p>
              <p>{t("undangan.accountHolder", { holder: entry.holder })}</p>
              <Button
                className="ly-link"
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
            className="ly-qris"
            decoding="async"
            height={192}
            loading="lazy"
            src={view.amplop.qrisUrl}
            width={192}
          />
        )}
        <GiftForm actions={actions} view={view} />
      </div>
    </Frame>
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
      className="ly-corner-button"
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
    <div className="ly-corner">
      {view.music === undefined ? null : <MusicButton music={view.music} />}
      <DialogTrigger>
        <Button className="ly-corner-button">{t("undangan.pages")}</Button>
        <Popover className="ly-popover" offset={6} placement="bottom end">
          <Dialog aria-label={t("undangan.pages")} className="ly-menu">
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

const TheEnd = ({ hasColophon }: { hasColophon: boolean }) => {
  const { t } = useTranslation();

  return (
    <footer className="ly-end">
      <p aria-hidden="true" className="ly-end-title">
        {t("undangan.template.layar.theEnd")}
      </p>
      <p className="ly-tagline">{TAGLINE}</p>
      {hasColophon ? (
        <p className="ly-colophon">
          {t("undangan.template.layar.colophon")}{" "}
          <a href="/">{t("undangan.colophonLink")}</a>
        </p>
      ) : null}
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
  palet: PaletOf<"layar">;
  title: string;
}) => (
  <div className="ly" data-palet={palet} lang="id">
    <Theatre />
    <main className="ly-main ly-main-notice">
      <Marquee>
        <h1 className="ly-notice-title">{title}</h1>
      </Marquee>
      <p className="ly-notice-body">{body}</p>
      <TheEnd hasColophon={hasColophon} />
    </main>
  </div>
);

export const Layar = ({ actions, notice, view }: TemplateProps) => {
  const { t } = useTranslation();
  const palet = viewPalet("layar", view);
  const isFree = view.tier === "free";

  if (view.status === "closed") {
    return (
      <Notice
        body={t("undangan.closedBody", { couple: coupleNames(view) })}
        hasColophon={isFree}
        palet={palet}
        title={t("undangan.template.layar.closedTitle")}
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
    <div className="ly" data-palet={palet} lang="id">
      <Theatre />
      {notice === undefined ? null : <p className="ly-notice">{notice}</p>}
      <Corner view={view} />
      <main className="ly-main">
        <Answer actions={actions} view={view} />
        <div className="ly-reel">
          <Couple view={view} />
          {view.acara.length > 0 ? <Showtimes view={view} /> : null}
          <EndCredits actions={actions} view={view} />
          <BoxOffice actions={actions} view={view} />
        </div>
        <TheEnd hasColophon={isFree} />
      </main>
    </div>
  );
};
