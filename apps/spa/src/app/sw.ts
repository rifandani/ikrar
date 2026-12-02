/// <reference lib="webworker" />
import {
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
  precacheAndRoute,
} from "workbox-precaching";
import { NavigationRoute, registerRoute } from "workbox-routing";

declare let self: ServiceWorkerGlobalScope;

const OFFLINE_CACHE = "spa-offline-v1";

const ASSET_CACHE = "spa-assets";

const cacheFirst = async ({ request }: { request: Request }) => {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);

  if (cached !== undefined) {
    return cached;
  }

  const response = await fetch(request);

  if (response.ok) {
    await cache.put(request, response.clone());
  }

  return response;
};

const isSkipWaitingMessage = (
  data: unknown
): data is { type: "SKIP_WAITING" } =>
  typeof data === "object" &&
  data !== null &&
  "type" in data &&
  data.type === "SKIP_WAITING";

interface PushPayload {
  body?: string;
  title?: string;
}

const isOptionalString = (value: unknown): value is string | undefined =>
  value === undefined || typeof value === "string";

interface PushPayloadInput {
  body?: unknown;
  title?: unknown;
}

const isObject = (value: unknown): value is PushPayloadInput =>
  typeof value === "object" && value !== null;

const isPushPayload = (data: unknown): data is PushPayload =>
  isObject(data) && isOptionalString(data.body) && isOptionalString(data.title);

self.addEventListener("message", (event) => {
  if (isSkipWaitingMessage(event.data)) {
    void self.skipWaiting();
  }
});

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(OFFLINE_CACHE);
      await cache.addAll(["/"]);
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const deletions: Promise<boolean>[] = [caches.delete(ASSET_CACHE)];

      for (const key of keys) {
        if (key.startsWith("spa-offline-") && key !== OFFLINE_CACHE) {
          deletions.push(caches.delete(key));
        }
      }

      await Promise.all(deletions);
    })()
  );
});

precacheAndRoute(self.__WB_MANIFEST);

cleanupOutdatedCaches();

registerRoute(
  ({ sameOrigin, url }) => sameOrigin && url.pathname.startsWith("/assets/"),
  cacheFirst
);

registerRoute(
  new NavigationRoute(
    createHandlerBoundToURL("index.html"),
    import.meta.env.DEV ? { allowlist: [/^\/$/u] } : {}
  )
);

self.addEventListener("push", (event) => {
  const payload: unknown = event.data?.json();
  const data: PushPayload = isPushPayload(payload) ? payload : {};

  event.waitUntil(
    self.registration.showNotification(data.title ?? "ikrar", {
      body: data.body ?? "New notification",
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("/"));
});
