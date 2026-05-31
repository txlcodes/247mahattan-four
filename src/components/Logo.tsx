import { Droplet } from "lucide-react";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative grid place-items-center h-10 w-10 rounded-xl bg-grad shadow-md">
        <Droplet className="h-5 w-5 text-white fill-white/30" />
        <span className="absolute -bottom-1 -right-1 grid place-items-center rounded-md bg-slate-ink px-1 text-[9px] font-extrabold leading-none text-em-400 ring-2 ring-white">
          24/7
        </span>
      </span>
      <span className="leading-none">
        <span
          className={`block font-display font-extrabold text-[15px] tracking-tight ${
            light ? "text-white" : "text-slate-ink"
          }`}
        >
          MANHATTAN
        </span>
        <span className="block font-display font-bold text-[11px] tracking-[0.18em] text-em-500">
          PLUMBING NYC
        </span>
      </span>
    </span>
  );
}
