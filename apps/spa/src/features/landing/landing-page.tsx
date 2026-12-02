import type { Locale } from "@workspace/core/i18n/locale";
import type {
  ClothSchema,
  RsvpAnswerSchema,
} from "@workspace/core/undangan/schemas";
import { useCallback, useMemo, useState } from "react";
import {
  Button,
  Label,
  Link,
  RadioButton,
  RadioField,
  RadioGroup,
  Text,
} from "react-aria-components";

import { LIVE_ROW, sampleLedger } from "@/features/landing/sample-ledger";
import type { LedgerRow } from "@/features/landing/sample-ledger";
import { GuestRow } from "@/features/undangan/buku-tamu/guest-row";
import { firstAcara, formatLongDate } from "@/features/undangan/format";
import { makeSampleView } from "@/features/undangan/sample";
import { UNDANGAN_LOCALE } from "@/features/undangan/undangan-screen";
import { sampleActions } from "@/features/undangan/use-sample-undangan";
import { useSeo } from "@/hooks/use-seo";
import { LocaleScope, useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/buku-tamu/buku-tamu.css";
import "@/features/landing/landing.css";

const TAGLINE = "Dari janji hingga kenangan";

const CLOTHS = [
  { id: "garnet", key: "landing.clothGarnet" },
  { id: "jade", key: "landing.clothJade" },
  { id: "indigo", key: "landing.clothIndigo" },
  { id: "plum", key: "landing.clothPlum" },
] as const satisfies readonly { id: ClothSchema; key: string }[];

const isCloth = (value: string): value is ClothSchema =>
  CLOTHS.some((cloth) => cloth.id === value);

const LANGUAGES = [
  { locale: "id-id", label: "ID", name: "Bahasa Indonesia" },
  { locale: "en-us", label: "EN", name: "English" },
] as const satisfies readonly { locale: Locale; label: string; name: string }[];

const InkTick = () => (
  <svg
    aria-hidden="true"
    className="lp-tick"
    viewBox="0 0 26 26"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 14c2 1 4 3.5 6 6 4-7 8-12 13-16" />
  </svg>
);

const TopLine = () => {
  const { t, locale, setLocale } = useTranslation();

  return (
    <header className="lp-top">
      <Link aria-label={t("landing.home")} className="lp-wordmark" href="/">
        Ikrar
      </Link>
      <nav className="lp-top-links" aria-label={t("landing.languageLabel")}>
        <span className="lp-langs">
          {LANGUAGES.map((language) => (
            <Button
              key={language.locale}
              aria-label={language.name}
              aria-pressed={locale === language.locale}
              className="lp-lang"
              onPress={() => {
                setLocale(language.locale);
              }}
            >
              {language.label}
            </Button>
          ))}
        </span>
        <Link className="lp-cloth-link" href="/login">
          {t("landing.signIn")}
        </Link>
      </nav>
    </header>
  );
};

const SwatchRack = ({
  cloth,
  onChange,
}: {
  cloth: ClothSchema;
  onChange: (cloth: ClothSchema) => void;
}) => {
  const { t } = useTranslation();

  return (
    <RadioGroup
      className="lp-rack"
      orientation="horizontal"
      value={cloth}
      onChange={(value) => {
        if (isCloth(value)) {
          onChange(value);
        }
      }}
    >
      <Label className="lp-rack-label">{t("landing.clothLabel")}</Label>
      <Text className="lp-rack-hint" elementType="p" slot="description">
        {t("landing.clothHint")}
      </Text>
      <div className="lp-swatches">
        {CLOTHS.map((item) => (
          <RadioField key={item.id} value={item.id}>
            <RadioButton className="lp-swatch" data-swatch={item.id}>
              <span className="lp-swatch-name">{t(item.key)}</span>
            </RadioButton>
          </RadioField>
        ))}
      </div>
    </RadioGroup>
  );
};

const SampleSheet = ({
  cloth,
  onAnswer,
}: {
  cloth: ClothSchema;
  onAnswer: (answers: readonly RsvpAnswerSchema[]) => void;
}) => {
  const { locale } = useTranslation();

  const view = useMemo(
    () =>
      makeSampleView({
        cloth,
        link: "personal",
        photos: false,
        state: "open",
        tier: "free",
      }),
    [cloth]
  );

  const actions = useMemo(() => {
    const base = sampleActions(view);

    return {
      ...base,
      submitRsvp: async (
        request: Parameters<typeof base.submitRsvp>[0]
      ): ReturnType<typeof base.submitRsvp> => {
        const result = await base.submitRsvp(request);

        if (result.ok) {
          onAnswer(request.answers);
        }

        return result;
      },
    };
  }, [view, onAnswer]);

  const [first, second] = view.mempelai;
  const opening = firstAcara(view);

  const [isInView, setIsInView] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  const watchSheet = useCallback(
    (sheet: HTMLElement | null) => {
      const observer =
        sheet === null || isInView
          ? null
          : new IntersectionObserver(
              (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                  setIsInView(true);
                }
              },
              { threshold: 0.3 }
            );

      if (sheet !== null) {
        observer?.observe(sheet);
      }

      return () => {
        observer?.disconnect();
      };
    },
    [isInView]
  );

  return (
    <section
      ref={watchSheet}
      aria-labelledby="lp-sample-names"
      className="bt-sheet lp-sheet lp-sample-sheet"
      data-in-view={isInView ? "" : undefined}
    >
      <span aria-hidden="true" className="lp-ribbon" />
      <h2 className="bt-names" id="lp-sample-names">
        {first.nickname} <span className="bt-names-and">&amp;</span>{" "}
        {second.nickname}
      </h2>
      {opening === undefined ? null : (
        <p>{formatLongDate(opening.startsAt, opening.timeZone, locale)}</p>
      )}
      <div className="bt-gap" />
      <GuestRow actions={actions} view={view} />
      <span className="bt-folio">1</span>
    </section>
  );
};

const answerSummary = (
  row: LedgerRow,
  t: ReturnType<typeof useTranslation>["t"]
) => {
  const attending = row.answers.filter((answer) => answer.attending);
  const absent = row.answers.length - attending.length;

  if (row.answers.length === 0) {
    return null;
  }

  if (absent === 0) {
    const count = Math.max(...attending.map((answer) => answer.headcount));

    return {
      attending: true,
      text: t("landing.ledgerAttend", { count: String(count) }),
    };
  }

  if (attending.length === 0) {
    return { attending: false, text: t("landing.ledgerNotAttend") };
  }

  return {
    attending: true,
    text: t("landing.ledgerPartial", {
      absent: String(absent),
      attend: String(attending.length),
    }),
  };
};

const Ledger = ({
  liveAnswers,
}: {
  liveAnswers: readonly RsvpAnswerSchema[];
}) => {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="lp-ledger-title"
      className="bt-sheet lp-sheet lp-ledger"
      id="cara-kerja"
    >
      <h2 className="lp-title" id="lp-ledger-title">
        {t("landing.ledgerTitle")}
      </h2>
      <div className="bt-gap" />
      <p className="lp-measure">{t("landing.ledgerBody")}</p>
      <div className="bt-gap" />

      <table className="lp-table">
        <caption className="bt-visually-hidden">
          {t("landing.ledgerSample")}
        </caption>
        <thead>
          <tr>
            <th scope="col">{t("landing.ledgerGuest")}</th>
            <th scope="col">{t("landing.ledgerAcara")}</th>
            <th scope="col">{t("landing.ledgerSeats")}</th>
            <th scope="col">{t("landing.ledgerLink")}</th>
            <th scope="col">{t("landing.ledgerAnswer")}</th>
          </tr>
        </thead>
        <tbody>
          {sampleLedger.map((row) => {
            const isLive = row.rowNumber === LIVE_ROW;
            const shown = isLive ? { ...row, answers: liveAnswers } : row;
            const summary = answerSummary(shown, t);

            return (
              <tr key={row.rowNumber} data-live={isLive ? "" : undefined}>
                <th scope="row" className="lp-cell-name">
                  <span className="lp-rownum">{row.rowNumber}</span>
                  <span className="bt-hand">{row.name}</span>
                </th>
                <td className="lp-cell-acara">
                  {row.acara.map((acara, index) => {
                    const answer = shown.answers.find(
                      (item) => item.acaraId === acara.id
                    );

                    return (
                      <span key={acara.id}>
                        {index > 0 ? ", " : null}
                        <span
                          className={
                            answer?.attending === false
                              ? "lp-struck"
                              : undefined
                          }
                        >
                          {acara.name}
                        </span>
                      </span>
                    );
                  })}
                </td>
                <td className="lp-cell-seats">
                  <span className="lp-cell-label">
                    {t("landing.ledgerSeats")}{" "}
                  </span>
                  {row.seats}
                </td>
                <td className="lp-cell-link">…/{row.code}</td>
                <td className="lp-cell-answer">
                  {summary === null ? (
                    <span className="bt-quiet">
                      {isLive
                        ? t("landing.ledgerYourRow")
                        : t("landing.ledgerWaiting")}
                    </span>
                  ) : (
                    <span
                      className={
                        isLive
                          ? "bt-hand lp-answer bt-inking"
                          : "bt-hand lp-answer"
                      }
                      key={summary.text}
                    >
                      {summary.attending ? <InkTick /> : null}
                      {summary.text}
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="bt-quiet lp-note">
        {liveAnswers.length > 0
          ? t("landing.ledgerYourRowDone")
          : t("landing.ledgerSample")}
      </p>

      <div className="bt-gap" />
      <h3 className="bt-display-m">{t("landing.privacyTitle")}</h3>
      <ul className="lp-privacy">
        <li>{t("landing.privacyLink")}</li>
        <li>{t("landing.privacyIndex")}</li>
        <li>{t("landing.privacyLaw")}</li>
      </ul>
      <span className="bt-folio">2</span>
    </section>
  );
};

const CONTENTS = [
  {
    part: "landing.partJanji",
    note: "landing.partJanjiNote",
    isNow: true,
    items: [
      ["landing.itemUndangan", "landing.itemUndanganNote"],
      ["landing.itemRsvp", "landing.itemRsvpNote"],
      ["landing.itemUcapan", "landing.itemUcapanNote"],
      ["landing.itemAmplop", "landing.itemAmplopNote"],
    ],
  },
  {
    part: "landing.partHariH",
    note: "landing.partHariHNote",
    isNow: false,
    items: [["landing.itemCheckIn"], ["landing.itemScreen"]],
  },
  {
    part: "landing.partKenangan",
    note: "landing.partKenanganNote",
    isNow: false,
    items: [["landing.itemGallery"], ["landing.itemThanks"]],
  },
] as const;

const Contents = () => {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="lp-contents-title"
      className="bt-sheet lp-sheet lp-contents"
    >
      <h2 className="lp-title" id="lp-contents-title">
        {t("landing.contentsTitle")}
      </h2>
      {CONTENTS.map((part) => (
        <div key={part.part} className="lp-part">
          <h3 className="lp-part-title">
            <span className="lp-part-name">{t(part.part)}</span>{" "}
            <span className="bt-quiet">— {t(part.note)}</span>
          </h3>
          <ul className="lp-entries" data-now={part.isNow ? "" : undefined}>
            {part.items.map(([item, note]) => (
              <li key={item}>
                <p className="lp-entry">
                  <span className="lp-entry-name">{t(item)}</span>
                  <span aria-hidden="true" className="lp-leader" />
                  <span className="lp-entry-when">
                    {t(part.isNow ? "landing.now" : "landing.soon")}
                  </span>
                </p>
                {note === undefined ? null : (
                  <p className="bt-quiet">{t(note)}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <span className="bt-folio">3</span>
    </section>
  );
};

const Pocket = () => {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="lp-pocket-title" className="bt-pocket lp-pocket">
      <h2 className="bt-pocket-title" id="lp-pocket-title">
        {t("landing.pocketTitle")}
      </h2>
      <p className="bt-pocket-intro">{t("landing.pocketIntro")}</p>
      <div aria-hidden="true" className="bt-pocket-mouth" />
      <div className="bt-sheet">
        <h3 className="bt-display-m">{t("landing.tierFree")}</h3>
        <p>{t("landing.tierFreeNote")}</p>
        <div className="bt-gap" />
        <h3 className="bt-display-m">{t("landing.tierPaid")}</h3>
        <p>{t("landing.tierPaidNote")}</p>
        <div className="bt-gap" />
        <p className="bt-quiet">{t("landing.tierPayment")}</p>
        <p className="bt-quiet">{t("landing.tierPrice")}</p>
      </div>
      <div aria-hidden="true" className="bt-pocket-flap" />
    </section>
  );
};

export const LandingPage = () => {
  const { t } = useTranslation();
  const [cloth, setCloth] = useState<ClothSchema>("garnet");

  const [liveAnswers, setLiveAnswers] = useState<readonly RsvpAnswerSchema[]>(
    []
  );

  useSeo({
    description: t("landing.seoDescription"),
    title: t("landing.seoTitle"),
  });

  const sampleHref = `/contoh/buku-tamu?cloth=${cloth}`;

  return (
    <div className="bt lp" data-cloth={cloth}>
      <TopLine />

      <main>
        <div className="lp-hero">
          <div className="lp-cover">
            <div className="lp-label">
              <h1 className="lp-headline">{t("landing.headline")}</h1>
              <div className="bt-gap" />
              <p className="lp-measure">{t("landing.offer")}</p>
              <div className="lp-actions">
                <Link className="bt-stamp" href={sampleHref}>
                  {t("landing.openSample")}
                </Link>
                <Link className="bt-pen-link" href="#cara-kerja">
                  {t("landing.howItWorks")}
                </Link>
              </div>
            </div>
            <SwatchRack cloth={cloth} onChange={setCloth} />
          </div>

          <div className="lp-sample">
            <LocaleScope locale={UNDANGAN_LOCALE}>
              <SampleSheet cloth={cloth} onAnswer={setLiveAnswers} />
            </LocaleScope>
            <p className="lp-sample-note">{t("landing.sampleCaption")}</p>
          </div>
        </div>

        <div className="lp-body">
          <Ledger liveAnswers={liveAnswers} />
          <div className="lp-pair">
            <Contents />
            <Pocket />
          </div>
        </div>

        <section aria-labelledby="lp-close-title" className="lp-close">
          <div className="bt-label lp-close-label">
            <h2 className="bt-display-m" id="lp-close-title">
              {t("landing.closeTitle")}
            </h2>
            <div className="bt-gap" />
            <p>{t("landing.closeBody")}</p>
            <div className="bt-gap" />
            <Link className="bt-stamp" href={sampleHref}>
              {t("landing.openSample")}
            </Link>
          </div>
        </section>
      </main>

      <footer className="lp-foot">
        <p className="lp-foot-mark">Ikrar</p>
        <p className="bt-tagline" lang="id">
          {TAGLINE}
        </p>
      </footer>
    </div>
  );
};
