"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X, Clock } from "lucide-react";
import { nav, site } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Utility bar */}
      <div className="hidden md:block bg-slate-ink text-white/80 text-[13px]">
        <div className="container-x flex items-center justify-between h-9">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-em-400 animate-pulsedot" />
            <span className="font-semibold text-em-300">{site.hours}</span>
          </div>
          <div className="flex items-center gap-5">
            <span>{site.address}</span>
            <span className="h-3 w-px bg-white/20" />
            <a href={`mailto:${site.email}`} className="hover:text-em-300 transition-colors">
              {site.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur shadow-[0_2px_20px_-8px_rgba(12,24,34,0.25)] py-2"
            : "bg-white py-3"
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <a href="#top" className="shrink-0">
            <Logo />
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] font-semibold text-slate-ink/80 hover:text-em-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden sm:flex items-center gap-2 font-bold text-slate-ink hover:text-em-600 transition-colors"
            >
              <span className="grid place-items-center h-9 w-9 rounded-full bg-grad text-white">
                <Phone className="h-4 w-4" />
              </span>
              {site.phone}
            </a>
            <a
              href={site.phoneHref}
              className="hidden md:inline-flex items-center rounded-full bg-grad px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(7,166,110,0.9)] transition-all hover:-translate-y-0.5"
            >
              Call 24/7
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid place-items-center h-10 w-10 text-slate-ink"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-white transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container-x flex flex-col pt-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-slate-ink text-lg font-semibold py-3.5 border-b border-slate-ink/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-grad px-6 py-4 text-base font-bold text-white"
          >
            <Phone className="h-5 w-5" /> Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
