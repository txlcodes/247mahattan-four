import Image from "next/image";
import {
  Siren,
  Waves,
  Pipette,
  Wrench,
  ShowerHead,
  Building2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  Siren,
  Waves,
  Pipette,
  Wrench,
  ShowerHead,
  Building2,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-em-50/40">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="kicker text-em-600">What We Do</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-slate-ink">
            Full-service plumbing,{" "}
            <span className="text-grad">any hour.</span>
          </h2>
          <p className="mt-5 text-lg text-slate-ink/60">
            From a midnight emergency to a planned commercial job — one Manhattan
            team for every plumbing need.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Wrench;
            return (
              <Reveal
                key={s.title}
                delay={((i % 3) + 1) as 1 | 2 | 3}
                className="group overflow-hidden rounded-2xl bg-white border border-em-100 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-ink/70 to-transparent" />
                  <span className="absolute bottom-3 left-3 grid place-items-center h-11 w-11 rounded-xl bg-grad text-white shadow-md">
                    <Icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl text-slate-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-ink/60">
                    {s.desc}
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-em-600 hover:gap-2.5 transition-all"
                  >
                    Get help now <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
