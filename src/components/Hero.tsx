import Image from "next/image";
import { Phone, Clock, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-slate-ink"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="24/7 Manhattan plumber repairing pipework"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-ink via-slate-ink/92 to-slate-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-ink via-transparent to-slate-ink/50" />
      </div>

      <div className="container-x relative z-10 pt-36 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-em-500/40 bg-em-500/10 px-4 py-1.5 backdrop-blur">
            <span className="h-2.5 w-2.5 rounded-full bg-em-400 animate-pulsedot" />
            <span className="text-sm font-semibold text-em-300">
              {site.hours}
            </span>
          </div>

          <h1 className="mt-6 text-white text-[2.8rem] leading-[1.0] sm:text-6xl lg:text-[4.8rem]">
            Manhattan&apos;s
            <br />
            <span className="text-grad">24/7 emergency</span>
            <br />
            plumbers.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-white/80 leading-relaxed">
            Burst pipe at midnight? Sewer backing up on a Sunday? We pick up and
            show up — around the clock, every day of the year. Drain &amp; sewer
            cleaning and expert repairs for homes, businesses &amp; industrial
            sites across NYC.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href={site.phoneHref}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-grad px-8 py-4 text-base font-bold text-white shadow-[0_16px_40px_-12px_rgba(7,166,110,0.9)] transition-all hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" />
              Call {site.phone}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur transition-all hover:bg-white hover:text-slate-ink"
            >
              Our Services
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {[
              { icon: Clock, label: "Open 24 hours, 365 days" },
              { icon: Zap, label: "Fast Manhattan response" },
              { icon: ShieldCheck, label: "Residential · Commercial · Industrial" },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-2.5 text-white">
                <b.icon className="h-5 w-5 text-em-400" />
                <span className="text-sm font-semibold">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
