export const isOffline = () => "onLine" in navigator && !navigator.onLine;

const GUEST_ROUTE_IDS = new Set([
  "/$slug/",
  "/$slug/$code",
  "/contoh/$template",
]);

export const isGuestPage = (routeIds: readonly string[]) =>
  routeIds.some((routeId) => GUEST_ROUTE_IDS.has(routeId));

export interface SwPrompt {
  messageKey: "appReady" | "newContentAvailable";
  canReload: boolean;
}

export const resolveSwPrompt = ({
  isGuest = false,
  needRefresh,
  offlineReady,
}: {
  isGuest?: boolean;
  needRefresh: boolean;
  offlineReady: boolean;
}): SwPrompt | null => {
  if (isGuest || !(needRefresh || offlineReady)) {
    return null;
  }

  return {
    canReload: needRefresh,
    messageKey: offlineReady ? "appReady" : "newContentAvailable",
  };
};
