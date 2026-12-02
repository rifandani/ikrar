import { urlStringSchema } from "@workspace/core/http/schemas";
import { Schema } from "effect";

export const timeZoneSchema = Schema.Literals(["WIB", "WITA", "WIT"]);

export const clothSchema = Schema.Literals([
  "garnet",
  "jade",
  "indigo",
  "plum",
]);

export const mempelaiSchema = Schema.Struct({
  role: Schema.Literals(["pria", "wanita"]),
  fullName: Schema.String,
  nickname: Schema.String,
  photoUrl: Schema.optionalKey(urlStringSchema),
  father: Schema.String,
  mother: Schema.String,
  childOrder: Schema.optionalKey(Schema.String),
});

export const acaraSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  startsAt: Schema.String,
  endsAt: Schema.optionalKey(Schema.String),
  timeZone: timeZoneSchema,
  venueName: Schema.String,
  address: Schema.String,
  mapsUrl: Schema.optionalKey(urlStringSchema),
  updatedAt: Schema.optionalKey(Schema.String),
});

export const linkGuestSchema = Schema.Union([
  Schema.Struct({
    kind: Schema.Literal("personal"),
    name: Schema.String,
    seatQuota: Schema.Int.check(Schema.isGreaterThan(0)),
    rowNumber: Schema.Int.check(Schema.isGreaterThan(0)),
  }),
  Schema.Struct({
    kind: Schema.Literal("general"),
    seatQuota: Schema.Int.check(Schema.isGreaterThan(0)),
  }),
]);

export const rsvpAnswerSchema = Schema.Struct({
  acaraId: Schema.String,
  attending: Schema.Boolean,
  headcount: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
});

export const ucapanSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  message: Schema.String,
  createdAt: Schema.String,
});

export const amplopAccountSchema = Schema.Struct({
  id: Schema.String,
  kind: Schema.Literals(["bank", "ewallet"]),
  provider: Schema.String,
  number: Schema.String,
  holder: Schema.String,
});

export const undanganViewSchema = Schema.Struct({
  slug: Schema.String,
  status: Schema.Literals(["open", "off", "closed"]),
  tier: Schema.Literals(["free", "paid"]),
  cloth: clothSchema,
  openingQuote: Schema.optionalKey(
    Schema.Struct({ text: Schema.String, source: Schema.String })
  ),
  mempelai: Schema.Tuple([mempelaiSchema, mempelaiSchema]),
  acara: Schema.Array(acaraSchema),
  guest: linkGuestSchema,
  rsvp: Schema.Struct({
    deadline: Schema.String,
    answers: Schema.Array(rsvpAnswerSchema),
  }),
  ucapan: Schema.Struct({
    total: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
    items: Schema.Array(ucapanSchema),
  }),
  amplop: Schema.optionalKey(
    Schema.Struct({
      accounts: Schema.Array(amplopAccountSchema),
      qrisUrl: Schema.optionalKey(urlStringSchema),
    })
  ),
  music: Schema.optionalKey(
    Schema.Struct({ url: urlStringSchema, title: Schema.String })
  ),
});

export const rsvpRequestSchema = Schema.Struct({
  guestName: Schema.optionalKey(Schema.String),
  answers: Schema.Array(rsvpAnswerSchema),
});

export const ucapanRequestSchema = Schema.Struct({
  name: Schema.String,
  message: Schema.String,
});

export const giftConfirmationRequestSchema = Schema.Struct({
  name: Schema.String,
  note: Schema.optionalKey(Schema.String),
});

export type TimeZoneSchema = typeof timeZoneSchema.Type;

export type ClothSchema = typeof clothSchema.Type;

export type MempelaiSchema = typeof mempelaiSchema.Type;

export type AcaraSchema = typeof acaraSchema.Type;

export type LinkGuestSchema = typeof linkGuestSchema.Type;

export type RsvpAnswerSchema = typeof rsvpAnswerSchema.Type;

export type UcapanSchema = typeof ucapanSchema.Type;

export type AmplopAccountSchema = typeof amplopAccountSchema.Type;

export type UndanganViewSchema = typeof undanganViewSchema.Type;

export type RsvpRequestSchema = typeof rsvpRequestSchema.Type;

export type UcapanRequestSchema = typeof ucapanRequestSchema.Type;

export type GiftConfirmationRequestSchema =
  typeof giftConfirmationRequestSchema.Type;
