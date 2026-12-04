import type { MetadataRoute } from "next";

const base = "https://www.ajaysalunkhe.com";
const insights = [
  "/insights",
  "/insights/label-is-not-measurement",
  "/insights/session-resumption-hybrid",
  "/insights/x25519-vs-x25519mlkem768-overhead",
  "/insights/clienthello-serverhello-size",
  "/insights/certificate-chain-size-track-b",
  "/insights/fragmentation-mtu-packet-behavior",
  "/insights/latency-network-conditions",
  "/insights/track-a-track-b",
  "/insights/inventory-owners-unknowns",
  "/insights/silent-classical-fallback",
  "/insights/wire-size-effects",
  "/insights/pqc-migration-system-map",
];
const articles = [
  "/articles",
  "/articles/tls-13-session-resumption-pqc-measurement",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/approach", "/work", "/projects", "/contact", ...insights, ...articles].map((path) => ({
    url: base + path,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/articles/") ? 0.85 : path.startsWith("/insights/") ? 0.7 : 0.6,
  }));
}
