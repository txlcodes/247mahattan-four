"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";
import Reveal from "./Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-em-50/40">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <p className="kicker text-em-600">Good to Know</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-slate-ink">
            Frequently asked <span className="text-grad">questions.</span>
          </h2>
        </Reveal>

        <Reveal className="mt-12 space-y-3" delay={1}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-2xl border bg-white overflow-hidden transition-colors ${
                  isOpen ? "border-em-400 shadow-soft" : "border-em-100"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-bold text-slate-ink">{f.q}</span>
                  <span
                    className={`grid place-items-center h-8 w-8 shrink-0 rounded-full transition-all ${
                      isOpen ? "bg-grad text-white rotate-45" : "bg-em-50 text-em-600"
                    }`}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-relaxed text-slate-ink/65">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
