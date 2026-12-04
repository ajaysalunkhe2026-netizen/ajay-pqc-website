"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Article } from "@/content/articles/types";
const categories = ["All","Protocol Evidence","PKI & Signatures","Inventory & CBOM","Lab Tools"] as const;
export function ArticlesIndex({ articles }: { articles: Article[] }) {
 const [active,setActive] = useState<(typeof categories)[number]>("All");
 const visible = useMemo(() => active === "All" ? articles : articles.filter((article) => article.category === active),[active,articles]);
 return (
  <div>
   <div className="mb-8 flex gap-2 overflow-x-auto pb-2" aria-label="Filter articles by category">
    {categories.map((category) => <button key={category} type="button" aria-pressed={active===category} onClick={() => setActive(category)} className={active===category ? "shrink-0 rounded-full border border-primary bg-primary px-4 py-2 text-sm font-semibold text-white" : "shrink-0 rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:border-primary/50 hover:text-primary"}>{category}</button>)}
   </div>
   <p className="mb-4 text-sm text-slate-500" aria-live="polite">Showing {visible.length} of {articles.length} technical references</p>
   <section aria-label="Published technical articles" className="grid gap-4 md:grid-cols-2">
    {visible.map((article,index) => <article key={article.slug} className="group flex min-w-0 flex-col rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md md:p-7">
      <div className="mb-5 flex items-center justify-between gap-3">
       <span className="font-mono text-xs text-primary">{String(index+1).padStart(2,"0")}</span>
       <span className="rounded-full border border-border px-3 py-1 text-[11px] font-medium text-slate-500">{article.category}</span>
      </div>
      <h2 className="mb-3 text-xl font-semibold leading-snug tracking-tight text-dark group-hover:text-primary md:text-2xl"><Link href={`/articles/${article.slug}`}>{article.title}</Link></h2>
      <p className="mb-5 line-clamp-2 text-sm leading-6 text-slate-600">{article.summary}</p>
      <div className="mt-auto border-t border-border pt-4">
       <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500"><span>{article.readingTime}</span><span>{article.evidence.join(" · ")}</span></div>
       <Link href={`/articles/${article.slug}`} className="text-sm font-semibold text-primary hover:underline">Read technical reference →</Link>
      </div>
     </article>)}
   </section>
  </div>
 );
}