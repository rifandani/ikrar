import {
  isRsvpComplete,
  isRsvpOpen,
  toRsvpAnswer,
} from "@workspace/core/undangan/rules";
import type {
  RsvpAnswerSchema,
  RsvpRequestSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";

export type Choice = "yes" | "no" | null;

export interface Line {
  readonly choice: Choice;
  readonly headcount: number;
}

export type Lines = Readonly<Record<string, Line>>;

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

export const initialLines = (view: UndanganViewSchema): Lines =>
  Object.fromEntries(
    view.acara.map((acara) => [
      acara.id,
      toLine(
        view.rsvp.answers.find((answer) => answer.acaraId === acara.id),
        view.guest.seatQuota
      ),
    ])
  );

export const lineFor = (
  lines: Lines,
  acaraId: string,
  seatQuota: number
): Line => lines[acaraId] ?? toLine(undefined, seatQuota);

export const isLineSaved = (
  saved: Lines | null,
  current: Lines,
  acaraId: string
): boolean => {
  const before = saved?.[acaraId];
  const now = current[acaraId];

  return (
    before !== undefined &&
    now !== undefined &&
    before.choice !== null &&
    before.choice === now.choice &&
    (now.choice === "no" || before.headcount === now.headcount)
  );
};

export type RsvpCheck =
  | { readonly kind: "locked" }
  | { readonly kind: "nameRequired" }
  | { readonly kind: "incomplete" }
  | { readonly kind: "ready"; readonly request: RsvpRequestSchema };

export const checkRsvp = ({
  guestName,
  lines,
  now,
  view,
}: {
  guestName: string;
  lines: Lines;
  now: Date;
  view: UndanganViewSchema;
}): RsvpCheck => {
  if (!isRsvpOpen(view.rsvp.deadline, now)) {
    return { kind: "locked" };
  }

  const name = guestName.trim();

  if (view.guest.kind === "general" && name === "") {
    return { kind: "nameRequired" };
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
            seatQuota: view.guest.seatQuota,
          }),
        ];
  });

  if (
    !isRsvpComplete(
      answers,
      view.acara.map((acara) => acara.id)
    )
  ) {
    return { kind: "incomplete" };
  }

  return {
    kind: "ready",
    request:
      view.guest.kind === "general"
        ? { answers, guestName: name }
        : { answers },
  };
};
