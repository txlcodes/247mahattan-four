import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { site, nav, services } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-ink text-white/60">
      <div className="container-x py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">
            {site.tagline}. Drain &amp; sewer cleaning and expert plumbing repairs
            for residential, commercial &amp; industrial properties across NYC —
            open 24 hours, 365 days a year.
          </p>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-em-300 transition-colors">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Services</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="hover:text-em-300 transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-em-300 shrink-0" />
              <a href={site.phoneHref} className="hover:text-em-300 transition-colors">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-4 w-4 mt-0.5 text-em-300 shrink-0" />
              <a
                href={`mailto:${site.email}`}
                className="hover:text-em-300 transition-colors break-all"
              >
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-em-300 shrink-0" />
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-em-300 transition-colors"
              >
                {site.address}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-4 w-4 mt-0.5 text-em-300 shrink-0" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Open 24 Hours · Serving All of Manhattan &amp; NYC</p>
        </div>
      </div>
    </footer>
  );
}
