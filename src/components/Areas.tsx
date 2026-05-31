import Image from "next/image";
import { MapPin, Navigation } from "lucide-react";
import { areas, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Areas() {
  return (
    <section id="areas" className="py-24 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <p className="kicker text-em-600">Where We Work</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-slate-ink">
            All across <span className="text-grad">Manhattan.</span>
          </h2>
          <p className="mt-5 text-lg text-slate-ink/65 max-w-lg">
            Based at 3441 Broadway in Harlem, we reach every corner of Manhattan
            fast — 24 hours a day.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {areas.map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1.5 rounded-full border border-em-100 bg-em-50/50 px-4 py-2 text-sm font-semibold text-slate-ink transition-colors hover:border-em-400 hover:text-em-700"
              >
                <MapPin className="h-3.5 w-3.5 text-em-500" />
                {a}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-em-100 bg-em-50/40 p-5">
            <div className="flex-1">
              <div className="text-xs font-semibold uppercase tracking-wide text-em-600">
                Our Location
              </div>
              <div className="mt-1 font-bold text-slate-ink">{site.address}</div>
            </div>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-grad px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              <Navigation className="h-4 w-4" /> Get Directions
            </a>
          </div>
        </Reveal>

        <Reveal className="relative" delay={1}>
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-card">
            <Image
              src="/images/manhattan.jpg"
              alt="Manhattan skyline — 24/7 Manhattan Plumbing service area"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-ink/60 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-5 py-4">
              <span className="grid place-items-center h-11 w-11 rounded-full bg-grad text-white shrink-0">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="font-bold text-slate-ink">{site.name}</div>
                <div className="text-sm text-slate-ink/60">{site.hours}</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
