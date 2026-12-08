// Notify Bing (and other IndexNow search engines: Yandex, Seznam, Naver…) about site URLs.
// Google does not use IndexNow. For Google, use the sitemap in Search Console.
//
// Usage (after the site is deployed):
//   npm run indexnow                         -> submits every URL in the live sitemap.xml
//   npm run indexnow -- /services/data-recovery /locations/pattabiram   -> only these paths
//
// The key is public by design: Bing checks it by fetching https://<host>/<key>.txt
import { readdirSync, readFileSync } from "node:fs";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://quantumsystems.store").replace(/\/$/, "");
const host = new URL(SITE).host;

const keyFile = readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file (32 hex chars .txt) found in public/");
const key = readFileSync(`public/${keyFile}`, "utf8").trim();
const keyLocation = `${SITE}/${keyFile}`;

// 1. Make sure the key file is live, otherwise Bing rejects the submission.
const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : "")).catch(() => "");
if (live.trim() !== key) {
  console.error(`Key file not live yet at ${keyLocation}. Push and deploy first, then run again.`);
  process.exit(1);
}

// 2. URLs: from arguments, or everything in the live sitemap.
let urlList = process.argv.slice(2).map((p) => (p.startsWith("http") ? p : `${SITE}${p.startsWith("/") ? p : `/${p}`}`));
if (urlList.length === 0) {
  const xml = await fetch(`${SITE}/sitemap.xml`).then((r) => r.text());
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
if (urlList.length === 0) throw new Error("No URLs to submit.");

// 3. Submit (max 10,000 URLs per request).
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});

const meaning = {
  200: "OK: URLs submitted.",
  202: "Accepted: URLs received; key is being validated.",
  400: "Bad request: check the URL format.",
  403: "Forbidden: key not valid (key file missing or different).",
  422: "Unprocessable: URLs don't belong to the host, or the key doesn't match.",
  429: "Too many requests: try again later.",
};
console.log(`Submitted ${urlList.length} URLs for ${host} → HTTP ${res.status} ${meaning[res.status] ?? (await res.text())}`);
if (res.status >= 400) process.exit(1);
