"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { budgets, projectTypes, site, timelines } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [service, setService] = useState<string>("");
  const startedAt = useRef(Date.now());

  // Pre-select a service when arriving from a service page (?service=...).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("service");
    if (!q) return;
    const match = projectTypes.find((p) => q.toLowerCase().includes(p.toLowerCase().split(" ")[0]));
    if (match) setService(match);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Spam protection: hidden honeypot field + minimum time on page.
    if (data.get("company_website") || Date.now() - startedAt.current < 3000) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setError("");
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const details = [
      `Project type: ${data.get("type") || "-"}`,
      `Budget: ${data.get("budget") || "-"}`,
      `Timeline: ${data.get("timeline") || "-"}`,
      `Company: ${data.get("company") || "-"}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");

    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        site.emailjs.serviceId,
        site.emailjs.templateId,
        { from_name: name, from_email: email, reply_to: email, message: details },
        { publicKey: site.emailjs.publicKey },
      );
      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error(err);
      setError(`Something went wrong sending your message. Please email us at ${site.email}.`);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-[520px] flex-col items-center justify-center text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-6 text-3xl font-semibold">Message received!</h3>
        <p className="mt-3 max-w-sm text-ink-600">Thanks for reaching out. {site.responseTime} Keep an eye on your inbox.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost-light mt-8">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7" noValidate={false}>
      <fieldset>
        <legend className="text-sm font-semibold text-ink-900">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {projectTypes.map((p) => (
            <label key={p}>
              <input type="radio" name="type" value={p} className="peer sr-only" checked={service === p} onChange={() => setService(p)} />
              <span className="chip">{p}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">Your name *</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Jane Doe" className="field mt-2" />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">Work email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className="field mt-2" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="company" className="text-sm font-semibold">Company <span className="font-normal text-ink-400">(optional)</span></label>
          <input id="company" name="company" autoComplete="organization" placeholder="Company name or website" className="field mt-2" />
        </div>
        <div>
          <label htmlFor="budget" className="text-sm font-semibold">Estimated budget</label>
          <select id="budget" name="budget" className="field mt-2" defaultValue="">
            <option value="" disabled>Select a range</option>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className="text-sm font-semibold">Timeline</label>
          <select id="timeline" name="timeline" className="field mt-2" defaultValue="">
            <option value="" disabled>When do you want to start?</option>
            {timelines.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="text-sm font-semibold">Tell us about your project *</label>
          <textarea id="message" name="message" required rows={5} placeholder="Goals, features, links to anything similar you like..." className="field mt-2 resize-y" />
        </div>
      </div>

      {/* Honeypot: hidden from people, irresistible to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Website</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs text-ink-400">
          By sending, you agree to our <Link href="/privacy/" className="underline hover:text-ink-900">privacy policy</Link>. We never share your details.
        </p>
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-70 sm:w-auto">
          {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <>Send message <ArrowUpRight className="h-4 w-4" /></>}
        </button>
      </div>
    </form>
  );
}
