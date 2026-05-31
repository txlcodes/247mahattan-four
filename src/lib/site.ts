export const site = {
  name: "24/7 Manhattan Plumbing NYC",
  phone: "(646) 543-5763",
  phoneHref: "tel:+16465435763",
  email: "contact@247manhattanplumbingnyc.com",
  address: "3441 Broadway, New York, NY 10031",
  mapsHref: "https://maps.google.com/?q=3441+Broadway+New+York+NY+10031",
  hours: "Open 24 Hours · 7 Days a Week",
  tagline: "Emergency plumbers open around the clock",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Areas", href: "#areas" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export type Service = {
  title: string;
  desc: string;
  icon: string;
  img: string;
};

export const services: Service[] = [
  {
    title: "Emergency Plumbing",
    desc: "Burst pipes, floods and major leaks handled any hour of any day — we're open 24/7, 365.",
    icon: "Siren",
    img: "/images/hero.jpg",
  },
  {
    title: "Drain Cleaning",
    desc: "Clogged sinks, tubs, toilets and floor drains cleared fast with professional equipment.",
    icon: "Waves",
    img: "/images/drain.jpg",
  },
  {
    title: "Sewer Cleaning",
    desc: "Main sewer line blockages located and cleared — including camera inspection and hydro-jetting.",
    icon: "Pipette",
    img: "/images/sewer.jpg",
  },
  {
    title: "Plumbing Repairs",
    desc: "Pipes, water heaters, valves and fixtures repaired right the first time, to code.",
    icon: "Wrench",
    img: "/images/pipes.jpg",
  },
  {
    title: "Fixtures & Remodels",
    desc: "Faucets, sinks, toilets and full kitchen & bath plumbing — clean, lasting installations.",
    icon: "ShowerHead",
    img: "/images/bathroom.jpg",
  },
  {
    title: "Commercial & Industrial",
    desc: "Reliable plumbing for offices, restaurants, buildings and industrial sites across NYC.",
    icon: "Building2",
    img: "/images/commercial.jpg",
  },
];

export const reasons = [
  {
    title: "Truly Open 24/7",
    desc: "Not an answering machine — real around-the-clock service, 24 hours a day, 7 days a week, 365 days a year.",
    icon: "Clock",
  },
  {
    title: "Fast Manhattan Response",
    desc: "Centrally based in Midtown and Harlem, we reach you quickly anywhere in Manhattan and beyond.",
    icon: "Zap",
  },
  {
    title: "Residential to Industrial",
    desc: "From a single clogged drain to a full commercial system — no job is outside our expertise.",
    icon: "Layers",
  },
  {
    title: "Upfront & Professional",
    desc: "Clear pricing, clean work and respectful technicians who get the job done right the first time.",
    icon: "ShieldCheck",
  },
];

export const stats = [
  { value: "24/7", label: "Always Open" },
  { value: "365", label: "Days a Year" },
  { value: "<60", label: "Min Response Goal" },
  { value: "All NYC", label: "Service Coverage" },
];

export const steps = [
  {
    step: "01",
    title: "Call Anytime",
    desc: "Day or night, reach a real person at (646) 543-5763. We answer 24 hours a day.",
  },
  {
    step: "02",
    title: "Rapid Dispatch",
    desc: "We send a licensed Manhattan plumber to you fast — emergencies get top priority.",
  },
  {
    step: "03",
    title: "Diagnose & Quote",
    desc: "We pinpoint the problem and give you clear, upfront pricing before any work starts.",
  },
  {
    step: "04",
    title: "Fixed for Good",
    desc: "Quality repair with professional equipment — and a clean job site when we leave.",
  },
];

export const testimonials = [
  {
    name: "Rachel M.",
    area: "Midtown, Manhattan",
    text: "Sewer line backed up at 2 AM in our building. They actually answered and had someone out within the hour. Cleared it fast and explained everything. Lifesavers.",
  },
  {
    name: "Daniel P.",
    area: "Harlem, NYC",
    text: "Called for a burst pipe and they were the only ones open. Professional, fair price, and cleaned up after. This is my plumber now, day or night.",
  },
  {
    name: "Sofia A.",
    area: "Upper West Side",
    text: "Used them for a commercial kitchen drain emergency. Quick, knowledgeable, and minimal disruption to service. Highly recommend for any business.",
  },
];

export const areas = [
  "Midtown",
  "Harlem",
  "Upper East Side",
  "Upper West Side",
  "Chelsea",
  "Greenwich Village",
  "SoHo",
  "TriBeCa",
  "Financial District",
  "Washington Heights",
  "Hell's Kitchen",
  "Murray Hill",
];

export const faqs = [
  {
    q: "Are you really open 24 hours?",
    a: "Yes — 24/7 Manhattan Plumbing NYC is open 24 hours a day, 7 days a week, 365 days a year. When you call (646) 543-5763, you reach a real person ready to help, even in the middle of the night.",
  },
  {
    q: "How fast can you get to me?",
    a: "We're based at 3441 Broadway in Harlem, so we can reach most of Manhattan quickly. Emergencies are given top priority for the fastest possible dispatch.",
  },
  {
    q: "What plumbing services do you offer?",
    a: "Emergency plumbing, drain cleaning, sewer cleaning, pipe and water-heater repairs, fixture installation, remodels, and commercial & industrial plumbing — for residential, commercial and industrial properties.",
  },
  {
    q: "Do you handle commercial and industrial jobs?",
    a: "Absolutely. We serve homes, businesses, restaurants, office buildings and industrial sites across NYC, with equipment and expertise to match the scale of the job.",
  },
  {
    q: "What areas do you serve?",
    a: "All of Manhattan and the surrounding NYC area — including Midtown, Harlem, the Upper East and West Sides, Chelsea, SoHo, TriBeCa, the Financial District and more.",
  },
];
