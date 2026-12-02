import type {
  RsvpAnswerSchema,
  TimeZoneSchema,
} from "@workspace/core/undangan/schemas";

export const ianaTimeZone = {
  WIB: "Asia/Jakarta",
  WITA: "Asia/Makassar",
  WIT: "Asia/Jayapura",
} as const satisfies Record<TimeZoneSchema, string>;

export const isRsvpOpen = (deadline: string, now: Date): boolean =>
  now.getTime() < Date.parse(deadline);

export const clampHeadcount = (value: number, seatQuota: number): number => {
  const whole = Number.isFinite(value) ? Math.trunc(value) : 1;

  return Math.min(Math.max(whole, 1), Math.max(seatQuota, 1));
};

export const toRsvpAnswer = ({
  acaraId,
  attending,
  headcount,
  seatQuota,
}: {
  acaraId: string;
  attending: boolean;
  headcount: number;
  seatQuota: number;
}): RsvpAnswerSchema => ({
  acaraId,
  attending,
  headcount: attending ? clampHeadcount(headcount, seatQuota) : 0,
});

export const isRsvpComplete = (
  answers: readonly RsvpAnswerSchema[],
  acaraIds: readonly string[]
): boolean =>
  acaraIds.length > 0 &&
  acaraIds.every((id) => answers.some((answer) => answer.acaraId === id));
