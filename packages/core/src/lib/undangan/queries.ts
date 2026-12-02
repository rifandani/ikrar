import { mutationOptions, queryOptions } from "@tanstack/react-query";
import type { Http } from "@workspace/core/http/http";
import {
  idempotentMutation,
  notIdempotentMutation,
} from "@workspace/core/http/retry-safety";
import { undanganApi } from "@workspace/core/undangan/api";
import type { UndanganLink } from "@workspace/core/undangan/api";
import type {
  GiftConfirmationRequestSchema,
  RsvpRequestSchema,
  UcapanRequestSchema,
  UcapanSchema,
  UndanganViewSchema,
} from "@workspace/core/undangan/schemas";
import type { Effect, ManagedRuntime } from "effect";

type UndanganRuntime = ManagedRuntime.ManagedRuntime<Http, unknown>;

const UCAPAN_REFRESH_MS = 30_000;

export const undanganKeys = {
  all: ["undangan"] as const,
  view: ({ slug, code }: UndanganLink) =>
    [...undanganKeys.all, "view", slug, code ?? "umum"] as const,
};

export type UndanganViewError = Effect.Error<
  ReturnType<typeof undanganApi.view>
>;

export const undanganViewQueryOptions = (
  runtime: UndanganRuntime,
  link: UndanganLink
) =>
  queryOptions<UndanganViewSchema, UndanganViewError>({
    queryKey: undanganKeys.view(link),
    queryFn: async ({ signal }) =>
      await runtime.runPromise(undanganApi.view(link), { signal }),
    refetchInterval: UCAPAN_REFRESH_MS,
  });

export const undanganRsvpMutationOptions = (
  runtime: UndanganRuntime,
  link: UndanganLink
) =>
  mutationOptions<null, unknown, RsvpRequestSchema>({
    ...idempotentMutation,
    mutationKey: [...undanganKeys.view(link), "rsvp"],
    mutationFn: async (json) => {
      await runtime.runPromise(undanganApi.rsvp(link, json));

      return null;
    },
  });

export const undanganUcapanMutationOptions = (
  runtime: UndanganRuntime,
  link: UndanganLink
) =>
  mutationOptions<UcapanSchema, unknown, UcapanRequestSchema>({
    ...notIdempotentMutation,
    mutationKey: [...undanganKeys.view(link), "ucapan"],
    mutationFn: async (json) =>
      await runtime.runPromise(undanganApi.ucapan(link, json)),
  });

export const undanganGiftMutationOptions = (
  runtime: UndanganRuntime,
  link: UndanganLink
) =>
  mutationOptions<null, unknown, GiftConfirmationRequestSchema>({
    ...notIdempotentMutation,
    mutationKey: [...undanganKeys.view(link), "amplop"],
    mutationFn: async (json) => {
      await runtime.runPromise(undanganApi.giftConfirmation(link, json));

      return null;
    },
  });
