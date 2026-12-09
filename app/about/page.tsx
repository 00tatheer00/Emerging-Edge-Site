import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Gem, HeartHandshake, Rocket } from "lucide-react";
import { PageHero, SectionHeading, delay } from "@/components/ui";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { asset, site, team, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet Emerging Edge, a software studio in Peshawar, Pakistan, building web, mobile and SaaS products for clients worldwide.",
  alternates: { canonical: "/about/" },
};

const principles = [Compass, HeartHandshake, Gem, Rocket];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Emerging Edge"
        title={<>Built in Peshawar. <span className="text-gradient">Trusted worldwide.</span></>}
        aside={
          <div aria-hidden="true" className="relative mx-auto hidden h-[440px] w-full max-w-[460px] lg:block">
            {[
              { m: team[1], c: "left-0 top-6 w-[52%] -rotate-6" },
              { m: team[0], c: "right-0 top-0 w-[54%] rotate-3 z-10" },
              { m: team[2], c: "left-[22%] bottom-0 w-[50%] rotate-[-1deg] z-20" },
            ].map(({ m, c }) => (
              <div key={m.name} className={`absolute ${c} overflow-hidden rounded-3xl border-4 border-ink-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]`}>
                <div className="relative aspect-[4/5]">
                  <Image src={asset(m.photo)} alt="" fill sizes="240px" className="object-cover" priority />
                </div>
              </div>
            ))}
            <div className="absolute -right-2 bottom-10 z-30 rounded-2xl border border-white/10 bg-ink-850/95 px-4 py-3 shadow-2xl backdrop-blur">
              <p className="font-display text-2xl font-semibold text-white">{team.length} specialists</p>
              <p className="text-xs text-ink-400">Strategy · Design · Engineering · Growth</p>
            </div>
          </div>
        }
        intro="We're a focused team of strategists, designers, engineers and marketers who believe great software should be simple to use, reliable to run and built around real business goals."
      />

      {/* Story */}
      <section className="bg-paper py-16 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading eyebrow="Our story" title="Software that moves businesses forward." />
          {/* TODO(content): replace with the founding story, year founded and milestones. */}
          <div data-reveal className="space-y-5 text-lg leading-relaxed text-ink-700">
            <p>
              Emerging Edge started with a simple belief: businesses deserve a technology partner that cares as much about
              their results as they do. Not a vendor that disappears after launch, but a team that stays accountable.
            </p>
            <p>
              Today we design, build and grow websites, mobile apps and SaaS products for startups and established
              businesses, working closely with every client from the first conversation to long after go-live.
            </p>
            <p>
              Based in {site.address.city}, {site.address.country}, we work with clients across time zones, combining
              senior-level thinking with the efficiency of a focused, close-knit team.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="dark-section noise relative overflow-hidden bg-ink-950 py-16 sm:py-28">
        <div className="glow-violet pointer-events-none absolute -left-40 top-0 h-[500px] w-[600px]" />
        <div className="container-x relative">
          <SectionHeading dark eyebrow="What we stand for" title="The principles behind our work." />
          <div className="rail mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const I = principles[i];
              return (
                <div key={v.title} data-reveal style={delay(i * 80)} className="card-dark gradient-border p-7">
                  <I className="h-6 w-6 text-ember-400" />
                  <h3 className="mt-5 text-xl font-semibold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-300">{v.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-paper py-16 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="The team" title="The people behind your product." intro="Every project is led by people you can talk to directly." />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-6 lg:grid-cols-3">
            {team.map((m, i) => (
              <li key={m.name} data-reveal style={delay((i % 3) * 80)} className="card-light group flex flex-col overflow-hidden p-1.5 sm:p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-ink-800 sm:aspect-[4/4.2] sm:rounded-2xl">
                  <Image src={asset(m.photo)} alt={`${m.name}, ${m.role}`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:p-5">
                  <div>
                    <h3 className="text-base font-semibold leading-tight sm:text-xl">{m.name}</h3>
                    <p className="mt-1 text-xs font-medium text-ember-600 sm:text-sm">{m.role}</p>
                    <p className="mt-3 hidden text-sm leading-relaxed text-ink-600 sm:block">{m.bio}</p>
                  </div>
                  <div className="flex shrink-0 gap-1.5">
                    {m.linkedin && (
                      <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="grid h-9 w-9 place-items-center rounded-full border border-line transition hover:border-ember-500 hover:text-ember-600">
                        <LinkedInIcon />
                      </a>
                    )}
                    {m.github && (
                      <a href={m.github} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on GitHub`} className="grid h-9 w-9 place-items-center rounded-full border border-line transition hover:border-ember-500 hover:text-ember-600">
                        <GitHubIcon />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            ))}
            <li data-reveal className="col-span-2 flex flex-col justify-between rounded-3xl bg-ink-900 p-7 text-white sm:col-span-1 sm:p-8">
              <div>
                <p className="eyebrow !text-ember-400">Join us</p>
                <h3 className="mt-4 text-3xl font-semibold">Want to build with us?</h3>
                <p className="mt-3 text-ink-300">We&apos;re always happy to hear from talented designers, developers and marketers.</p>
              </div>
              <a href={`mailto:${site.email}?subject=Careers%20at%20Emerging%20Edge`} className="btn btn-primary mt-8 self-start">
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* Office */}
      <section className="border-t border-line bg-paper-2 py-14 sm:py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Visit us" title="Our office." intro={`${site.address.street}, ${site.address.city} ${site.address.postalCode}, ${site.address.country}.`} />
            <p data-reveal className="mt-4 text-ink-600">{site.hours}</p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn btn-primary">Contact us</Link>
              <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">Get directions</a>
            </div>
          </div>
          <div data-reveal className="card-light overflow-hidden p-2">
            <iframe title="Emerging Edge office location" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[360px] w-full rounded-2xl grayscale-[0.4]" />
          </div>
        </div>
      </section>
    </>
  );
}
