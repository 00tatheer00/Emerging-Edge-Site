import type { ReactNode } from "react";
import { PageHero } from "./ui";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={`Last updated ${updated}`} />
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-x">
          <article className="prose-legal mx-auto max-w-3xl">{children}</article>
        </div>
      </section>
    </>
  );
}
