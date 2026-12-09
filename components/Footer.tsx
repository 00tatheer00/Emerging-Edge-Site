import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { LinkedInIcon, WhatsAppIcon } from "./icons";
import { nav, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="dark-section relative overflow-hidden bg-ink-950 text-ink-300">
      <div className="glow-ember pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 opacity-40" />
      <div className="container-x relative">
        {/* Big CTA line */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-14 md:flex-row md:items-end md:py-20">
          <h2 className="max-w-3xl text-[2.6rem] font-semibold leading-[1.02] text-white sm:text-6xl">
            Have an idea? <br />
            <span className="text-gradient">Let&apos;s build it together.</span>
          </h2>
          <Link href="/contact/" className="btn btn-primary">
            Start a project <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" aria-label="Emerging Edge home">
              <Logo tone="light" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">{site.description}</p>
            <div className="mt-6 flex gap-2">
              {site.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Emerging Edge on ${s.label}`}
                   className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-300 transition hover:border-ember-500 hover:text-white">
                  <LinkedInIcon />
                </a>
              ))}
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
                 className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-300 transition hover:border-ember-500 hover:text-white">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="transition hover:text-white">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[{ label: "Home", href: "/" }, ...nav, { label: "Privacy", href: "/privacy/" }, { label: "Terms", href: "/terms/" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition hover:text-white">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 transition hover:text-white">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" /> {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 transition hover:text-white">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition hover:text-white">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" />
                  <span>{site.address.street}, {site.address.city} {site.address.postalCode}, {site.address.country}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p>Designed &amp; built in Peshawar, for the world.</p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden pb-20 md:pb-0">
        <p className="-mb-[0.22em] text-center font-display whitespace-nowrap text-[15.5vw] font-bold leading-none tracking-tighter text-white/[0.035]">
          emerging edge
        </p>
      </div>
    </footer>
  );
}
