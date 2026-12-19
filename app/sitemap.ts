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
  "/articles/tls-13-hybrid-negotiation-traps",
  "/articles/x25519mlkem768-silent-classical-fallback",
  "/articles/pqc-mtu-fragmentation-limits",
  "/articles/cryptographic-algorithm-retirement-policy",
  "/articles/pqc-migration-readiness-tool",
  "/articles/cyclonedx-cbom-generator-compliance",
  "/articles/practical-pqc-migration-architecture",
  "/articles/nist-fips-203-ml-kem-migration",
  "/articles/fips-204-ml-dsa-pki-migration",
  "/articles/post-quantum-cryptography-inventory-gaps",
  "/articles/self-hosted-hybrid-tls-nginx-apache",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/approach", "/work", "/projects", "/contact", "/tools", "/tools/pqc-readiness-tool", "/framework", "/contribute", "/pqc-migration", "/insights/tls13-hybrid-kex-measurement", ...insights, ...articles].filter((path, index, all) => all.indexOf(path) === index).map((path) => ({
    url: base + path,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/articles/") ? 0.85 : path.startsWith("/insights/") ? 0.7 : 0.6,
  }));
}