import Link from "next/link";
import type { ReactNode, CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

export const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`} data-reveal>
      {eyebrow && <p className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</p>}
      <h2 className={`mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-[3.5rem] ${dark ? "text-white" : "text-ink-900"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-ink-300" : "text-ink-600"}`}>{intro}</p>}
    </div>
  );
}

/** Dark hero used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  breadcrumb,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  breadcrumb?: { label: string; href: string }[];
  aside?: ReactNode;
}) {
  return (
    <section className="dark-section noise relative overflow-hidden bg-ink-950 pb-20 pt-36 sm:pb-28 sm:pt-44">
      <div className="bg-grid absolute inset-0" />
      <div className="glow-ember pointer-events-none absolute -top-32 right-[-10%] h-[520px] w-[620px] opacity-70" />
      <div className="glow-violet pointer-events-none absolute -bottom-40 left-[-10%] h-[420px] w-[520px]" />
      <div className={`container-x relative ${aside ? "grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div>
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-400" data-reveal>
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumb.map((b, i) => (
                <li key={b.href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <Link href={b.href} className="hover:text-white">{b.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl" data-reveal style={delay(80)}>
          {title}
        </h1>
        {intro && (
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-300 sm:text-xl" data-reveal style={delay(160)}>
            {intro}
          </p>
        )}
        {children && <div data-reveal style={delay(240)}>{children}</div>}
        </div>
        {aside && <div data-reveal style={delay(200)}>{aside}</div>}
      </div>
    </section>
  );
}

export function ArrowLink({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-semibold ${dark ? "text-white" : "text-ink-900"}`}
    >
      <span className="border-b border-current/30 pb-0.5 transition group-hover:border-ember-500">{children}</span>
      <span className="grid h-7 w-7 place-items-center rounded-full bg-ember-500 text-white transition group-hover:rotate-45">
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
