import { isRsvpOpen } from "@workspace/core/undangan/rules";
import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { useRef, useState } from "react";
import type { SubmitEvent } from "react";

import {
  coupleNames,
  formatDeadline,
  viewTimeZone,
} from "@/features/undangan/format";
import {
  checkRsvp,
  initialLines,
  isLineSaved,
  lineFor,
} from "@/features/undangan/rsvp-form";
import type { Line, Lines } from "@/features/undangan/rsvp-form";
import { settle } from "@/features/undangan/types";
import type { UndanganActions } from "@/features/undangan/types";
import { useTranslation } from "@/providers/i18n/context";

interface RsvpStatus {
  readonly tone: "quiet" | "alert";
  readonly text: string;
}

export const useRsvpForm = ({
  actions,
  view,
}: {
  actions: UndanganActions;
  view: UndanganViewSchema;
}) => {
  const { t, locale } = useTranslation();
  const [now, setNow] = useState(() => new Date());
  const nameRef = useRef<HTMLInputElement>(null);
  const isOpen = isRsvpOpen(view.rsvp.deadline, now);
  const [lines, setLines] = useState<Lines>(() => initialLines(view));
  const [guestName, setGuestName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const deadline = formatDeadline(
    view.rsvp.deadline,
    viewTimeZone(view),
    locale
  );

  const lockedStatus: RsvpStatus = {
    tone: "alert",
    text: t("undangan.locked", { couple: coupleNames(view) }),
  };

  const [status, setStatus] = useState<RsvpStatus>(() => {
    if (!isOpen) {
      return lockedStatus;
    }

    return {
      tone: "quiet",
      text:
        view.rsvp.answers.length > 0
          ? t("undangan.saved", { deadline })
          : t("undangan.answerBefore", { deadline }),
    };
  });

  const [savedLines, setSavedLines] = useState<Lines | null>(() =>
    view.rsvp.answers.length > 0 ? initialLines(view) : null
  );

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submittedAt = new Date();
    setNow(submittedAt);

    const check = checkRsvp({ guestName, lines, now: submittedAt, view });

    if (check.kind === "locked") {
      setStatus(lockedStatus);

      return;
    }

    if (check.kind === "nameRequired") {
      setStatus({ tone: "alert", text: t("undangan.nameRequired") });
      nameRef.current?.focus();

      return;
    }

    if (check.kind === "incomplete") {
      setStatus({ tone: "alert", text: t("undangan.answerEachAcara") });

      return;
    }

    setIsSaving(true);

    const result = await settle(
      actions.submitRsvp(check.request),
      t("errorGeneric")
    );

    setIsSaving(false);

    if (result.ok) {
      setSavedLines(lines);
    }

    setStatus(
      result.ok
        ? { tone: "quiet", text: t("undangan.saved", { deadline }) }
        : { tone: "alert", text: result.error.message }
    );
  };

  return {
    guestName,
    isOpen,
    isSaving,
    isSaved: (acaraId: string) => isLineSaved(savedLines, lines, acaraId),
    lineOf: (acaraId: string): Line =>
      lineFor(lines, acaraId, view.guest.seatQuota),
    nameRef,
    handleGuestNameChange: setGuestName,
    setLine: (acaraId: string, line: Line) => {
      setLines((current) => ({ ...current, [acaraId]: line }));
    },
    status,
    handleSubmit: submit,
  };
};
