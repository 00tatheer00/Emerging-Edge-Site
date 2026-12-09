import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us: Start Your Project",
  description: `Tell us about your project and get a clear plan, timeline and estimate. ${site.responseTime}`,
  alternates: { canonical: "/contact/" },
};

const steps = ["We reply within one business day", "A short discovery call about your goals", "A clear proposal with scope, timeline and estimate"];

export default function ContactPage() {
  const channels = [
    { I: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { I: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { I: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: site.whatsappHref },
  ];
  return (
    <section className="dark-section noise relative overflow-hidden bg-ink-950 pb-16 pt-32 sm:pb-28 sm:pt-44">
      <div className="bg-grid absolute inset-0" />
      <div className="glow-ember pointer-events-none absolute -top-40 left-[-10%] h-[600px] w-[700px] opacity-70" />
      <div className="container-x relative grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="contents lg:block lg:min-w-0">
          <div className="order-1">
          <p className="eyebrow" data-reveal>Contact</p>
          <h1 data-reveal className="mt-5 text-[2.75rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Let&apos;s build <span className="text-gradient">something great.</span>
          </h1>
          <p data-reveal className="mt-6 max-w-md text-lg leading-relaxed text-ink-300">
            Tell us a little about your project. The more we know, the more useful our first conversation will be.
          </p>
          </div>

          {/* On phones the form comes right after the intro; details follow it. */}
          <div className="order-3 min-w-0 lg:mt-10">
          <ol data-reveal className="space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 text-ink-300">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ember-500/40 bg-ember-500/10 font-display text-sm font-semibold text-ember-400">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>

          <ul data-reveal className="mt-10 grid grid-cols-1 gap-3">
            {channels.map(({ I, label, value, href }) => (
              <li key={label}>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card-dark group flex items-center gap-4 p-4 transition hover:border-ember-500/50">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember-500/15"><I className="h-5 w-5 text-ember-400" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs uppercase tracking-wider text-ink-400">{label}</span>
                    <span className="block truncate font-medium text-white">{value}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-400 transition group-hover:rotate-45 group-hover:text-ember-400" />
                </a>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-8 space-y-3 text-sm text-ink-400">
            <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" />{site.address.street}, {site.address.city} {site.address.postalCode}, {site.address.country}</p>
            <p className="flex items-start gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" />{site.hours}</p>
          </div>
          </div>
        </div>

        <div data-reveal className="relative order-2 min-w-0 rounded-[1.75rem] bg-white p-5 sm:rounded-[2rem] sm:p-10 lg:row-span-2 lg:self-start shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]">
          <h2 className="text-2xl font-semibold sm:text-3xl">Project inquiry</h2>
          <p className="mt-2 text-ink-600">{site.responseTime}</p>
          <div className="mt-8"><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}
