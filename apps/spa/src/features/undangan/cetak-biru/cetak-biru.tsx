import type {
  AcaraSchema,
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
  LuMinus,
  LuMusic,
  LuPause,
  LuPlus,
} from "react-icons/lu";

import {
  ApprovalStamp,
  DimensionLine,
  DraftingGrid,
  RevisionDelta,
  SitePlan,
} from "@/features/undangan/cetak-biru/drawing";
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
import type { SectionKey } from "@/features/undangan/sections";
import { viewPalet } from "@/features/undangan/templates";
import type { PaletOf } from "@/features/undangan/templates";
import type { TemplateProps, UndanganActions } from "@/features/undangan/types";
import { useCopyAccount } from "@/features/undangan/use-copy-account";
import { useGiftConfirmation } from "@/features/undangan/use-gift-confirmation";
import { useMusic } from "@/features/undangan/use-music";
import { useRsvpForm } from "@/features/undangan/use-rsvp-form";
import { useUcapanBook } from "@/features/undangan/use-ucapan-book";
import { useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/cetak-biru/cetak-biru.css";

const TAGLINE = "Dari janji hingga kenangan";

interface SheetNumber {
  readonly number: number;
  readonly total: number;
}

const twoDigits = (value: number) => String(value).padStart(2, "0");

const TitleBlock = ({
  sheet,
  view,
}: {
  sheet: SheetNumber;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();
  const opening = firstAcara(view);
  const couple = coupleNames(view);

  return (
    <dl className="cb-title-block">
      <div className="cb-title-cell cb-title-project">
        <dt>{t("undangan.template.cetak-biru.projectLabel")}</dt>
        <dd>{t("undangan.template.cetak-biru.project", { couple })}</dd>
      </div>
      <div className="cb-title-cell cb-title-drawn">
        <dt>{t("undangan.template.cetak-biru.drawnBy")}</dt>
        <dd>{couple}</dd>
      </div>
      {opening === undefined ? null : (
        <div className="cb-title-cell cb-title-date">
          <dt>{t("undangan.template.cetak-biru.date")}</dt>
          <dd>{formatShortDate(opening.startsAt, opening.timeZone, locale)}</dd>
        </div>
      )}
      <div className="cb-title-cell cb-title-sheet">
        <dt>{t("undangan.template.cetak-biru.sheet")}</dt>
        <dd>
          {twoDigits(sheet.number)}/{twoDigits(sheet.total)}
        </dd>
      </div>
    </dl>
  );
};

const Sheet = ({
  children,
  id,
  sheet,
  titleId,
  view,
}: {
  children: ReactNode;
  id: string;
  sheet: SheetNumber;
  titleId: string;
  view: UndanganViewSchema;
}) => (
  <section aria-labelledby={titleId} className="cb-sheet" id={id}>
    <div className="cb-sheet-body">{children}</div>
    <TitleBlock sheet={sheet} view={view} />
  </section>
);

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
    <div className="cb-acara-choice">
      <div className="cb-acara-head">
        <div>
          <p className="cb-acara-name" id={titleId}>
            {acara.name}
          </p>
          <p className="cb-mono">
            {formatShortDate(acara.startsAt, acara.timeZone, locale)}
            {" · "}
            <span className="cb-nowrap">
              {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
            </span>
          </p>
        </div>
        <div
          aria-hidden="true"
          className="cb-rev-box"
          data-saved={isSaved ? "" : undefined}
        >
          <span className="cb-rev-label">
            {t("undangan.template.cetak-biru.revisionBox")}
          </span>
          {isSaved ? (
            <ApprovalStamp label={t("undangan.template.cetak-biru.approved")} />
          ) : null}
        </div>
      </div>
      {isSaved ? (
        <p className="cb-visually-hidden">
          {t("undangan.template.cetak-biru.saved")}
        </p>
      ) : null}
      <RadioGroup
        aria-labelledby={titleId}
        className="cb-choices"
        isDisabled={isDisabled}
        orientation="horizontal"
        value={line.choice}
        onChange={(value) => {
          onChange({ ...line, choice: value === "yes" ? "yes" : "no" });
        }}
      >
        <RadioField value="yes">
          <RadioButton className="cb-choice">
            <span aria-hidden="true" className="cb-choice-box" />
            {t("undangan.attend")}
          </RadioButton>
        </RadioField>
        <RadioField value="no">
          <RadioButton className="cb-choice">
            <span aria-hidden="true" className="cb-choice-box" />
            {t("undangan.notAttend")}
          </RadioButton>
        </RadioField>
      </RadioGroup>
      {line.choice === "yes" ? (
        <NumberField
          className="cb-count"
          isDisabled={isDisabled}
          maxValue={seatQuota}
          minValue={1}
          step={1}
          value={line.headcount}
          onChange={(value) => {
            onChange({ ...line, headcount: Number.isNaN(value) ? 1 : value });
          }}
        >
          <Label className="cb-label">{t("undangan.headcount")}</Label>
          <Group className="cb-stepper">
            <Button className="cb-stepper-button" slot="decrement">
              <LuMinus aria-hidden="true" />
            </Button>
            <Input className="cb-stepper-input" />
            <Button className="cb-stepper-button" slot="increment">
              <LuPlus aria-hidden="true" />
            </Button>
          </Group>
          <span className="cb-label">
            {t("undangan.headcountOf", { count: String(seatQuota) })}
          </span>
        </NumberField>
      ) : null}
    </div>
  );
};

interface SheetProps {
  readonly actions: UndanganActions;
  readonly sheet: SheetNumber;
  readonly view: UndanganViewSchema;
}

const AnswerSheet = ({ actions, sheet, view }: SheetProps) => {
  const { t, locale } = useTranslation();
  const form = useRsvpForm({ actions, view });
  const { guest } = view;
  const [first, second] = view.mempelai;
  const opening = firstAcara(view);

  return (
    <Sheet id="jawaban" sheet={sheet} titleId="cb-names" view={view}>
      <header className="cb-head">
        <h1 className="cb-names" id="cb-names">
          <span>{first.nickname}</span>
          <span className="cb-and">&amp;</span>
          <span>{second.nickname}</span>
        </h1>
        {opening === undefined ? null : (
          <DimensionLine>
            {formatLongDate(opening.startsAt, opening.timeZone, locale)}
          </DimensionLine>
        )}
      </header>
      <form
        className="cb-form"
        noValidate
        onSubmit={(event) => {
          void form.handleSubmit(event);
        }}
      >
        {guest.kind === "personal" ? (
          <div className="cb-guest-block">
            <p className="cb-label">{t("undangan.guestName")}</p>
            <p className="cb-guest">{guest.name}</p>
          </div>
        ) : (
          <TextField
            className="cb-field"
            isDisabled={!form.isOpen}
            value={form.guestName}
            onChange={form.handleGuestNameChange}
          >
            <Label className="cb-label">{t("undangan.guestName")}</Label>
            <Input
              ref={form.nameRef}
              autoComplete="name"
              className="cb-input"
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
            className="cb-submit"
            isDisabled={form.isSaving}
            type="submit"
          >
            {t(form.isSaving ? "undangan.saving" : "undangan.saveAnswer")}
          </Button>
        ) : null}
        <p
          aria-live="polite"
          className="cb-status"
          data-tone={form.status.tone}
        >
          {form.status.text}
        </p>
      </form>
    </Sheet>
  );
};

const CoupleSheet = ({ sheet, view }: SheetProps) => {
  const { t } = useTranslation();

  return (
    <Sheet id="mempelai" sheet={sheet} titleId="cb-mempelai" view={view}>
      <h2 className="cb-heading" id="cb-mempelai">
        {t("undangan.pageMempelai")}
      </h2>
      {view.openingQuote === undefined ? null : (
        <figure className="cb-quote">
          <blockquote>
            <p>{view.openingQuote.text}</p>
          </blockquote>
          <figcaption className="cb-label">
            {view.openingQuote.source}
          </figcaption>
        </figure>
      )}
      <div className="cb-elevation">
        {view.mempelai.map((mempelai) => (
          <div key={mempelai.role} className="cb-person">
            {mempelai.photoUrl === undefined ? null : (
              <img
                alt={t("undangan.photoOf", { name: mempelai.fullName })}
                className="cb-photo"
                decoding="async"
                height={200}
                loading="lazy"
                src={mempelai.photoUrl}
                width={160}
              />
            )}
            <h3 className="cb-person-name">{mempelai.nickname}</h3>
            <p className="cb-strong">{mempelai.fullName}</p>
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
        ))}
        <div aria-hidden="true" className="cb-elevation-join">
          <span>&amp;</span>
        </div>
      </div>
    </Sheet>
  );
};

const EventsSheet = ({ sheet, view }: SheetProps) => {
  const { t, locale } = useTranslation();

  return (
    <Sheet id="acara" sheet={sheet} titleId="cb-acara" view={view}>
      <h2 className="cb-heading" id="cb-acara">
        {t("undangan.pageAcara")}
      </h2>
      <ol className="cb-events">
        {view.acara.map((acara, index) => (
          <li key={acara.id} className="cb-event">
            <h3 className="cb-acara-name">
              {acara.name}
              {acara.updatedAt === undefined ? null : (
                <span className="cb-updated">{t("undangan.updated")}</span>
              )}
            </h3>
            <figure className="cb-plan-figure">
              <SitePlan
                index={index}
                north={t("undangan.template.cetak-biru.north")}
              />
              <figcaption className="cb-label">
                {t("undangan.template.cetak-biru.planNote")}
              </figcaption>
            </figure>
            <div className="cb-event-facts">
              <p className="cb-strong">
                {formatLongDate(acara.startsAt, acara.timeZone, locale)}
              </p>
              <p className="cb-mono">
                {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
              </p>
              <p className="cb-strong">{acara.venueName}</p>
              <p>{acara.address}</p>
              {acara.mapsUrl === undefined ? null : (
                <a
                  className="cb-link"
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
    </Sheet>
  );
};

const WishesSheet = ({ actions, sheet, view }: SheetProps) => {
  const { t, locale } = useTranslation();
  const book = useUcapanBook({ actions, view });
  const zone = viewTimeZone(view);

  return (
    <Sheet id="ucapan" sheet={sheet} titleId="cb-ucapan" view={view}>
      <h2 className="cb-heading" id="cb-ucapan">
        {t("undangan.pageUcapan")}
      </h2>
      <p aria-live="polite" className="cb-label">
        {t("undangan.ucapanCount", { count: String(book.total) })}
      </p>
      <form
        className="cb-form cb-note-form"
        noValidate
        onSubmit={(event) => {
          void book.handleSubmit(event);
        }}
      >
        {book.isEditingName ? (
          <TextField
            className="cb-field"
            value={book.name}
            onChange={book.handleNameChange}
          >
            <Label className="cb-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="cb-input" />
          </TextField>
        ) : (
          <div className="cb-field">
            <p className="cb-label">{t("undangan.ucapanName")}</p>
            <p className="cb-strong">{book.name}</p>
            <Button className="cb-link" onPress={book.handleEditName}>
              {t("undangan.changeName")}
            </Button>
          </div>
        )}
        <TextField
          className="cb-field"
          value={book.message}
          onChange={book.handleMessageChange}
        >
          <Label className="cb-label">{t("undangan.ucapanMessage")}</Label>
          <TextArea
            className="cb-input cb-textarea"
            placeholder={t("undangan.ucapanPlaceholder")}
            rows={3}
          />
        </TextField>
        <Button className="cb-submit" isDisabled={book.isSending} type="submit">
          {t(
            book.isSending
              ? "undangan.ucapanSending"
              : "undangan.template.cetak-biru.ucapanSubmit"
          )}
        </Button>
        {book.problem === null ? null : (
          <p className="cb-status" data-tone="alert" role="alert">
            {book.problem}
          </p>
        )}
      </form>

      {book.visible.length === 0 ? (
        <p>{t("undangan.ucapanEmpty")}</p>
      ) : (
        <ol className="cb-notes">
          {book.visible.map((entry, index) => (
            <li
              key={entry.id}
              className="cb-note"
              data-fresh={book.freshIds.has(entry.id) ? "" : undefined}
            >
              <RevisionDelta number={book.total - index} />
              <div className="cb-note-body">
                <p className="cb-note-name">{entry.name}</p>
                <p>{entry.message}</p>
                <p className="cb-mono cb-quiet">
                  {formatShortDate(entry.createdAt, zone, locale)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {book.hasMore ? (
        <Button className="cb-link" onPress={book.handleShowMore}>
          {t("undangan.showMore")}
        </Button>
      ) : null}
    </Sheet>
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
      <p aria-live="polite" className="cb-strong">
        {t("undangan.giftSent")}
      </p>
    );
  }

  return (
    <div className="cb-form">
      <Button
        aria-controls={formId}
        aria-expanded={gift.phase !== "closed"}
        className="cb-link"
        onPress={gift.handleToggle}
      >
        {t("undangan.giftConfirm")}
      </Button>
      {gift.phase === "closed" ? null : (
        <form
          className="cb-form"
          id={formId}
          noValidate
          onSubmit={(event) => {
            void gift.handleSubmit(event);
          }}
        >
          <TextField
            className="cb-field"
            value={gift.name}
            onChange={gift.handleNameChange}
          >
            <Label className="cb-label">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="cb-input" />
          </TextField>
          <TextField
            className="cb-field"
            value={gift.note}
            onChange={gift.handleNoteChange}
          >
            <Label className="cb-label">{t("undangan.giftNote")}</Label>
            <TextArea className="cb-input cb-textarea" rows={2} />
          </TextField>
          <Button
            className="cb-submit"
            isDisabled={gift.phase === "sending"}
            type="submit"
          >
            {t("undangan.giftSend")}
          </Button>
          {gift.problem === null ? null : (
            <p className="cb-status" data-tone="alert" role="alert">
              {gift.problem}
            </p>
          )}
        </form>
      )}
      <p className="cb-label">{t("undangan.giftHonest")}</p>
    </div>
  );
};

const GiftsSheet = ({ actions, sheet, view }: SheetProps) => {
  const { t } = useTranslation();
  const account = useCopyAccount();

  if (view.amplop === undefined) {
    return null;
  }

  return (
    <Sheet id="amplop" sheet={sheet} titleId="cb-amplop" view={view}>
      <h2 className="cb-heading" id="cb-amplop">
        {t("undangan.pageAmplop")}
      </h2>
      <p>{t("undangan.amplopIntro")}</p>
      <ol className="cb-specs">
        {view.amplop.accounts.map((entry, index) => {
          const isCopied = account.isCopied(entry.id);

          return (
            <li key={entry.id} className="cb-spec">
              <p className="cb-spec-ref" aria-hidden="true">
                {`S-${twoDigits(index + 1)}`}
              </p>
              <div className="cb-spec-body">
                <p className="cb-label">{entry.provider}</p>
                <p className="cb-account-number">{entry.number}</p>
                <p>{t("undangan.accountHolder", { holder: entry.holder })}</p>
                <Button
                  className="cb-link"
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
            </li>
          );
        })}
      </ol>
      {view.amplop.qrisUrl === undefined ? null : (
        <img
          alt={t("undangan.qrisAlt", { couple: coupleNames(view) })}
          className="cb-qris"
          decoding="async"
          height={192}
          loading="lazy"
          src={view.amplop.qrisUrl}
          width={192}
        />
      )}
      <GiftForm actions={actions} view={view} />
    </Sheet>
  );
};

const SHEETS = {
  pageAnswer: AnswerSheet,
  pageMempelai: CoupleSheet,
  pageAcara: EventsSheet,
  pageUcapan: WishesSheet,
  pageAmplop: GiftsSheet,
} as const satisfies Record<SectionKey, (props: SheetProps) => ReactNode>;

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
      className="cb-corner-button"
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
    <div className="cb-corner">
      {view.music === undefined ? null : <MusicButton music={view.music} />}
      <DialogTrigger>
        <Button className="cb-corner-button">{t("undangan.pages")}</Button>
        <Popover className="cb-popover" offset={6} placement="bottom end">
          <Dialog aria-label={t("undangan.pages")} className="cb-menu">
            {({ close }) => (
              <ol>
                {undanganSections(view).map((section, index) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} onClick={close}>
                      <span aria-hidden="true" className="cb-menu-number">
                        {twoDigits(index + 1)}
                      </span>
                      {t(`undangan.${section.key}`)}
                    </a>
                  </li>
                ))}
              </ol>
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
    <footer className="cb-colophon">
      <p>
        {t("undangan.template.cetak-biru.colophon")}{" "}
        <a href="/">{t("undangan.colophonLink")}</a>
      </p>
      <p className="cb-tagline">{TAGLINE}</p>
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
  palet: PaletOf<"cetak-biru">;
  title: string;
}) => (
  <div className="cb" data-palet={palet} lang="id">
    <DraftingGrid />
    <main className="cb-main cb-main-notice">
      <section aria-labelledby="cb-notice-title" className="cb-sheet">
        <div className="cb-sheet-body">
          <h1 className="cb-heading" id="cb-notice-title">
            {title}
          </h1>
          <p>{body}</p>
        </div>
      </section>
      {hasColophon ? <Colophon /> : null}
    </main>
  </div>
);

export const CetakBiru = ({ actions, notice, view }: TemplateProps) => {
  const { t } = useTranslation();
  const palet = viewPalet("cetak-biru", view);
  const isFree = view.tier === "free";

  if (view.status === "closed") {
    return (
      <Notice
        body={t("undangan.closedBody", { couple: coupleNames(view) })}
        hasColophon={isFree}
        palet={palet}
        title={t("undangan.template.cetak-biru.closedTitle")}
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

  const sections = undanganSections(view);

  return (
    <div className="cb" data-palet={palet} lang="id">
      <DraftingGrid />
      {notice === undefined ? null : <p className="cb-notice">{notice}</p>}
      <Corner view={view} />
      <main className="cb-main">
        {sections.map((section, index) => {
          const SheetOf = SHEETS[section.key];

          return (
            <SheetOf
              key={section.id}
              actions={actions}
              sheet={{ number: index + 1, total: sections.length }}
              view={view}
            />
          );
        })}
        {isFree ? <Colophon /> : null}
      </main>
    </div>
  );
};
