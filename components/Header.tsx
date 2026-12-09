"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border py-2 pl-4 pr-2 transition-all duration-500 sm:pl-5 ${
          scrolled || open
            ? "border-white/10 bg-ink-900/80 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link href="/" aria-label="Emerging Edge home" className="shrink-0">
          <Logo tone="light" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive(item.href) ? "bg-white/10 text-white" : "text-ink-300 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact/" className="btn btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            Start a project <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu: full-height sheet */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-3 bottom-3 top-[76px] flex flex-col overflow-y-auto rounded-[2rem] border border-white/10 bg-ink-900/[0.97] backdrop-blur-2xl transition-all duration-500 md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div className="glow-ember pointer-events-none absolute -right-20 -top-20 h-72 w-72 opacity-50" />
        <nav aria-label="Mobile" className="relative flex flex-col px-4 pt-4">
          {[{ label: "Home", href: "/" }, ...nav].map((item, i) => {
            const active = item.href === "/" ? pathname === "/" : isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                className={`group flex items-center gap-4 border-b border-white/[0.06] px-2 py-4 transition-all duration-500 ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"
                }`}
              >
                <span className="w-6 font-display text-xs font-semibold text-ember-400">0{i + 1}</span>
                <span className={`flex-1 font-display text-[1.9rem] font-medium leading-none ${active ? "text-ember-400" : "text-white"}`}>
                  {item.label}
                </span>
                <ArrowUpRight className="h-5 w-5 text-ink-400 transition group-active:rotate-45" />
              </Link>
            );
          })}
        </nav>

        <div className="relative mt-auto space-y-3 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3 text-ink-300">
              <Mail className="h-4 w-4 shrink-0 text-ember-400" /> Email us
            </a>
            <a href={site.phoneHref} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3 text-ink-300">
              <Phone className="h-4 w-4 shrink-0 text-ember-400" /> Call us
            </a>
          </div>
          <div className="flex gap-2">
            <Link href="/contact/" onClick={() => setOpen(false)} className="btn btn-primary flex-1">
              Start a project <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
               className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
