/**
 * Cloudflare Worker: Direct APK Proxy for KS Music
 *
 * Why this is needed:
 * Android intercepts `github.com` links via Android App Links (opening the GitHub app)
 * and some mobile WebViews block `github.com` -> `release-assets.githubusercontent.com` redirects.
 * Deploying this 25-line Worker serves the APK binary directly from your own `*.workers.dev`
 * domain with `200 OK` and proper Android APK download headers.
 *
 * Deploy (no Node.js required — paste directly in Cloudflare Dashboard -> Workers & Pages -> Create):
 * 1. Create a Worker in Cloudflare Dashboard and paste this file.
 * 2. Deploy and copy your Worker URL (e.g. https://ks-music-apk.yourname.workers.dev).
 * 3. Set `DIRECT_PROXY_URL` in `index.html` to that Worker URL.
 */

const UPSTREAM_APK_URL =
  "https://github.com/Vijay-KS-CDR/KS-Music/releases/download/v1.0/app-prod-universal-release.apk";
const APK_FILENAME = "app-prod-universal-release.apk";

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const upstream = await fetch(UPSTREAM_APK_URL, {
      method: request.method,
      redirect: "follow",
      headers: {
        "User-Agent": "KS-Music-APK-Proxy/1.0",
      },
    });

    if (!upstream.ok) {
      return new Response("Upstream APK unavailable", { status: 502 });
    }

    const headers = new Headers();
    headers.set("Content-Type", "application/vnd.android.package-archive");
    headers.set("Content-Disposition", `attachment; filename="${APK_FILENAME}"`);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Cache-Control", "public, max-age=300");

    const contentLength = upstream.headers.get("Content-Length");
    if (contentLength) {
      headers.set("Content-Length", contentLength);
    }

    return new Response(request.method === "HEAD" ? null : upstream.body, {
      status: 200,
      headers,
    });
  },
};
