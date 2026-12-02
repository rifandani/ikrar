import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { HttpResponseError } from "@workspace/core/http/http-response-error";
import type { UndanganLink } from "@workspace/core/undangan/api";
import type { UndanganViewError } from "@workspace/core/undangan/queries";
import {
  undanganGiftMutationOptions,
  undanganKeys,
  undanganRsvpMutationOptions,
  undanganUcapanMutationOptions,
  undanganViewQueryOptions,
} from "@workspace/core/undangan/queries";

import { toActionError } from "@/features/undangan/types";
import type { ActionResult, UndanganActions } from "@/features/undangan/types";
import { appRuntime } from "@/lib/layers/runtime";
import { useTranslation } from "@/providers/i18n/context";

const NOT_FOUND_STATUS = 404;

export const isNotFound = (error: UndanganViewError | null) =>
  error instanceof HttpResponseError && error.status === NOT_FOUND_STATUS;

export const useUndangan = (link: UndanganLink) => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const view = useQuery(undanganViewQueryOptions(appRuntime, link));
  const rsvp = useMutation(undanganRsvpMutationOptions(appRuntime, link));
  const ucapan = useMutation(undanganUcapanMutationOptions(appRuntime, link));
  const gift = useMutation(undanganGiftMutationOptions(appRuntime, link));

  const run = async <T>(
    pending: () => Promise<T>
  ): Promise<ActionResult<T>> => {
    try {
      const value = await pending();

      await queryClient.invalidateQueries({
        queryKey: undanganKeys.view(link),
      });

      return { ok: true, value };
    } catch (error) {
      return {
        ok: false,
        error: toActionError(error, t("undangan.ucapanBlocked"), t),
      };
    }
  };

  const actions: UndanganActions = {
    submitRsvp: async (request) =>
      await run(async () => await rsvp.mutateAsync(request)),
    postUcapan: async (request) =>
      await run(async () => await ucapan.mutateAsync(request)),
    confirmGift: async (request) =>
      await run(async () => await gift.mutateAsync(request)),
  };

  return { actions, view };
};
