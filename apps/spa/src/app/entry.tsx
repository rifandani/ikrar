import { useRouterState } from "@tanstack/react-router";
import { PersistenceProvider } from "@workspace/core/persistence/provider";
import { StrictMode, Suspense } from "react";

import { router } from "@/app/providers/router/client";
import { AppRouterProvider } from "@/app/providers/router/provider";
import { Loader } from "@/components/ui/loader";
import { persistence } from "@/lib/layers/persistence";
import { AppHeadProvider } from "@/providers/head/provider";
import { TranslationProvider } from "@/providers/i18n/context";
import { AppI18nProvider } from "@/providers/i18n/provider";
import { AppQueryProvider } from "@/providers/query/provider";
import { ReloadPromptSw } from "@/providers/reload-prompt-sw";
import { ThemeClass } from "@/providers/theme-class";
import { AppToastProvider } from "@/providers/toast/provider";
import { isGuestPage } from "@/utils/sw";

const AppReloadPromptSw = () => {
  const isGuest = useRouterState({
    router,
    select: (state) => isGuestPage(state.matches.map((match) => match.routeId)),
  });

  return <ReloadPromptSw isGuest={isGuest} />;
};

export const Entry = () => (
  <StrictMode>
    <AppHeadProvider>
      <PersistenceProvider persistence={persistence}>
        <ThemeClass />
        <AppQueryProvider>
          <TranslationProvider>
            <AppI18nProvider>
              <AppToastProvider>
                <Suspense
                  name="reactEntry"
                  fallback={<Loader className="size-4.5" variant="spin" />}
                >
                  <AppRouterProvider />

                  <AppReloadPromptSw />
                </Suspense>
              </AppToastProvider>
            </AppI18nProvider>
          </TranslationProvider>
        </AppQueryProvider>
      </PersistenceProvider>
    </AppHeadProvider>
  </StrictMode>
);
