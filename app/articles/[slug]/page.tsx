import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Article } from "@/content/articles/types";
import { article as a1 } from "@/content/articles/tls-13-hybrid-negotiation-traps";
import { article as a2 } from "@/content/articles/x25519mlkem768-silent-classical-fallback";
import { article as a3 } from "@/content/articles/pqc-mtu-fragmentation-limits";
import { article as a4 } from "@/content/articles/cryptographic-algorithm-retirement-policy";
import { article as a5 } from "@/content/articles/pqc-migration-readiness-tool";
import { article as a6 } from "@/content/articles/cyclonedx-cbom-generator-compliance";
import { article as a7 } from "@/content/articles/practical-pqc-migration-architecture";
import { article as a8 } from "@/content/articles/nist-fips-203-ml-kem-migration";
import { article as a9 } from "@/content/articles/fips-204-ml-dsa-pki-migration";
import { article as a10 } from "@/content/articles/post-quantum-cryptography-inventory-gaps";
import { article as a11 } from "@/content/articles/self-hosted-hybrid-tls-nginx-apache";

const articles: Article[] = [a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11];
const bySlug = new Map(articles.map((article) => [article.slug, article]));

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = bySlug.get(slug);
  if (!article) return {};
  const canonical = `https://www.ajaysalunkhe.com/articles/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.title,
      description: article.description,
      siteName: "Ajay Salunkhe",
      images: [{ url: "https://www.ajaysalunkhe.com/pqc-social-card.png", width: 1200, height: 630, alt: "Practical PQC migration architecture notes" }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: ["https://www.ajaysalunkhe.com/pqc-social-card.png"] },
  };
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = bySlug.get(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
      <header className="mb-12 max-w-4xl">
        <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          <Link href="/articles" className="hover:underline">Articles</Link><span className="text-slate-300">/</span><span>{article.category}</span><span className="text-slate-400">· {article.readingTime}</span>
        </div>
        <h1 className="mb-6 text-4xl font-semibold leading-[1.12] tracking-tight text-dark md:text-6xl">{article.title}</h1>
        <p className="mb-6 text-xl leading-relaxed text-slate-600 md:text-2xl">{article.summary}</p>
        <div className="flex flex-wrap gap-2 text-xs">
          {article.evidence.map((tag) => <span key={tag} className="rounded-full border border-border bg-white px-3 py-1.5 text-slate-600">{tag}</span>)}
          <span className="rounded-full border border-border bg-white px-3 py-1.5 text-slate-600">Independent lab note</span>
        </div>
        <p className="mt-7 text-sm text-slate-500">Ajay Salunkhe · Independent System Architect · Lab and protocol analysis</p>
      </header>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0 space-y-10">
          {article.sections.map((section, index) => (
            <section key={section.heading} className="border-t border-border pt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-primary">Section {String(index + 1).padStart(2,"0")}</p>
              <h2 className="mb-5 text-2xl font-semibold tracking-tight text-dark md:text-3xl">{section.heading}</h2>
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                {section.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
              </div>
              {section.bullets && <ul className="mt-5 list-disc space-y-2 pl-6 text-[15px] leading-7 text-slate-600">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              {section.code && <pre className="mt-5 overflow-x-auto rounded-xl border border-[#29434D] bg-[#10232D] p-4 text-[12px] leading-6 text-[#E7F0F2] md:text-[13px]"><code>{section.code}</code></pre>}
            </section>
          ))}
          <section className="border-t border-border pt-8">
            <h2 className="mb-4 text-2xl font-semibold text-dark">Related site work</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-primary">
              <Link href="/tools" className="hover:underline">Tools →</Link>
              <Link href="/pqc-migration" className="hover:underline">PQC migration →</Link>
              <Link href="/projects" className="hover:underline">Projects →</Link>
              <Link href="/work" className="hover:underline">Work →</Link>
            </div>
          </section>
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-xl border border-border bg-white p-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Article notes</p>
            <p className="text-sm leading-6 text-slate-600">Evidence is scoped. A protocol offer, software capability, or configuration setting is not the same as an observed negotiated result.</p>
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Evidence labels</p>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-500">
                <li>[Measured] Direct observation or controlled result</li>
                <li>[Specification-Derived] Standard-defined behavior or size</li>
                <li>[Illustrative] Example, template, or unexecuted command</li>
              </ul>
            </div>
            <Link href="/articles" className="mt-6 inline-flex text-sm font-semibold text-primary hover:underline">Back to all articles →</Link>
          </div>
        </aside>
      </div>
    </article>
  );
}