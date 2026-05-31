import Image from "next/image";
import {
  Clock,
  Zap,
  Layers,
  ShieldCheck,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { reasons, site } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = { Clock, Zap, Layers, ShieldCheck };

export default function Why() {
  return (
    <section id="why" className="py-24 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
            <Image
              src="/images/sewer.jpg"
              alt="Manhattan sewer and pipe system serviced by 24/7 Manhattan Plumbing"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 sm:right-8 rounded-2xl bg-slate-ink px-7 py-5 text-white shadow-card border-l-4 border-em-400">
            <div className="text-3xl font-extrabold leading-none font-display text-grad">
              24/7
            </div>
            <div className="text-xs font-semibold mt-1 uppercase tracking-wide text-white/70">
              365 days a year
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="kicker text-em-600">Why Choose Us</p>
            <h2 className="mt-3 text-4xl sm:text-5xl text-slate-ink">
              When it can&apos;t wait,{" "}
              <span className="text-grad">we answer.</span>
            </h2>
            <p className="mt-5 text-lg text-slate-ink/65 leading-relaxed">
              Plumbing emergencies don&apos;t keep business hours — and neither do
              we. Here&apos;s why New Yorkers trust 24/7 Manhattan Plumbing NYC.
            </p>
          </Reveal>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {reasons.map((r, i) => {
              const Icon = icons[r.icon] ?? Clock;
              return (
                <Reveal
                  key={r.title}
                  delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
                  className="rounded-2xl border border-em-100 bg-em-50/40 p-5 transition-colors hover:border-em-300"
                >
                  <span className="grid place-items-center h-11 w-11 rounded-xl bg-grad text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg text-slate-ink">{r.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-slate-ink/60">
                    {r.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-8" delay={2}>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-slate-ink px-7 py-3.5 font-bold text-white transition-all hover:bg-em-700 hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" /> Call {site.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
