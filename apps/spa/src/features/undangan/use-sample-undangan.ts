import type { UndanganViewSchema } from "@workspace/core/undangan/schemas";
import { Duration, Effect } from "effect";

import type { UndanganActions } from "@/features/undangan/types";

const SAMPLE_DELAY_MS = 600;

const wait = async () => {
  await Effect.runPromise(Effect.sleep(Duration.millis(SAMPLE_DELAY_MS)));
};

export const sampleActions = (view: UndanganViewSchema): UndanganActions => ({
  submitRsvp: async () => {
    await wait();

    return { ok: true, value: null };
  },
  postUcapan: async ({ message, name }) => {
    await wait();

    return {
      ok: true,
      value: {
        id: `contoh-${String(Date.now())}`,
        name,
        message,
        createdAt: new Date().toISOString(),
      },
    };
  },
  confirmGift: async () => {
    await wait();

    return view.amplop === undefined
      ? {
          ok: false,
          error: { kind: "failed", message: "Amplop tidak tersedia." },
        }
      : { ok: true, value: null };
  },
});
