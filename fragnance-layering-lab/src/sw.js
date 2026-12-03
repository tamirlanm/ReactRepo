import { clientsClaim } from "workbox-core";
import {
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
  precacheAndRoute,
} from "workbox-precaching";
import { NavigationRoute, registerRoute } from "workbox-routing";
import { NetworkFirst } from "workbox-strategies";
import { ExpirationPlugin } from "workbox-expiration";
import { CacheableResponsePlugin } from "workbox-cacheable-response";

clientsClaim();
cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    event.waitUntil(self.skipWaiting());
  }
});

const apiBase = new URL(
  import.meta.env.VITE_CATALOG_API_URL,
  self.location.origin
);
const apiPath = apiBase.pathname.replace(/\/$/, "");

function isPublicCatalogRequest({ url }) {
  if (url.origin !== apiBase.origin) return false;

  const listPath = `${apiPath}/fragrances`;

  return (
    url.pathname === listPath ||
    url.pathname.startsWith(`${listPath}/`) ||
    url.pathname === `${apiPath}/catalog-filters`
  );
}

const catalogStrategy = new NetworkFirst({
  cacheName: "fragrance-public-catalog-v1",
  plugins: [
    new CacheableResponsePlugin({ statuses: [200] }),
    new ExpirationPlugin({
      maxEntries: 100,
      maxAgeSeconds: 7 * 24 * 60 * 60,
    }),
    {
      async cachedResponseWillBeUsed({ cachedResponse }) {
        if (!cachedResponse) return null;

        const headers = new Headers(cachedResponse.headers);
        headers.set("X-Catalog-Source", "cache");

        return new Response(cachedResponse.body, {
          status: cachedResponse.status,
          headers,
        });
      },
    },
  ],
});

registerRoute(isPublicCatalogRequest, async (context) => {
  try {
    return await catalogStrategy.handle(context);
  } catch {
    return Response.json(
      { error: "This catalog page is unavailable offline." },
      { status: 503, headers: { "X-Catalog-Source": "offline-miss" } }
    );
  }
});

registerRoute(
  new NavigationRoute(createHandlerBoundToURL("index.html"), {
    denylist: [/^\/api(?:\/|$)/],
  })
);