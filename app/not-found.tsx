import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="dark-section noise relative flex min-h-[85vh] items-center overflow-hidden bg-ink-950 pt-28">
      <div className="bg-grid absolute inset-0" />
      <div className="glow-ember pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 opacity-60" />
      <div className="container-x relative text-center">
        <p className="font-display text-[9rem] font-bold leading-none text-gradient sm:text-[14rem]">404</p>
        <h1 className="mt-2 text-3xl font-semibold text-white sm:text-5xl">This page took a wrong turn.</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-300">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">Back to home <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="/services/" className="btn btn-ghost-dark">Explore services</Link>
        </div>
      </div>
    </section>
  );
}
