"use client";

import { useState } from "react";
import { Phone, Mail, Clock, MapPin, CheckCircle2 } from "lucide-react";
import { site, services } from "@/lib/site";

const details = [
  { icon: Phone, label: "Call 24/7", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: "Hours", value: site.hours },
  { icon: MapPin, label: "Location", value: site.address, href: site.mapsHref },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container-x">
        <div className="overflow-hidden rounded-[2rem] shadow-card grid lg:grid-cols-2">
          {/* Left */}
          <div className="bg-grad-deep p-9 sm:p-12 text-white relative overflow-hidden">
            <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-em-500/20 blur-3xl" />
            <div className="relative inline-flex items-center gap-2 rounded-full border border-em-500/40 bg-em-500/10 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-em-400 animate-pulsedot" />
              <span className="text-xs font-semibold text-em-300">Open right now</span>
            </div>
            <h2 className="mt-4 text-4xl sm:text-5xl relative">
              Got an emergency? Call us.
            </h2>
            <p className="mt-5 text-white/80 max-w-md relative">
              Day or night, weekend or holiday — a real person answers and a
              Manhattan plumber is on the way. The fastest help is one call away.
            </p>

            <a
              href={site.phoneHref}
              className="relative mt-7 inline-flex items-center gap-2.5 rounded-full bg-grad px-7 py-4 text-lg font-extrabold text-white shadow-xl transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5" /> {site.phone}
            </a>

            <div className="mt-10 grid sm:grid-cols-2 gap-5 relative">
              {details.map((d) => {
                const inner = (
                  <div className="flex items-start gap-3">
                    <span className="grid place-items-center h-10 w-10 rounded-xl bg-white/10 text-white shrink-0">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-em-300">
                        {d.label}
                      </div>
                      <div className="mt-0.5 font-bold text-sm">{d.value}</div>
                    </div>
                  </div>
                );
                return d.href ? (
                  <a key={d.label} href={d.href} className="hover:opacity-90 transition-opacity">
                    {inner}
                  </a>
                ) : (
                  <div key={d.label}>{inner}</div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-7 sm:p-10">
            {sent ? (
              <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-16 w-16 text-em-500" />
                <h3 className="mt-5 text-2xl text-slate-ink">Got it — thank you!</h3>
                <p className="mt-3 text-slate-ink/60 max-w-sm">
                  We&apos;ll reach out shortly. For anything urgent, call{" "}
                  <a href={site.phoneHref} className="font-bold text-em-600">
                    {site.phone}
                  </a>{" "}
                  — we&apos;re open right now.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h3 className="text-2xl text-slate-ink">Request service</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name" name="name" placeholder="Jane Smith" required />
                  <Field
                    label="Phone"
                    name="phone"
                    type="tel"
                    placeholder="(646) 555-0123"
                    required
                  />
                </div>
                <Field label="Email" name="email" type="email" placeholder="you@email.com" />
                <div>
                  <label className="block text-sm font-semibold text-slate-ink mb-1.5">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    defaultValue=""
                    className="w-full rounded-xl border border-em-100 bg-em-50/40 px-4 py-3 text-[15px] text-slate-ink outline-none transition focus:border-em-400 focus:bg-white"
                  >
                    <option value="" disabled>
                      Select a service…
                    </option>
                    {services.map((s) => (
                      <option key={s.title}>{s.title}</option>
                    ))}
                    <option>Other / Not sure</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-ink mb-1.5">
                    How can we help?
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Describe the issue…"
                    className="w-full rounded-xl border border-em-100 bg-em-50/40 px-4 py-3 text-[15px] text-slate-ink outline-none transition focus:border-em-400 focus:bg-white resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-grad px-6 py-4 text-base font-bold text-white shadow-[0_14px_30px_-12px_rgba(7,166,110,0.9)] transition-all hover:-translate-y-0.5"
                >
                  Request Service
                </button>
                <p className="text-center text-xs text-slate-ink/45">
                  Open 24/7 · Real people, any hour · Serving all of Manhattan
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-ink mb-1.5">
        {label} {required && <span className="text-em-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-em-100 bg-em-50/40 px-4 py-3 text-[15px] text-slate-ink outline-none transition focus:border-em-400 focus:bg-white"
      />
    </div>
  );
}
