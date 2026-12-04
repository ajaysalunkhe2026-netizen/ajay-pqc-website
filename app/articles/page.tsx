import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Articles | Ajay Salunkhe",
  description: "Long-form technical articles on TLS 1.3, post-quantum cryptography migration, protocol measurement, cryptographic inventory, and system architecture.",
  alternates: { canonical: "/articles" },
  openGraph: {
    title: "Articles | Ajay Salunkhe",
    description: "Long-form technical references grounded in protocol specifications, lab evidence, and operational constraints.",
    url: "https://www.ajaysalunkhe.com/articles",
  },
};

const articles = [
  {
    href: "/articles/tls-13-session-resumption-pqc-measurement",
    category: "TLS 1.3 · PQC migration · Protocol analysis",
    title: "TLS 1.3 Session Resumption in PQC Migration",
    summary:
      "How to distinguish PSK reuse from a fresh hybrid key exchange. Covers psk_dhe_ke, psk_ke, X25519MLKEM768 (0x11EC), ticket-key risk, wire size, packet verification, and production telemetry.",
    date: "4 December 2026",
    read: "Technical reference",
  },
];

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
      <header className="mb-14 max-w-4xl">
        <p className="mb-4 text-sm font-medium text-primary">Articles · Technical references</p>
        <h1 className="mb-6 text-4xl font-semibold tracking-tight text-dark md:text-6xl">Articles</h1>
        <p className="text-xl leading-relaxed text-slate-600 md:text-2xl">
          Long-form engineering references on cryptographic migration, protocol behavior, measurement, and operational constraints.
        </p>
        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-500">
          Written from an independent lab and system-architecture perspective. Claims are separated into measured evidence, specification-derived behavior, and operational guidance.
        </p>
      </header>

      <section aria-label="Published articles" className="max-w-5xl">
        {articles.map((article) => (
          <article key={article.href} className="group grid gap-6 border-t border-border py-8 md:grid-cols-[1fr_190px] md:gap-12">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">{article.category}</p>
              <h2 className="mb-4 text-2xl font-semibold leading-tight tracking-tight text-dark md:text-3xl">
                <Link href={article.href} className="transition group-hover:text-primary">{article.title}</Link>
              </h2>
              <p className="max-w-3xl text-base leading-7 text-slate-600">{article.summary}</p>
              <Link href={article.href} className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline">Read article <span aria-hidden="true" className="ml-2">→</span></Link>
            </div>
            <div className="flex flex-row items-start gap-3 text-sm text-slate-500 md:flex-col md:gap-2 md:pt-1">
              <span>{article.date}</span><span className="hidden md:block text-slate-300">·</span><span>{article.read}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-12 max-w-5xl border-t border-border pt-8">
        <p className="text-sm leading-7 text-slate-500">The distinction is deliberate: a configuration is not a negotiated result, and a negotiated result is not a complete migration assessment. Each article identifies what the available evidence can and cannot establish.</p>
        <Link href="/insights" className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline">Browse shorter lab notes and insights →</Link>
      </section>
    </div>
  );
}
