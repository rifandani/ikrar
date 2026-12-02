import {
  isRsvpComplete,
  isRsvpOpen,
  toRsvpAnswer,
} from "@workspace/core/undangan/rules";
import type {
  AcaraSchema,
  RsvpAnswerSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { Fragment, useId, useRef, useState } from "react";
import type { SubmitEvent } from "react";
import {
  Button,
  Group,
  Input,
  Label,
  NumberField,
  RadioButton,
  RadioField,
  RadioGroup,
  TextField,
} from "react-aria-components";
import { LuMinus, LuPlus } from "react-icons/lu";

import {
  coupleNames,
  formatAcaraTime,
  formatDeadline,
  formatShortDate,
  viewTimeZone,
} from "@/features/undangan/format";
import { settle } from "@/features/undangan/types";
import type { UndanganActions } from "@/features/undangan/types";
import { useTranslation } from "@/providers/i18n/context";

type Choice = "yes" | "no" | null;

interface Line {
  readonly choice: Choice;
  readonly headcount: number;
}

interface Status {
  readonly tone: "quiet" | "alert";
  readonly text: string;
}

const toLine = (
  answer: RsvpAnswerSchema | undefined,
  seatQuota: number
): Line => {
  if (answer === undefined) {
    return { choice: null, headcount: seatQuota };
  }

  return answer.attending
    ? { choice: "yes", headcount: answer.headcount }
    : { choice: "no", headcount: seatQuota };
};

const inkWords = (name: string) =>
  Array.from(name.matchAll(/\S+/gu), (match) => (
    <Fragment key={match.index}>
      {match.index > 0 ? " " : null}
      <span className="bt-ink-word">{match[0]}</span>
    </Fragment>
  ));

const InkTick = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 26 26"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path pathLength={40} d="M4 14c2 1 4 3.5 6 6 4-7 8-12 13-16" />
  </svg>
);

const AcaraLine = ({
  acara,
  isDisabled,
  line,
  onChange,
  seatQuota,
}: {
  acara: AcaraSchema;
  isDisabled: boolean;
  line: Line;
  onChange: (line: Line) => void;
  seatQuota: number;
}) => {
  const { t, locale } = useTranslation();
  const titleId = useId();
  let answer = "none";

  if (line.choice === "yes") {
    answer = "yes";
  } else if (line.choice === "no") {
    answer = "no";
  }

  return (
    <div className="bt-acara-line" data-answer={answer}>
      <p id={titleId} className="bt-acara-title">
        <span className="bt-strong">{acara.name}</span>
        {" · "}
        {formatShortDate(acara.startsAt, acara.timeZone, locale)}
        {" · "}
        <span className="bt-nowrap">
          {formatAcaraTime(acara, locale, t("undangan.untilDone"))}
        </span>
      </p>

      <RadioGroup
        aria-labelledby={titleId}
        className="bt-choices"
        isDisabled={isDisabled}
        orientation="horizontal"
        value={line.choice}
        onChange={(value) => {
          onChange({ ...line, choice: value === "yes" ? "yes" : "no" });
        }}
      >
        <RadioField value="yes">
          <RadioButton className="bt-choice">
            <span className="bt-box">
              <InkTick />
            </span>
            {t("undangan.attend")}
          </RadioButton>
        </RadioField>
        <RadioField value="no">
          <RadioButton className="bt-choice">
            <span className="bt-box">
              <InkTick />
            </span>
            {t("undangan.notAttend")}
          </RadioButton>
        </RadioField>
      </RadioGroup>

      {line.choice === "yes" ? (
        <NumberField
          className="bt-count"
          isDisabled={isDisabled}
          maxValue={seatQuota}
          minValue={1}
          step={1}
          value={line.headcount}
          onChange={(value) => {
            onChange({
              ...line,
              headcount: Number.isNaN(value) ? 1 : value,
            });
          }}
        >
          <Label>{t("undangan.headcount")}</Label>
          <Group className="bt-stepper">
            <Button className="bt-stepper-button" slot="decrement">
              <LuMinus aria-hidden="true" />
            </Button>
            <Input className="bt-stepper-input" />
            <Button className="bt-stepper-button" slot="increment">
              <LuPlus aria-hidden="true" />
            </Button>
          </Group>
          <span className="bt-quiet">
            {t("undangan.headcountOf", { count: String(seatQuota) })}
          </span>
        </NumberField>
      ) : null}
    </div>
  );
};

export const GuestRow = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();
  const [now, setNow] = useState(() => new Date());
  const nameRef = useRef<HTMLInputElement>(null);
  const { guest } = view;
  const isOpen = isRsvpOpen(view.rsvp.deadline, now);

  const deadline = formatDeadline(
    view.rsvp.deadline,
    viewTimeZone(view),
    locale
  );

  const hasAnswers = view.rsvp.answers.length > 0;

  const [lines, setLines] = useState<Record<string, Line>>(() =>
    Object.fromEntries(
      view.acara.map((acara) => [
        acara.id,
        toLine(
          view.rsvp.answers.find((answer) => answer.acaraId === acara.id),
          guest.seatQuota
        ),
      ])
    )
  );

  const [guestName, setGuestName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const [status, setStatus] = useState<Status>(() => {
    if (!isOpen) {
      return {
        tone: "alert",
        text: t("undangan.locked", { couple: coupleNames(view) }),
      };
    }

    return {
      tone: "quiet",
      text: hasAnswers
        ? t("undangan.saved", { deadline })
        : t("undangan.answerBefore", { deadline }),
    };
  });

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submittedAt = new Date();
    setNow(submittedAt);

    if (!isRsvpOpen(view.rsvp.deadline, submittedAt)) {
      setStatus({
        tone: "alert",
        text: t("undangan.locked", { couple: coupleNames(view) }),
      });

      return;
    }

    if (guest.kind === "general" && guestName.trim() === "") {
      setStatus({ tone: "alert", text: t("undangan.nameRequired") });
      nameRef.current?.focus();

      return;
    }

    const answers = view.acara.flatMap((acara) => {
      const line = lines[acara.id];

      return line === undefined || line.choice === null
        ? []
        : [
            toRsvpAnswer({
              acaraId: acara.id,
              attending: line.choice === "yes",
              headcount: line.headcount,
              seatQuota: guest.seatQuota,
            }),
          ];
    });

    if (
      !isRsvpComplete(
        answers,
        view.acara.map((acara) => acara.id)
      )
    ) {
      setStatus({ tone: "alert", text: t("undangan.answerEachAcara") });

      return;
    }

    setIsSaving(true);

    const result = await settle(
      actions.submitRsvp(
        guest.kind === "general"
          ? { answers, guestName: guestName.trim() }
          : { answers }
      ),
      t("errorGeneric")
    );

    setIsSaving(false);
    setStatus(
      result.ok
        ? { tone: "quiet", text: t("undangan.saved", { deadline }) }
        : { tone: "alert", text: result.error.message }
    );
  };

  return (
    <form
      className="bt-row"
      noValidate
      onSubmit={(event) => {
        void submit(event);
      }}
    >
      {guest.kind === "personal" ? (
        <>
          <span className="bt-rownum">{guest.rowNumber}</span>
          <p className="bt-quiet">{t("undangan.guestName")}</p>
          <p className="bt-hand bt-inking">{inkWords(guest.name)}</p>
        </>
      ) : (
        <TextField
          isDisabled={!isOpen}
          value={guestName}
          onChange={setGuestName}
        >
          <Label className="bt-quiet">{t("undangan.guestName")}</Label>
          <Input
            ref={nameRef}
            autoComplete="name"
            className="bt-field-input"
            placeholder={t("undangan.writeYourName")}
          />
        </TextField>
      )}

      <p>{t("undangan.seatsForYou", { count: String(guest.seatQuota) })}</p>

      <div className="bt-gap" />

      {view.acara.map((acara) => {
        const line = lines[acara.id] ?? toLine(undefined, guest.seatQuota);

        return (
          <AcaraLine
            key={acara.id}
            acara={acara}
            isDisabled={!isOpen || isSaving}
            line={line}
            seatQuota={guest.seatQuota}
            onChange={(next) => {
              setLines((current) => ({ ...current, [acara.id]: next }));
            }}
          />
        );
      })}

      {isOpen ? (
        <Button className="bt-stamp" isDisabled={isSaving} type="submit">
          {t(isSaving ? "undangan.saving" : "undangan.saveAnswer")}
        </Button>
      ) : null}

      <p aria-live="polite" className="bt-status" data-tone={status.tone}>
        {status.text}
      </p>
    </form>
  );
};
