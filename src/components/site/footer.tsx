import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";

import { nav, site } from "@/lib/site";
import { Logo } from "./logo";

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative mt-auto overflow-hidden bg-navy text-navy-foreground">
      <div className="thread-grooves-dark absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {site.description}
            </p>
            <p className="label-mono mt-5 text-primary/90">
              Established {site.established}
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="label-mono text-white/50">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="label-mono text-white/50">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.city}, {site.address.province}{" "}
                  {site.address.postal}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0 text-primary" />
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="label-mono text-white/50">Shop Hours</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {site.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <span className="block text-white/90">{h.day}</span>
                    <span className="text-white/55">{h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="label-mono text-[0.62rem] text-white/40">
            Precision Machining · TSSA-Certified Fittings · {site.region}
          </p>
        </div>
      </div>
    </footer>
  );
}
