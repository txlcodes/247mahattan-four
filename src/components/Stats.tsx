import { stats } from "@/lib/site";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="bg-grad-deep py-14">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:divide-x divide-white/10">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
            className="text-center"
          >
            <div className="text-4xl sm:text-5xl font-extrabold font-display text-grad">
              {s.value}
            </div>
            <div className="mt-2 text-sm font-semibold uppercase tracking-wide text-white/60">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
