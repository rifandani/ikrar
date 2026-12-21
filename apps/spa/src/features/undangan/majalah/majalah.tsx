import type {
  AcaraSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { useId } from "react";
import type { CSSProperties } from "react";
import {
  Button,
  Group,
  Input,
  Label,
  NumberField,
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
  LuScissors,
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

import "@/features/undangan/majalah/majalah.css";

const TAGLINE = "Dari janji hingga kenangan";

const BAR_COUNT = 34;

const HASH_MODULUS = 2_147_483_647;

const barcodeBars = (seed: string) => {
  let hash = 1;
  let x = 0;
  const bars: { x: number; width: number }[] = [];

  for (let index = 0; index < BAR_COUNT; index += 1) {
    const code = seed.codePointAt(index % Math.max(seed.length, 1)) ?? 7;
    hash = (hash * 48_271 + code + index) % HASH_MODULUS;
    const width = (hash % 3) + 1;
    bars.push({ x, width });
    x += width + (Math.floor(hash / 7) % 3) + 1;
  }

  return bars;
};

const Barcode = ({ label, seed }: { label: string; seed: string }) => {
  const bars = barcodeBars(seed);
  const last = bars.at(-1);
  const total = last === undefined ? 1 : last.x + last.width;

  return (
    <div aria-hidden="true" className="mj-barcode">
      <svg
        focusable="false"
        preserveAspectRatio="none"
        viewBox={`0 0 ${String(total)} 40`}
      >
        {bars.map((bar) => (
          <rect key={bar.x} height="40" width={bar.width} x={bar.x} />
        ))}
      </svg>
      <span>{label}</span>
    </div>
  );
};

const mastheadStyle = (
  first: string,
  second: string
): CSSProperties & Record<`--${string}`, number> => ({
  "--mj-len": Math.max(first.length, second.length + 2, 4),
});

const CouponRow = ({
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
    <div className="mj-coupon-row" data-saved={isSaved ? "" : undefined}>
      <p className="mj-coupon-acara" id={titleId}>
        <span className="mj-marker">{acara.name}</span>
      </p>
      <p className="mj-coupon-meta">
        {formatShortDate(acara.startsAt, acara.timeZone, locale)}
        {" · "}
        <span className="mj-nowrap">
          {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
        </span>
      </p>
      {isSaved ? (
        <p className="mj-visually-hidden">
          {t("undangan.template.majalah.saved")}
        </p>
      ) : null}
      <RadioGroup
        aria-labelledby={titleId}
        className="mj-boxes"
        isDisabled={isDisabled}
        orientation="horizontal"
        value={line.choice}
        onChange={(value) => {
          onChange({ ...line, choice: value === "yes" ? "yes" : "no" });
        }}
      >
        <RadioField value="yes">
          <RadioButton className="mj-box">
            <span aria-hidden="true" className="mj-box-mark" />
            {t("undangan.attend")}
          </RadioButton>
        </RadioField>
        <RadioField value="no">
          <RadioButton className="mj-box">
            <span aria-hidden="true" className="mj-box-mark" />
            {t("undangan.notAttend")}
          </RadioButton>
        </RadioField>
      </RadioGroup>
      {line.choice === "yes" ? (
        <NumberField
          className="mj-count"
          isDisabled={isDisabled}
          maxValue={seatQuota}
          minValue={1}
          step={1}
          value={line.headcount}
          onChange={(value) => {
            onChange({ ...line, headcount: Number.isNaN(value) ? 1 : value });
          }}
        >
          <Label className="mj-small">{t("undangan.headcount")}</Label>
          <Group className="mj-stepper">
            <Button className="mj-stepper-button" slot="decrement">
              <LuMinus aria-hidden="true" />
            </Button>
            <Input className="mj-stepper-input" />
            <Button className="mj-stepper-button" slot="increment">
              <LuPlus aria-hidden="true" />
            </Button>
          </Group>
          <span className="mj-small">
            {t("undangan.headcountOf", { count: String(seatQuota) })}
          </span>
        </NumberField>
      ) : null}
    </div>
  );
};

const Coupon = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t } = useTranslation();
  const form = useRsvpForm({ actions, view });
  const { guest } = view;

  return (
    <form
      aria-labelledby="mj-coupon-title"
      className="mj-coupon"
      noValidate
      onSubmit={(event) => {
        void form.handleSubmit(event);
      }}
    >
      <LuScissors aria-hidden="true" className="mj-scissors" />
      <h2 className="mj-coupon-title" id="mj-coupon-title">
        {t("undangan.template.majalah.coupon")}
      </h2>
      {guest.kind === "personal" ? (
        <p className="mj-coupon-name">
          <span className="mj-small">{t("undangan.guestName")}</span>
          <span className="mj-strong">{guest.name}</span>
        </p>
      ) : (
        <TextField
          className="mj-field"
          isDisabled={!form.isOpen}
          value={form.guestName}
          onChange={form.handleGuestNameChange}
        >
          <Label className="mj-small">{t("undangan.guestName")}</Label>
          <Input
            ref={form.nameRef}
            autoComplete="name"
            className="mj-input"
            placeholder={t("undangan.writeYourName")}
          />
        </TextField>
      )}

      {view.acara.map((acara) => (
        <CouponRow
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
        <Button className="mj-send" isDisabled={form.isSaving} type="submit">
          {t(form.isSaving ? "undangan.saving" : "undangan.saveAnswer")}
        </Button>
      ) : null}
      <p aria-live="polite" className="mj-status" data-tone={form.status.tone}>
        {form.status.text}
      </p>
    </form>
  );
};

const Cover = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();
  const [first, second] = view.mempelai;
  const opening = firstAcara(view);
  const { guest } = view;

  return (
    <section aria-labelledby="mj-masthead" className="mj-cover" id="jawaban">
      <div className="mj-masthead-box">
        <h1
          className="mj-masthead"
          id="mj-masthead"
          style={mastheadStyle(first.nickname, second.nickname)}
        >
          <span>{first.nickname}</span>
          <span>
            <span className="mj-amp">&amp;</span> {second.nickname}
          </span>
        </h1>
      </div>
      <p className="mj-dateline">
        <span>{t("undangan.template.majalah.issue")}</span>
        {opening === undefined ? null : (
          <span>
            {formatLongDate(opening.startsAt, opening.timeZone, locale)}
          </span>
        )}
      </p>
      <p className="mj-coverline">
        {guest.kind === "personal"
          ? t("undangan.template.majalah.coverlineFor", { name: guest.name })
          : t("undangan.template.majalah.coverlineGeneral")}
      </p>
      <p className="mj-coverline-small">
        {t("undangan.template.majalah.coverlineSeats", {
          count: String(guest.seatQuota),
        })}
      </p>
      <Coupon actions={actions} view={view} />
      <Barcode
        label={
          opening === undefined
            ? view.slug
            : formatShortDate(opening.startsAt, opening.timeZone, locale)
        }
        seed={view.slug}
      />
    </section>
  );
};

const Contents = ({ view }: { view: UndanganViewSchema }) => {
  const { t } = useTranslation();
  const sections = undanganSections(view).slice(1);

  return (
    <nav aria-labelledby="mj-contents-title" className="mj-contents" id="isi">
      <h2 className="mj-contents-title" id="mj-contents-title">
        {t("undangan.template.majalah.contents")}
      </h2>
      <ol>
        {sections.map((section, index) => (
          <li key={section.id}>
            <a href={`#${section.id}`}>
              <span className="mj-contents-number">{index + 2}</span>
              {t(`undangan.${section.key}`)}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

const Profile = ({ view }: { view: UndanganViewSchema }) => {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="mj-mempelai" className="mj-page" id="mempelai">
      <h2 className="mj-headline" id="mj-mempelai">
        <span>{t("undangan.pageMempelai")}</span>
      </h2>
      {view.openingQuote === undefined ? null : (
        <figure className="mj-pull">
          <blockquote>
            <p>{view.openingQuote.text}</p>
          </blockquote>
          <figcaption className="mj-small">
            {view.openingQuote.source}
          </figcaption>
        </figure>
      )}
      <div className="mj-profiles">
        {view.mempelai.map((mempelai) => (
          <article key={mempelai.role} className="mj-profile">
            {mempelai.photoUrl === undefined ? null : (
              <img
                alt={t("undangan.photoOf", { name: mempelai.fullName })}
                className="mj-photo"
                decoding="async"
                height={240}
                loading="lazy"
                src={mempelai.photoUrl}
                width={192}
              />
            )}
            <h3 className="mj-profile-name">{mempelai.nickname}</h3>
            <p className="mj-strong">{mempelai.fullName}</p>
            <p className="mj-body">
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
          </article>
        ))}
      </div>
    </section>
  );
};

const Agenda = ({ view }: { view: UndanganViewSchema }) => {
  const { t, locale } = useTranslation();

  return (
    <section aria-labelledby="mj-acara" className="mj-page" id="acara">
      <h2 className="mj-headline" id="mj-acara">
        <span>{t("undangan.pageAcara")}</span>
      </h2>
      <ol className="mj-agenda">
        {view.acara.map((acara, index) => (
          <li key={acara.id} className="mj-agenda-item">
            <span aria-hidden="true" className="mj-agenda-number">
              {index + 1}
            </span>
            <div>
              <h3 className="mj-agenda-name">
                {acara.name}
                {acara.updatedAt === undefined ? null : (
                  <span className="mj-sticker">{t("undangan.updated")}</span>
                )}
              </h3>
              <p className="mj-strong">
                {formatLongDate(acara.startsAt, acara.timeZone, locale)}
              </p>
              <p>{formatAcaraTime(acara, locale, t("undangan.untilDone"))}</p>
              <p className="mj-strong">{acara.venueName}</p>
              <p className="mj-body">{acara.address}</p>
              {acara.mapsUrl === undefined ? null : (
                <a
                  className="mj-link"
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

const Letters = ({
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
    <section aria-labelledby="mj-ucapan" className="mj-page" id="ucapan">
      <h2 className="mj-headline" id="mj-ucapan">
        <span>{t("undangan.pageUcapan")}</span>
      </h2>
      <p aria-live="polite" className="mj-small">
        {t("undangan.ucapanCount", { count: String(book.total) })}
      </p>

      <form
        className="mj-letter-form"
        noValidate
        onSubmit={(event) => {
          void book.handleSubmit(event);
        }}
      >
        <p className="mj-letter-to">
          {t("undangan.template.majalah.lettersTo")}
        </p>
        {book.isEditingName ? (
          <TextField
            className="mj-field"
            value={book.name}
            onChange={book.handleNameChange}
          >
            <Label className="mj-small">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="mj-input" />
          </TextField>
        ) : (
          <div className="mj-field">
            <p className="mj-small">{t("undangan.ucapanName")}</p>
            <p className="mj-strong">{book.name}</p>
            <Button className="mj-link" onPress={book.handleEditName}>
              {t("undangan.changeName")}
            </Button>
          </div>
        )}
        <TextField
          className="mj-field"
          value={book.message}
          onChange={book.handleMessageChange}
        >
          <Label className="mj-small">{t("undangan.ucapanMessage")}</Label>
          <TextArea
            className="mj-input mj-textarea"
            placeholder={t("undangan.ucapanPlaceholder")}
            rows={4}
          />
        </TextField>
        <Button className="mj-send" isDisabled={book.isSending} type="submit">
          {t(
            book.isSending
              ? "undangan.ucapanSending"
              : "undangan.template.majalah.ucapanSubmit"
          )}
        </Button>
        {book.problem === null ? null : (
          <p className="mj-status" data-tone="alert" role="alert">
            {book.problem}
          </p>
        )}
      </form>

      {book.visible.length === 0 ? (
        <p className="mj-body">{t("undangan.ucapanEmpty")}</p>
      ) : (
        <ol className="mj-letters">
          {book.visible.map((entry) => (
            <li
              key={entry.id}
              className="mj-letter"
              data-fresh={book.freshIds.has(entry.id) ? "" : undefined}
            >
              <p className="mj-body">{entry.message}</p>
              <p className="mj-signature">
                — {entry.name}
                <span className="mj-small">
                  {formatShortDate(entry.createdAt, zone, locale)}
                </span>
              </p>
            </li>
          ))}
        </ol>
      )}

      {book.hasMore ? (
        <Button className="mj-link" onPress={book.handleShowMore}>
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
      <p aria-live="polite" className="mj-strong">
        {t("undangan.giftSent")}
      </p>
    );
  }

  return (
    <div className="mj-gift">
      <Button
        aria-controls={formId}
        aria-expanded={gift.phase !== "closed"}
        className="mj-link"
        onPress={gift.handleToggle}
      >
        {t("undangan.giftConfirm")}
      </Button>
      {gift.phase === "closed" ? null : (
        <form
          className="mj-letter-form"
          id={formId}
          noValidate
          onSubmit={(event) => {
            void gift.handleSubmit(event);
          }}
        >
          <TextField
            className="mj-field"
            value={gift.name}
            onChange={gift.handleNameChange}
          >
            <Label className="mj-small">{t("undangan.ucapanName")}</Label>
            <Input autoComplete="name" className="mj-input" />
          </TextField>
          <TextField
            className="mj-field"
            value={gift.note}
            onChange={gift.handleNoteChange}
          >
            <Label className="mj-small">{t("undangan.giftNote")}</Label>
            <TextArea className="mj-input mj-textarea" rows={2} />
          </TextField>
          <Button
            className="mj-send"
            isDisabled={gift.phase === "sending"}
            type="submit"
          >
            {t("undangan.giftSend")}
          </Button>
          {gift.problem === null ? null : (
            <p className="mj-status" data-tone="alert" role="alert">
              {gift.problem}
            </p>
          )}
        </form>
      )}
      <p className="mj-small">{t("undangan.giftHonest")}</p>
    </div>
  );
};

const Classified = ({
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
    <section aria-labelledby="mj-amplop" className="mj-page" id="amplop">
      <h2 className="mj-headline" id="mj-amplop">
        <span>{t("undangan.pageAmplop")}</span>
      </h2>
      <div className="mj-classified">
        <p className="mj-body">{t("undangan.amplopIntro")}</p>
        {view.amplop.accounts.map((entry) => {
          const isCopied = account.isCopied(entry.id);

          return (
            <div key={entry.id} className="mj-ad">
              <p className="mj-ad-provider">{entry.provider}</p>
              <p className="mj-ad-number">{entry.number}</p>
              <p className="mj-small">
                {t("undangan.accountHolder", { holder: entry.holder })}
              </p>
              <Button
                className="mj-link"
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
            className="mj-qris"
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

const Tabs = ({ view }: { view: UndanganViewSchema }) => {
  const { t } = useTranslation();

  return (
    <div className="mj-tabs">
      {view.music === undefined ? null : <MusicTab music={view.music} />}
      <a className="mj-tab" href="#isi">
        {t("undangan.template.majalah.contentsShort")}
      </a>
    </div>
  );
};

const MusicTab = ({
  music,
}: {
  music: NonNullable<UndanganViewSchema["music"]>;
}) => {
  const { t } = useTranslation();
  const { isPlaying, handleToggle } = useMusic(music);

  return (
    <Button
      aria-label={t(isPlaying ? "undangan.pauseMusic" : "undangan.playMusic")}
      className="mj-tab"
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

const Colophon = () => {
  const { t } = useTranslation();

  return (
    <footer className="mj-colophon">
      <p>
        {t("undangan.template.majalah.colophon")}{" "}
        <a href="/">{t("undangan.colophonLink")}</a>
      </p>
      <p className="mj-tagline">{TAGLINE}</p>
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
  palet: PaletOf<"majalah">;
  title: string;
}) => (
  <div className="mj" data-palet={palet} lang="id">
    <main className="mj-cover mj-cover-notice">
      <h1 className="mj-coverline">{title}</h1>
      <p className="mj-coverline-small">{body}</p>
    </main>
    {hasColophon ? <Colophon /> : null}
  </div>
);

export const Majalah = ({ actions, notice, view }: TemplateProps) => {
  const { t } = useTranslation();
  const palet = viewPalet("majalah", view);
  const isFree = view.tier === "free";

  if (view.status === "closed") {
    return (
      <Notice
        body={t("undangan.closedBody", { couple: coupleNames(view) })}
        hasColophon={isFree}
        palet={palet}
        title={t("undangan.template.majalah.closedTitle")}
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
    <div className="mj" data-palet={palet} lang="id">
      {notice === undefined ? null : <p className="mj-notice">{notice}</p>}
      <Tabs view={view} />
      <main>
        <Cover actions={actions} view={view} />
        <div className="mj-inside">
          <Contents view={view} />
          <Profile view={view} />
          {view.acara.length > 0 ? <Agenda view={view} /> : null}
          <Letters actions={actions} view={view} />
          <Classified actions={actions} view={view} />
        </div>
      </main>
      {isFree ? <Colophon /> : null}
    </div>
  );
};
