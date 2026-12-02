import { ianaTimeZone } from "@workspace/core/undangan/rules";
import type {
  AcaraSchema,
  TimeZoneSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";

const formatIn = (
  locale: string,
  zone: TimeZoneSchema,
  options: Intl.DateTimeFormatOptions
) =>
  new Intl.DateTimeFormat(locale, {
    ...options,
    timeZone: ianaTimeZone[zone],
  });

export const formatLongDate = (
  iso: string,
  zone: TimeZoneSchema,
  locale: string
) =>
  formatIn(locale, zone, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));

export const formatShortDate = (
  iso: string,
  zone: TimeZoneSchema,
  locale: string
) =>
  formatIn(locale, zone, {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(iso));

const formatTime = (iso: string, zone: TimeZoneSchema, locale: string) =>
  formatIn(locale, zone, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));

export const formatAcaraTime = (
  acara: AcaraSchema,
  locale: string,
  untilDone: string
) => {
  const start = formatTime(acara.startsAt, acara.timeZone, locale);

  return acara.endsAt === undefined
    ? `${start} ${acara.timeZone} – ${untilDone}`
    : `${start}–${formatTime(acara.endsAt, acara.timeZone, locale)} ${acara.timeZone}`;
};

export const formatDeadline = (
  iso: string,
  zone: TimeZoneSchema,
  locale: string
) =>
  `${formatIn(locale, zone, {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(iso))}, ${formatTime(iso, zone, locale)} ${zone}`;

export const coupleNames = (view: UndanganViewSchema) =>
  `${view.mempelai[0].nickname} & ${view.mempelai[1].nickname}`;

export const firstAcara = (view: UndanganViewSchema) =>
  view.acara.toSorted(
    (a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt)
  )[0];

export const viewTimeZone = (view: UndanganViewSchema): TimeZoneSchema =>
  firstAcara(view)?.timeZone ?? "WIB";
