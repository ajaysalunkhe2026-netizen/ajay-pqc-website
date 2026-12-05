import type { Metadata } from "next";
import Link from "next/link";
import { ArticlesIndex } from "@/components/articles/ArticlesIndex";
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
export const metadata: Metadata = {
 title:"Articles | Practical PQC Migration Architecture",
 description:"Eleven technical references on TLS 1.3 hybrid negotiation, self-hosted TLS, PQC wire measurement, ML-KEM, ML-DSA, PKI migration, cryptographic inventory, and CBOM evidence.",
 alternates:{canonical:"/articles"},
 openGraph:{title:"Articles | Ajay Salunkhe",description:"Independent technical references grounded in specifications, measurement, and operational constraints.",url:"https://www.ajaysalunkhe.com/articles",siteName:"Ajay Salunkhe",type:"website",images:[{url:"https://www.ajaysalunkhe.com/pqc-social-card.png",width:1200,height:630,alt:"Practical PQC migration architecture notes"}]},
};
export default function ArticlesPage() {
 return <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
  <header className="mb-12 max-w-4xl">
   <p className="mb-4 text-sm font-medium text-primary">Articles · Technical references</p>
   <h1 className="mb-6 text-4xl font-semibold tracking-tight text-dark md:text-6xl">Engineering notes, with evidence.</h1>
   <p className="text-xl leading-relaxed text-slate-600 md:text-2xl">Long-form technical references on post-quantum migration, protocol behavior, cryptographic inventory, PKI, and operational constraints.</p>
   <p className="mt-5 max-w-3xl text-base leading-7 text-slate-500">Independent lab and system-architecture perspective. Findings are separated into measured observations, specification-derived facts, and illustrative examples. Capability ≠ Config ≠ Selected Group. A label is not a measurement.</p>
   <div className="mt-7 flex flex-wrap gap-3 text-xs text-slate-500"><span className="rounded-full border border-border bg-white px-3 py-2">11 technical references</span><span className="rounded-full border border-border bg-white px-3 py-2">Track A · Key agreement</span><span className="rounded-full border border-border bg-white px-3 py-2">Track B · PKI & signatures</span></div>
  </header>
  <ArticlesIndex articles={articles}/>
  <section className="mt-14 border-t border-border pt-8">
   <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary">Earlier technical reference</p>
   <h2 className="mb-3 text-xl font-semibold text-dark">TLS 1.3 Session Resumption in PQC Migration</h2>
   <p className="max-w-3xl text-sm leading-6 text-slate-600">The existing detailed reference on PSK resumption, psk_dhe_ke versus psk_ke, and evidence for a fresh hybrid key exchange remains available.</p>
   <Link href="/articles/tls-13-session-resumption-pqc-measurement" className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline">Read existing session-resumption article →</Link>
  </section>
  <section className="mt-10 max-w-4xl border-t border-border pt-8">
   <p className="text-sm leading-7 text-slate-500">Track A and Track B have separate migration clocks. Each article identifies what the available evidence can and cannot establish, and links technical findings to system ownership and operational decisions.</p>
  </section>
 </div>;
}