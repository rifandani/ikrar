import { describe, expect, it } from "@effect/vitest";
import { ioPropertyOptions } from "@test/arbitraries";
import { MOCK_API_BASE_URL, server } from "@test/msw";
import { Http } from "@workspace/core/http/http";
import { HttpResponseError } from "@workspace/core/http/http-response-error";
import { Session } from "@workspace/core/session/session";
import { undanganApi } from "@workspace/core/undangan/api";
import type { UndanganLink } from "@workspace/core/undangan/api";
import type {
  UcapanSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { Arbitrary, Effect, Layer, Schema } from "effect";
import { FetchHttpClient } from "effect/http";
import { http, HttpResponse } from "msw";

const TestHttp = Http.layer({ baseUrl: MOCK_API_BASE_URL }).pipe(
  Layer.provide(Session.layerMemory()),
  Layer.provide(FetchHttpClient.layer)
);

const run = <A, E>(effect: Effect.Effect<A, E, Http>) =>
  effect.pipe(Effect.provide(TestHttp));

const linkSegmentArbitrary = Arbitrary.schema(Schema.String).pipe(
  Arbitrary.map((text) => `r${text.toWellFormed()}`)
);

const personalLink: UndanganLink = { slug: "rina-dimas", code: "k7Qx9mWp" };

const umumLink: UndanganLink = { slug: "rina-dimas" };

const personalUrl = `${MOCK_API_BASE_URL}/undangan/rina-dimas/k7Qx9mWp`;

const umumUrl = `${MOCK_API_BASE_URL}/undangan/rina-dimas`;

const rinaDimasView: UndanganViewSchema = {
  slug: "rina-dimas",
  status: "open",
  tier: "free",
  template: "buku-tamu",
  palet: "garnet",
  mempelai: [
    {
      role: "wanita",
      fullName: "Rina Kartika Sari",
      nickname: "Rina",
      father: "Bapak Hadi Santoso",
      mother: "Ibu Sri Wahyuni",
    },
    {
      role: "pria",
      fullName: "Dimas Prasetyo",
      nickname: "Dimas",
      father: "Bapak Agus Prasetyo",
      mother: "Ibu Lestari",
    },
  ],
  acara: [
    {
      id: "akad",
      name: "Akad Nikah",
      startsAt: "2027-02-14T08:00:00+07:00",
      timeZone: "WIB",
      venueName: "Gedung Sate",
      address: "Jl. Diponegoro No. 22, Bandung",
    },
  ],
  guest: {
    kind: "personal",
    name: "Bapak Hendra Saputra & Keluarga",
    seatQuota: 2,
    rowNumber: 12,
  },
  rsvp: { deadline: "2027-02-07T23:59:00+07:00", answers: [] },
  ucapan: { total: 0, items: [] },
};

const ucapanFromSiti: UcapanSchema = {
  id: "u-1",
  name: "Siti Aminah",
  message: "Selamat menempuh hidup baru.",
  createdAt: "2026-12-01T10:00:00+07:00",
};

describe("undanganApi.view", () => {
  it.effect("should get the Link Personal and decode the view", () =>
    Effect.gen(function* () {
      server.use(http.get(personalUrl, () => HttpResponse.json(rinaDimasView)));

      const view = yield* run(undanganApi.view(personalLink));

      expect(view).toEqual(rinaDimasView);
    })
  );

  it.effect("should get the Link Umum without a code segment", () =>
    Effect.gen(function* () {
      const umumView = {
        ...rinaDimasView,
        guest: { kind: "general", seatQuota: 2 },
      };

      server.use(http.get(umumUrl, () => HttpResponse.json(umumView)));

      const view = yield* run(undanganApi.view(umumLink));

      expect(view.guest).toEqual({ kind: "general", seatQuota: 2 });
    })
  );

  it.effect("should fail with a 404 HttpResponseError on an unknown link", () =>
    Effect.gen(function* () {
      server.use(
        http.get(personalUrl, () => new HttpResponse(null, { status: 404 }))
      );

      const error = yield* Effect.flip(run(undanganApi.view(personalLink)));

      expect(error).toBeInstanceOf(HttpResponseError);
      expect(error).toMatchObject({ status: 404 });
    })
  );

  it.effect(
    "should fail with a SchemaError when the seat quota is not positive",
    () =>
      Effect.gen(function* () {
        server.use(
          http.get(personalUrl, () =>
            HttpResponse.json({
              ...rinaDimasView,
              guest: { ...rinaDimasView.guest, seatQuota: 0 },
            })
          )
        );

        const error = yield* Effect.flip(run(undanganApi.view(personalLink)));

        expect(error._tag).toBe("SchemaError");
      })
  );

  it.effect.prop(
    "should escape the slug and code into single path segments",
    [linkSegmentArbitrary, linkSegmentArbitrary],
    ([slug, code]) =>
      Effect.gen(function* () {
        let seenPath = "";
        server.use(
          http.get(`${MOCK_API_BASE_URL}/undangan/*`, ({ request }) => {
            seenPath = new URL(request.url).pathname;

            return HttpResponse.json(rinaDimasView);
          })
        );

        yield* run(undanganApi.view({ slug, code }));

        expect(seenPath).toBe(
          `/undangan/${encodeURIComponent(slug)}/${encodeURIComponent(code)}`
        );
      }),
    ioPropertyOptions()
  );
});

describe("undanganApi.rsvp", () => {
  it.effect("should put the answers on the rsvp path of the link", () =>
    Effect.gen(function* () {
      const request = {
        answers: [{ acaraId: "akad", attending: true, headcount: 2 }],
      };

      let seenBody: unknown;
      server.use(
        http.put(`${personalUrl}/rsvp`, async ({ request: sent }) => {
          seenBody = await sent.json();

          return new HttpResponse(null, { status: 204 });
        })
      );

      yield* run(undanganApi.rsvp(personalLink, request));

      expect(seenBody).toEqual(request);
    })
  );

  it.effect("should fail with a 409 when the server locked the RSVP", () =>
    Effect.gen(function* () {
      server.use(
        http.put(
          `${personalUrl}/rsvp`,
          () => new HttpResponse(null, { status: 409 })
        )
      );

      const error = yield* Effect.flip(
        run(undanganApi.rsvp(personalLink, { answers: [] }))
      );

      expect(error).toMatchObject({ status: 409 });
    })
  );
});

describe("undanganApi.ucapan", () => {
  it.effect("should post the Ucapan and decode the saved entry", () =>
    Effect.gen(function* () {
      let seenBody: unknown;
      server.use(
        http.post(`${personalUrl}/ucapan`, async ({ request }) => {
          seenBody = await request.json();

          return HttpResponse.json(ucapanFromSiti, { status: 201 });
        })
      );

      const saved = yield* run(
        undanganApi.ucapan(personalLink, {
          name: ucapanFromSiti.name,
          message: ucapanFromSiti.message,
        })
      );

      expect(seenBody).toEqual({
        name: ucapanFromSiti.name,
        message: ucapanFromSiti.message,
      });
      expect(saved).toEqual(ucapanFromSiti);
    })
  );

  it.effect("should fail with a 422 when moderation blocks the Ucapan", () =>
    Effect.gen(function* () {
      server.use(
        http.post(`${personalUrl}/ucapan`, () =>
          HttpResponse.json({ message: "Blocked" }, { status: 422 })
        )
      );

      const error = yield* Effect.flip(
        run(undanganApi.ucapan(personalLink, { name: "Siti", message: "x" }))
      );

      expect(error).toBeInstanceOf(HttpResponseError);
      expect(error).toMatchObject({ status: 422 });
    })
  );
});

describe("undanganApi.giftConfirmation", () => {
  it.effect("should post the statement on the amplop confirmation path", () =>
    Effect.gen(function* () {
      const request = { name: "Siti Aminah", note: "Transfer BCA" };
      let seenBody: unknown;
      server.use(
        http.post(
          `${personalUrl}/amplop/konfirmasi`,
          async ({ request: sent }) => {
            seenBody = await sent.json();

            return new HttpResponse(null, { status: 204 });
          }
        )
      );

      yield* run(undanganApi.giftConfirmation(personalLink, request));

      expect(seenBody).toEqual(request);
    })
  );
});
