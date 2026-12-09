import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero, SectionHeading, delay } from "@/components/ui";
import { ServiceVisual, serviceIcons } from "@/components/visuals";
import { engagement, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services: Web, Mobile, SaaS, UI/UX & Marketing",
  description:
    "Web development, mobile apps, SaaS platforms, UI/UX design, digital marketing and ongoing support, all from one accountable team at Emerging Edge.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>One team for your entire <span className="text-gradient">digital product.</span></>}
        intro="Six services that work together, so strategy, design, engineering and growth stay aligned from day one to long after launch."
      >
        <div className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-ink-300 transition hover:border-ember-500 hover:text-white">
              {s.name}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="bg-paper py-16 sm:py-28">
        <div className="container-x space-y-6">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.slug];
            const flip = i % 2 === 1;
            return (
              <article
                id={s.slug}
                key={s.slug}
                data-reveal
                className="card-light grid scroll-mt-28 items-center gap-8 overflow-hidden p-3 lg:grid-cols-2 lg:gap-12"
              >
                <ServiceVisual slug={s.slug} className={`aspect-[4/3] ${flip ? "lg:order-2" : ""}`} />
                <div className="p-5 sm:p-8 lg:p-10">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ember-600">
                    <Icon className="h-4 w-4" /> {s.kicker}
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{s.name}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-600">{s.intro}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {s.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-sm text-ink-700">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ember-100 text-ember-600">
                          <Check className="h-3 w-3" />
                        </span>
                        {o}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={`/services/${s.slug}/`} className="btn btn-primary">
                      Explore {s.name.split(" ")[0]} <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-paper-2 py-16 sm:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Engagement models" title="Work with us your way." />
          <div className="rail mt-10 grid gap-5 sm:mt-14 md:grid-cols-3">
            {engagement.map((e, i) => (
              <div key={e.title} data-reveal style={delay(i * 90)} className="card-light p-8">
                <span className="font-display text-sm font-semibold text-ember-600">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-semibold">{e.title}</h3>
                <p className="mt-3 text-ink-600">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
