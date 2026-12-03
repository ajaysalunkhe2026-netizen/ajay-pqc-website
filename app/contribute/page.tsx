import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Bug, Code2, FlaskConical, GitPullRequest, Search, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Contribute to SUSTUM",
  description: "Help improve SUSTUM PQC Checker through reproducible tests, protocol research, documentation, code, and careful review.",
  alternates: { canonical: "/contribute" },
  openGraph: {
    title: "Contribute to SUSTUM | Ajay Salunkhe",
    description: "A practical, evidence-led open-source effort for post-quantum cryptography migration.",
    url: "https://www.ajaysalunkhe.com/contribute",
  },
};

const repo = "https://github.com/ajaysalunkhe2026-netizen/SUSTUM-PQC-Checker";
const demo = "https://sustum-pqc-checker.vercel.app";
const issueGroups = [
  { number: 9, title: "Contributor documentation", type: "Documentation" },
  { number: 10, title: "Regression corpus improvements", type: "Testing" },
  { number: 11, title: "Scanner coverage and evidence", type: "Research" },
  { number: 12, title: "CBOM candidate validation", type: "Validation" },
  { number: 13, title: "Browser workflow improvements", type: "Frontend" },
  { number: 14, title: "CLI and developer experience", type: "Engineering" },
  { number: 15, title: "Security and threat-model review", type: "Security review" },
];

const contributionAreas = [
  { icon: FlaskConical, title: "Reproducible testing", body: "Add test cases with clear inputs, expected outcomes, and evidence. Help distinguish measured behaviour from assumptions." },
  { icon: Search, title: "Protocol research", body: "Review TLS, certificate, signature, and PQC migration behaviour against primary specifications and real implementations." },
  { icon: Code2, title: "Engineering", body: "Improve scanner logic, CLI workflows, browser experience, maintainability, and automated tests." },
  { icon: BookOpen, title: "Documentation", body: "Make setup, limitations, methodology, and evidence boundaries easier for other engineers to understand." },
  { icon: ShieldCheck, title: "Security review", body: "Review threat assumptions, input handling, dependency risks, and safe handling of test data." },
  { icon: Users, title: "Technical review", body: "Challenge claims, reproduce findings, report gaps, and suggest focused improvements." },
];

export default function ContributePage() {
  return (
    <div className="mx-auto max-w-[1240px] px-5 md:px-8 py-14 md:py-20">
      <section className="relative overflow-hidden rounded-3xl bg-[#10232D] px-7 py-12 md:px-14 md:py-16 text-white">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-teal-300/20" />
        <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-teal-300/20" />
        <p className="text-sm font-semibold tracking-[0.18em] uppercase text-teal-300">Open-source · Research · Engineering</p>
        <h1 className="mt-5 max-w-3xl text-4xl md:text-6xl font-semibold tracking-tight leading-[1.08]">Build better PQC migration evidence with us.</h1>
        <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-slate-300">SUSTUM is an independent lab-oriented project exploring practical post-quantum cryptography migration. We welcome engineers, security researchers, protocol specialists, testers, and technical writers who value reproducible evidence over big claims.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-teal-300 px-5 py-3 text-sm font-semibold text-[#10232D] hover:bg-teal-200 transition">Explore GitHub <ArrowUpRight size={16} /></a>
          <a href={demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition">Open live demo <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="mt-16">
        <div className="max-w-2xl"><p className="text-sm font-semibold tracking-widest uppercase text-primary">Where you can help</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-dark">Contributions grounded in evidence.</h2><p className="mt-4 leading-relaxed text-muted">The most useful contributions make behaviour easier to reproduce, claims easier to verify, and limitations harder to overlook.</p></div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contributionAreas.map(({ icon: Icon, title, body }) => <article key={title} className="rounded-2xl border border-border bg-white p-6"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-primary"><Icon size={21} /></div><h3 className="mt-5 text-lg font-semibold text-dark">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{body}</p></article>)}
        </div>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-2xl border border-border bg-white p-7 md:p-8">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary">First contribution</p>
          <h2 className="mt-3 text-2xl font-semibold text-dark">Pick a focused issue.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">Start with an existing issue, read its acceptance criteria, and discuss your proposed approach before making a broad change.</p>
          <div className="mt-6 space-y-3">
            {issueGroups.map((issue) => <a key={issue.number} href={`${repo}/issues/${issue.number}`} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 rounded-xl border border-border p-4 hover:border-primary/50 hover:bg-teal-50/40 transition"><div><span className="text-xs font-semibold text-primary">#{issue.number} · {issue.type}</span><h3 className="mt-1 text-sm font-semibold text-dark">{issue.title}</h3></div><ArrowUpRight size={17} className="shrink-0 text-muted group-hover:text-primary" /></a>)}
          </div>
          <a href={`${repo}/issues`} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover">Browse all issues <ArrowUpRight size={16} /></a>
        </div>
        <div className="space-y-5">
          <div className="rounded-2xl border border-border bg-white p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-dark"><GitPullRequest size={21} /></div>
            <h2 className="mt-5 text-xl font-semibold text-dark">How to contribute</h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted list-decimal pl-5">
              <li>Read the repository README, contribution guide, and feature status.</li>
              <li>Choose an issue or open a discussion describing the problem and evidence.</li>
              <li>Keep changes focused; add or update tests where applicable.</li>
              <li>Open a pull request with reproduction steps, test results, and known limitations.</li>
            </ol>
            <a href={`${repo}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">Read contribution guide <ArrowUpRight size={16} /></a>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-7">
            <h2 className="text-lg font-semibold text-amber-950">Know the current boundaries</h2>
            <p className="mt-3 text-sm leading-relaxed text-amber-900/80">SUSTUM is a lab prototype, not a production security certification or proof that a system is quantum-safe. Scanner findings are heuristic and need human review; no finding does not prove that cryptography is absent. Do not submit secrets, sensitive source code, or production data.</p>
          </div>
        </div>
      </section>

      <section className="mt-16 rounded-2xl bg-slate-100 px-7 py-10 md:px-10 md:py-12 text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-primary">Start a conversation</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-dark">Have a finding, test case, or idea?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted leading-relaxed">Open a GitHub issue with enough detail for someone else to reproduce it. Clear evidence and honest limitations are more valuable than sweeping claims.</p>
        <a href={`${repo}/issues/new/choose`} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition">Contribute on GitHub <ArrowUpRight size={16} /></a>
      </section>
    </div>
  );
}
