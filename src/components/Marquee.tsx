const items = [
  "Open 24 Hours",
  "Emergency Plumbing",
  "Drain Cleaning",
  "Sewer Cleaning",
  "Same-Day Service",
  "Residential · Commercial · Industrial",
  "Serving All of Manhattan",
  "Real People, Any Hour",
];

export default function Marquee() {
  return (
    <div className="bg-grad py-4 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="px-7 text-sm font-bold uppercase tracking-wider text-white">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
          </div>
        ))}
      </div>
    </div>
  );
}
