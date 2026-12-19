"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

function AlgorithmPathMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 44 44" className="h-10 w-10 shrink-0" fill="none">
      <rect x="1" y="1" width="42" height="42" rx="11" fill="#10232D" />
      <path d="M8 31V12H17V25H25V8H34V31" stroke="#55D9C4" strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M8 12L17 21H25L34 12" stroke="#55D9C4" strokeOpacity=".48" strokeWidth="1.2" strokeLinecap="square" strokeLinejoin="miter" />
      <circle cx="8" cy="12" r="2" fill="#55D9C4" /><circle cx="25" cy="8" r="2" fill="#55D9C4" /><circle cx="34" cy="31" r="2" fill="#55D9C4" />
    </svg>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { href: "/welcome-shraddha", label: "Welcome Shraddha", contribute: true },
    { href: "/work", label: "Work" },
    { href: "/projects", label: "Projects", active: true },
    { href: "/approach", label: "Approach" },
    { href: "/insights", label: "Insights" },
    { href: "/articles", label: "Articles" },
    { href: "/about", label: "About" },
    { href: "/framework", label: "Framework" },
    { href: "/tools", label: "Tools" },
    { href: "/pqc-migration", label: "PQC Hub", blue: true },
    { href: "/contribute", label: "Contribute", contribute: true },
  ];
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-md">
      <div className="w-full max-w-[1600px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setIsOpen(false)} aria-label="Ajay Salunkhe — home">
          <AlgorithmPathMark />
          <span className="flex flex-col justify-center leading-none">
            <span className="font-bold tracking-[0.075em] text-dark text-[14px] sm:text-[15px]">AJAY SALUNKHE</span>
            <span className="mt-1.5 text-[9px] sm:text-[10px] font-semibold tracking-[0.19em] text-muted">SYSTEM ARCHITECT</span>
          </span>
        </Link>
        <div className="hidden xl:flex items-center gap-5 text-[14px] text-muted">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={link.contribute ? "text-primary font-semibold hover:text-primary-hover transition" : link.active ? "text-primary font-semibold hover:text-primary-hover transition" : link.blue ? "text-blue-600 font-semibold hover:text-blue-800 transition" : "hover:text-dark transition"}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="hidden md:flex xl:hidden items-center gap-3 text-[12px] text-muted">
          <Link href="/approach" className="hover:text-dark">Approach</Link>
          <Link href="/insights" className="hover:text-dark">Insights</Link>
          <Link href="/articles" className="text-primary font-semibold">Articles</Link>
          <Link href="/about" className="hover:text-dark">About</Link>
          <Link href="/framework" className="hover:text-dark">Framework</Link>
          <Link href="/tools" className="hover:text-dark">Tools</Link>
          <Link href="/pqc-migration" className="text-blue-600 font-semibold">PQC Hub</Link>
          <Link href="/contribute" className="text-primary font-semibold">Contribute</Link>
        </div>
        <Link href="/welcome-shraddha" className="ml-auto mr-2 inline-flex shrink-0 items-center rounded-lg border border-[#b9d8d1] bg-[#eff8f5] px-3 py-2 text-[11px] sm:text-xs font-semibold text-[#176d60] hover:bg-[#dff1eb] transition"><span className="sm:hidden">Welcome</span><span className="hidden sm:inline">Welcome Shraddha</span></Link>
        <Link href="/contact" className="hidden sm:inline-flex px-5 py-2.5 rounded-lg bg-primary text-white text-[15px] font-medium hover:bg-primary-hover transition">Get in Touch</Link>
        <button className="md:hidden p-2 text-dark" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="px-5 py-4 space-y-4 text-[15px]">
            {links.map((link) => <Link key={link.href} href={link.href} className={link.contribute ? "block text-primary font-semibold" : link.href === "/articles" ? "block text-primary font-semibold" : "block text-muted hover:text-dark transition"} onClick={() => setIsOpen(false)}>{link.label}</Link>)}
            <Link href="/contact" className="inline-flex mt-2 px-5 py-2.5 rounded-lg bg-primary text-white text-[15px] font-medium" onClick={() => setIsOpen(false)}>Get in Touch</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
