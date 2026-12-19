"use client";

import Link from "next/link";
import { useState } from "react";

export default function ShraddhaWelcomePage() {
  const [entered, setEntered] = useState(false);

  return (
    <main className="min-h-screen bg-[#f5f7f8] text-[#17232d]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-7 sm:px-10">
        <header className="flex items-center justify-between border-b border-[#dce3e6] pb-5">
          <Link href="/" className="text-xs font-semibold tracking-[0.24em] text-[#52636d]">
            AJAY SALUNKHE <span className="text-[#0b806d]">/</span>
          </Link>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#71818a]">A personal note</span>
        </header>

        <section className="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#cbded9] bg-white px-4 py-2 text-xs font-medium tracking-wide text-[#176d60]">
              <span className="h-2 w-2 rounded-full bg-[#16977f]" />
              A warm welcome
            </p>
            <p className="mb-4 text-sm font-medium tracking-[0.18em] text-[#71818a]">HELLO, SHRADDHA</p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
              Your perspective<br />
              <span className="text-[#0b806d]">matters.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#586a74]">
              Thank you for taking the time to explore my website. I’m glad to have your
              honest eyes on it. Please feel free to look around and share anything that
              feels unclear, inconsistent, or could be better.
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#71818a]">
              No special checklist and no pressure — your independent observations are
              exactly what make a review valuable.
            </p>
            <button
              type="button"
              onClick={() => setEntered(true)}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#142b35] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#0b806d]"
            >
              {entered ? "Thank you, enjoy exploring" : "Let’s begin"}
              <span aria-hidden="true">↗</span>
            </button>
            {entered && (
              <p className="mt-4 text-sm text-[#0b806d]" role="status">
                You’re all set. Thank you for your time, Shraddha.
              </p>
            )}
          </div>

          <aside className="relative">
            <div className="absolute -inset-4 rounded-[2rem] border border-[#d8e2e4]" />
            <div className="relative overflow-hidden rounded-[1.6rem] bg-[#142b35] p-8 text-white shadow-[0_24px_70px_rgba(20,43,53,0.16)] sm:p-11">
              <div className="flex items-center justify-between">
                <span className="text-[10px] tracking-[0.28em] text-[#a9c4c0]">A NOTE OF APPRECIATION</span>
                <span className="text-2xl text-[#7bc6b5]">✳</span>
              </div>
              <div className="my-16">
                <p className="font-serif text-4xl leading-tight sm:text-5xl">Good work gets better with honest feedback.</p>
                <div className="mt-8 h-px w-16 bg-[#7bc6b5]" />
                <p className="mt-6 text-sm leading-7 text-[#c1d0d3]">
                  Explore freely. Notice the details. Tell me what you really think.
                </p>
              </div>
              <div className="flex items-end justify-between border-t border-white/15 pt-5">
                <div>
                  <p className="text-sm font-semibold">With thanks,</p>
                  <p className="mt-1 text-sm text-[#a9c4c0]">Ajay Salunkhe</p>
                </div>
                <span className="text-xs tracking-[0.2em] text-[#a9c4c0]">2026</span>
              </div>
            </div>
          </aside>
        </section>

        <footer className="flex flex-col gap-2 border-t border-[#dce3e6] py-5 text-xs text-[#829099] sm:flex-row sm:items-center sm:justify-between">
          <span>Independent thoughts. Better ideas. Better work.</span>
          <Link href="/" className="font-medium text-[#0b806d] hover:underline">Back to the website ↗</Link>
        </footer>
      </div>
    </main>
  );
}
