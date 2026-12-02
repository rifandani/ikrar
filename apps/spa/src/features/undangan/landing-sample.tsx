import type { RsvpAnswerSchema } from "@workspace/core/undangan/schemas";
import { useCallback, useMemo, useState } from "react";

import { GuestRow } from "@/features/undangan/buku-tamu/guest-row";
import { firstAcara, formatLongDate } from "@/features/undangan/format";
import { makeSampleView } from "@/features/undangan/sample";
import { UNDANGAN_LOCALE } from "@/features/undangan/undangan-screen";
import { sampleActions } from "@/features/undangan/use-sample-undangan";
import { LocaleScope, useTranslation } from "@/providers/i18n/context";

import "@/features/undangan/buku-tamu/buku-tamu.css";

interface SampleSheetProps {
  cloth: string;
  onAnswer: (answers: readonly RsvpAnswerSchema[]) => void;
}

const SampleSheet = ({ cloth, onAnswer }: SampleSheetProps) => {
  const { locale } = useTranslation();

  const view = useMemo(
    () =>
      makeSampleView({
        link: "personal",
        palet: cloth,
        photos: false,
        state: "open",
        template: "buku-tamu",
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

export const LandingSample = (props: SampleSheetProps) => (
  <LocaleScope locale={UNDANGAN_LOCALE}>
    <SampleSheet {...props} />
  </LocaleScope>
);
