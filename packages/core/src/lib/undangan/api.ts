import { Http } from "@workspace/core/http/http";
import {
  undanganViewSchema,
  ucapanSchema,
} from "@workspace/core/undangan/schemas";
import type {
  GiftConfirmationRequestSchema,
  RsvpRequestSchema,
  UcapanRequestSchema,
} from "@workspace/core/undangan/schemas";
import { Effect } from "effect";
import { HttpClientRequest, HttpClientResponse } from "effect/http";

export interface UndanganLink {
  readonly slug: string;
  readonly code?: string | undefined;
}

const linkPath = ({ slug, code }: UndanganLink) =>
  code === undefined
    ? `undangan/${encodeURIComponent(slug)}`
    : `undangan/${encodeURIComponent(slug)}/${encodeURIComponent(code)}`;

export const undanganApi = {
  view: Effect.fn("undanganApi.view")(function* (link: UndanganLink) {
    const http = yield* Http;

    const response = yield* HttpClientRequest.get(linkPath(link)).pipe(
      http.execute
    );

    return yield* HttpClientResponse.schemaBodyJson(undanganViewSchema)(
      response
    );
  }),

  rsvp: Effect.fn("undanganApi.rsvp")(function* (
    link: UndanganLink,
    json: RsvpRequestSchema
  ) {
    const http = yield* Http;

    yield* HttpClientRequest.put(`${linkPath(link)}/rsvp`).pipe(
      HttpClientRequest.bodyJsonUnsafe(json),
      http.execute
    );
  }),

  ucapan: Effect.fn("undanganApi.ucapan")(function* (
    link: UndanganLink,
    json: UcapanRequestSchema
  ) {
    const http = yield* Http;

    const response = yield* HttpClientRequest.post(
      `${linkPath(link)}/ucapan`
    ).pipe(HttpClientRequest.bodyJsonUnsafe(json), http.execute);

    return yield* HttpClientResponse.schemaBodyJson(ucapanSchema)(response);
  }),

  giftConfirmation: Effect.fn("undanganApi.giftConfirmation")(function* (
    link: UndanganLink,
    json: GiftConfirmationRequestSchema
  ) {
    const http = yield* Http;

    yield* HttpClientRequest.post(`${linkPath(link)}/amplop/konfirmasi`).pipe(
      HttpClientRequest.bodyJsonUnsafe(json),
      http.execute
    );
  }),
} as const;
