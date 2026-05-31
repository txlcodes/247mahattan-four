import { steps } from "@/lib/site";
import Reveal from "./Reveal";

export default function Steps() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="kicker text-em-600">How It Works</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-slate-ink">
            Help in <span className="text-grad">four steps.</span>
          </h2>
          <p className="mt-5 text-lg text-slate-ink/60">
            Fast, clear and stress-free — from your call to the fix.
          </p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((p, i) => (
            <Reveal
              key={p.step}
              delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
              className="relative rounded-2xl border border-em-100 bg-em-50/40 p-7 transition-all hover:bg-white hover:shadow-card hover:-translate-y-1"
            >
              <span className="grid place-items-center h-12 w-12 rounded-full bg-grad text-white font-extrabold font-display">
                {p.step}
              </span>
              <h3 className="mt-4 text-xl text-slate-ink">{p.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-ink/60">
                {p.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
