import { fc, test } from "@fast-check/vitest";
import { MutationObserver, QueryClient } from "@tanstack/react-query";
import { ioPropertyParameters } from "@test/arbitraries";
import { MOCK_API_BASE_URL, server } from "@test/msw";
import { Http } from "@workspace/core/http/http";
import { Session } from "@workspace/core/session/session";
import type { UndanganLink } from "@workspace/core/undangan/api";
import {
  undanganGiftMutationOptions,
  undanganKeys,
  undanganRsvpMutationOptions,
  undanganUcapanMutationOptions,
  undanganViewQueryOptions,
} from "@workspace/core/undangan/queries";
import {
  giftConfirmationRequestSchema,
  rsvpRequestSchema,
} from "@workspace/core/undangan/schemas";
import type {
  GiftConfirmationRequestSchema,
  RsvpRequestSchema,
  UcapanSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import { makeTestQueryClient } from "@workspace/core/utils/test-query-client";
import { Layer, ManagedRuntime, Schema } from "effect";
import { FetchHttpClient } from "effect/http";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";

const personalLink: UndanganLink = { slug: "rina-dimas", code: "k7Qx9mWp" };

const umumLink: UndanganLink = { slug: "rina-dimas" };

const personalUrl = `${MOCK_API_BASE_URL}/undangan/rina-dimas/k7Qx9mWp`;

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

const hendraRsvp = {
  answers: [{ acaraId: "akad", attending: true, headcount: 2 }],
};

const makeRuntime = () =>
  // oxlint-disable-next-line effect-tests/no-manual-effect-runtime-in-tests -- the unit under test takes a ManagedRuntime, as the app does
  ManagedRuntime.make(
    Http.layer({ baseUrl: MOCK_API_BASE_URL }).pipe(
      Layer.provideMerge(Session.layerMemory()),
      Layer.provide(FetchHttpClient.layer)
    )
  );

const retryingClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { networkMode: "always", retry: 3, retryDelay: 0 },
    },
  });

const countFailedPosts = (url: string, status: number) => {
  const attempts = { count: 0 };
  server.use(
    http.post(url, () => {
      attempts.count += 1;

      return new HttpResponse(null, { status });
    })
  );

  return attempts;
};

describe("undanganKeys", () => {
  it("should key a Link Personal by its slug and code", () => {
    const key = undanganKeys.view(personalLink);

    expect(key).toEqual(["undangan", "view", "rina-dimas", "k7Qx9mWp"]);
  });

  it("should key a Link Umum as umum", () => {
    const key = undanganKeys.view(umumLink);

    expect(key).toEqual(["undangan", "view", "rina-dimas", "umum"]);
  });
});

describe("undanganViewQueryOptions", () => {
  it("should fetch and decode the view of the link", async () => {
    server.use(http.get(personalUrl, () => HttpResponse.json(rinaDimasView)));
    const runtime = makeRuntime();

    const view = await makeTestQueryClient().query(
      undanganViewQueryOptions(runtime, personalLink)
    );

    expect(view).toEqual(rinaDimasView);
    await runtime.dispose();
  });
});

describe("undanganRsvpMutationOptions", () => {
  it("should put the RSVP answers of the Tamu", async () => {
    let sent: RsvpRequestSchema | null = null;
    server.use(
      http.put(`${personalUrl}/rsvp`, async ({ request }) => {
        sent = Schema.decodeUnknownSync(rsvpRequestSchema)(
          await request.json()
        );

        return new HttpResponse(null, { status: 204 });
      })
    );
    const runtime = makeRuntime();

    const observer = new MutationObserver(
      makeTestQueryClient(),
      undanganRsvpMutationOptions(runtime, personalLink)
    );

    const result = await observer.mutate(hendraRsvp);

    expect(result).toBeNull();
    expect(sent).toEqual(hendraRsvp);
    await runtime.dispose();
  });
});

describe("undanganUcapanMutationOptions", () => {
  it("should post the Ucapan and give back the saved Ucapan", async () => {
    server.use(
      http.post(`${personalUrl}/ucapan`, () =>
        HttpResponse.json(ucapanFromSiti)
      )
    );
    const runtime = makeRuntime();

    const observer = new MutationObserver(
      makeTestQueryClient(),
      undanganUcapanMutationOptions(runtime, personalLink)
    );

    const ucapan = await observer.mutate({
      name: ucapanFromSiti.name,
      message: ucapanFromSiti.message,
    });

    expect(ucapan).toEqual(ucapanFromSiti);
    await runtime.dispose();
  });

  test.prop([fc.integer({ min: 500, max: 599 })], ioPropertyParameters())(
    "should never post an Ucapan twice when the client retries mutations",
    async (status) => {
      const attempts = countFailedPosts(`${personalUrl}/ucapan`, status);
      const runtime = makeRuntime();

      const observer = new MutationObserver(
        retryingClient(),
        undanganUcapanMutationOptions(runtime, personalLink)
      );

      await observer
        .mutate({ name: "Siti Aminah", message: "Selamat." })
        .catch(() => {});

      expect(attempts.count).toBe(1);
      await runtime.dispose();
    }
  );
});

describe("undanganGiftMutationOptions", () => {
  it("should post the gift confirmation of the Tamu", async () => {
    let sent: GiftConfirmationRequestSchema | null = null;
    server.use(
      http.post(`${personalUrl}/amplop/konfirmasi`, async ({ request }) => {
        sent = Schema.decodeUnknownSync(giftConfirmationRequestSchema)(
          await request.json()
        );

        return new HttpResponse(null, { status: 204 });
      })
    );
    const runtime = makeRuntime();

    const observer = new MutationObserver(
      makeTestQueryClient(),
      undanganGiftMutationOptions(runtime, personalLink)
    );

    const result = await observer.mutate({ name: "Bapak Hendra Saputra" });

    expect(result).toBeNull();
    expect(sent).toEqual({ name: "Bapak Hendra Saputra" });
    await runtime.dispose();
  });

  test.prop([fc.integer({ min: 500, max: 599 })], ioPropertyParameters())(
    "should never post a gift confirmation twice when the client retries mutations",
    async (status) => {
      const attempts = countFailedPosts(
        `${personalUrl}/amplop/konfirmasi`,
        status
      );

      const runtime = makeRuntime();

      const observer = new MutationObserver(
        retryingClient(),
        undanganGiftMutationOptions(runtime, personalLink)
      );

      await observer.mutate({ name: "Bapak Hendra Saputra" }).catch(() => {});

      expect(attempts.count).toBe(1);
      await runtime.dispose();
    }
  );
});
