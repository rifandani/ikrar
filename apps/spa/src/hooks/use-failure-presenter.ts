import type { FailurePresenter } from "@workspace/core/http/failure";
import { logger } from "@workspace/core/utils/logger";
import { toast } from "sonner";

import { useTranslation } from "@/providers/i18n/context";

export const useFailurePresenter = (): FailurePresenter => {
  const { t } = useTranslation();

  return {
    translate: t,
    showError: (message) => {
      toast.error(message);
    },
    reportDefect: (cause) => {
      logger.error("mutation.onError", cause);
    },
  };
};
