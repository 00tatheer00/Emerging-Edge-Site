import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, MessageSquare, Presentation, ShieldCheck } from "lucide-react";
import { PageHero, SectionHeading, delay } from "@/components/ui";
import { steps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Process",
  description: "How Emerging Edge delivers: discovery, planning, design, development, testing and launch, with weekly demos and full transparency.",
  alternates: { canonical: "/process/" },
};

const rituals = [
  { I: CalendarCheck, t: "Weekly demos", b: "See working software every week, not just status reports." },
  { I: MessageSquare, t: "Direct communication", b: "A shared channel with the people building your product." },
  { I: Presentation, t: "Shared roadmap", b: "One board showing what's done, in progress and next." },
  { I: ShieldCheck, t: "Quality gates", b: "Code review, QA and performance checks before anything ships." },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title={<>From idea to launch, <span className="text-gradient">without the guesswork.</span></>}
        intro="A proven six-step process that keeps quality high, risk low and you in control at every stage."
      />

      <section className="bg-paper py-16 sm:py-28">
        <div className="container-x">
          <ol className="relative mx-auto max-w-4xl">
            <div className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-ember-500 via-ember-300 to-transparent sm:left-[35px]" aria-hidden="true" />
            {steps.map((p, i) => (
              <li key={p.step} data-reveal style={delay(i * 60)} className="relative flex gap-6 pb-12 last:pb-0 sm:gap-10">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink-900 font-display text-lg font-semibold text-white shadow-lg sm:h-[72px] sm:w-[72px] sm:text-2xl">
                  {p.step}
                </span>
                <div className="card-light flex-1 p-7 sm:p-9">
                  <h2 className="text-2xl font-semibold sm:text-3xl">{p.title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-ink-600">{p.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.detail.split(" · ").map((d) => (
                      <li key={d} className="rounded-full bg-paper-2 px-3.5 py-1.5 text-sm font-medium text-ink-700">{d}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dark-section noise relative overflow-hidden bg-ink-950 py-16 sm:py-28">
        <div className="glow-ember pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 opacity-60" />
        <div className="container-x relative">
          <SectionHeading dark align="center" eyebrow="Working together" title="How we keep you in the loop." />
          <div className="rail mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {rituals.map(({ I, t, b }, i) => (
              <div key={t} data-reveal style={delay(i * 80)} className="card-dark gradient-border p-7">
                <I className="h-6 w-6 text-ember-400" />
                <h3 className="mt-5 text-xl font-semibold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{b}</p>
              </div>
            ))}
          </div>
          <div data-reveal className="mt-14 text-center">
            <Link href="/contact/" className="btn btn-primary">Start with a discovery call <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
