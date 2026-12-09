/**
 * Illustrations built from code: product UI fragments rather than stock photos.
 * All purely decorative (aria-hidden), crisp at any size, and only a few KB.
 */
import {
  Activity, BarChart3, Bell, Check, CheckCircle2, Code2, CreditCard, Globe, Layers, LayoutDashboard,
  LifeBuoy, Megaphone, MousePointer2, Palette, Search, ShieldCheck, Smartphone, Sparkles, TrendingUp, Users, Zap,
} from "lucide-react";
import type { ServiceSlug } from "@/lib/site";

export const serviceIcons: Record<ServiceSlug, typeof Globe> = {
  "web-development": Globe,
  "mobile-apps": Smartphone,
  "ui-ux-design": Palette,
  "saas-development": Layers,
  "digital-marketing": Megaphone,
  "consulting-support": LifeBuoy,
};

const Dots = () => (
  <div className="flex gap-1.5">
    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
  </div>
);

function AreaChart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 110" className={className} preserveAspectRatio="none">
      <defs>
        <linearGradient id="ac-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#f26b1d" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f26b1d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ac-line" x1="0" x2="1">
          <stop offset="0%" stopColor="#ffc15e" />
          <stop offset="100%" stopColor="#f26b1d" />
        </linearGradient>
      </defs>
      {[25, 55, 85].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity="0.06" />
      ))}
      <path d="M0 92 C 30 88, 45 70, 70 72 S 110 80, 130 60 S 170 40, 195 48 S 240 22, 260 20 S 290 8, 300 6 L300 110 L0 110Z" fill="url(#ac-fill)" />
      <path d="M0 92 C 30 88, 45 70, 70 72 S 110 80, 130 60 S 170 40, 195 48 S 240 22, 260 20 S 290 8, 300 6" fill="none" stroke="url(#ac-line)" strokeWidth="2.5" />
      <circle cx="260" cy="20" r="4.5" fill="#f26b1d" stroke="#0c0c13" strokeWidth="2" />
    </svg>
  );
}

/* ───────────────────────── Home hero composition ───────────────────────── */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[1/0.92] w-full max-w-[620px] select-none">
      {/* Orbit rings */}
      <div className="absolute inset-[6%] rounded-full border border-white/[0.06]" />
      <div className="absolute inset-[18%] animate-spin-slow rounded-full border border-dashed border-ember-500/20" />

      {/* Main dashboard window */}
      <div className="gradient-border absolute left-[4%] right-[2%] top-[10%] rounded-2xl bg-ink-850/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
          <Dots />
          <div className="flex items-center gap-2 rounded-md bg-white/[0.04] px-3 py-1 text-[10px] text-ink-400">
            <ShieldCheck className="h-3 w-3 text-emerald-400" /> app.yourproduct.com
          </div>
          <div className="w-10" />
        </div>
        <div className="flex">
          <div className="hidden w-[18%] flex-col gap-3 border-r border-white/[0.06] p-3 sm:flex">
            {[LayoutDashboard, BarChart3, Users, CreditCard, Bell].map((I, i) => (
              <div key={i} className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${i === 0 ? "bg-ember-500/15 text-ember-400" : "text-ink-400"}`}>
                <I className="h-3.5 w-3.5" />
                <span className="h-1.5 flex-1 rounded-full bg-current opacity-30" />
              </div>
            ))}
          </div>
          <div className="flex-1 p-4">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { l: "Revenue", v: "+38%", c: "text-emerald-400" },
                { l: "Active users", v: "12.4k", c: "text-white" },
                { l: "Conversion", v: "4.9%", c: "text-white" },
              ].map((k) => (
                <div key={k.l} className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-2.5">
                  <p className="text-[9px] uppercase tracking-wider text-ink-400">{k.l}</p>
                  <p className={`mt-1 font-display text-lg font-semibold ${k.c}`}>{k.v}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-medium text-ink-300">Growth overview</p>
                <div className="flex gap-1">
                  {["7d", "30d", "12m"].map((t, i) => (
                    <span key={t} className={`rounded px-1.5 py-0.5 text-[8px] ${i === 2 ? "bg-white/10 text-white" : "text-ink-400"}`}>{t}</span>
                  ))}
                </div>
              </div>
              <AreaChart className="mt-2 h-24 w-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Phone */}
      <div className="absolute bottom-[0%] left-[-2%] w-[30%] animate-float">
        <div className="rounded-[1.6rem] border border-white/15 bg-ink-900 p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
          <div className="overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-ink-800 to-ink-900">
            <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-black" />
            <div className="p-2.5">
              <p className="text-[8px] text-ink-400">Good morning</p>
              <p className="font-display text-[11px] font-semibold text-white">Your orders</p>
              <div className="mt-2 rounded-lg bg-gradient-to-br from-ember-500 to-ember-700 p-2">
                <p className="text-[7px] text-white/80">This week</p>
                <p className="font-display text-sm font-bold text-white">284</p>
                <div className="mt-1 h-1 rounded-full bg-white/25"><div className="h-1 w-2/3 rounded-full bg-white" /></div>
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="mt-1.5 flex items-center gap-1.5 rounded-md bg-white/[0.05] p-1.5">
                  <div className={`h-4 w-4 rounded ${["bg-violet-400/60", "bg-emerald-400/60", "bg-gold-400/70"][i]}`} />
                  <div className="flex-1 space-y-1">
                    <div className="h-1 w-3/4 rounded-full bg-white/30" />
                    <div className="h-1 w-1/2 rounded-full bg-white/15" />
                  </div>
                </div>
              ))}
              <div className="mt-2 flex justify-around border-t border-white/5 pt-1.5 text-ink-400">
                <LayoutDashboard className="h-2.5 w-2.5 text-ember-400" />
                <Search className="h-2.5 w-2.5" />
                <Bell className="h-2.5 w-2.5" />
                <Users className="h-2.5 w-2.5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Code card */}
      <div className="absolute right-[-3%] top-[-2%] hidden w-[44%] animate-float-slow sm:block rounded-xl border border-white/10 bg-ink-900/95 p-3 font-mono text-[9.5px] leading-relaxed shadow-2xl backdrop-blur">
        <div className="mb-2 flex items-center gap-1.5 text-ink-400">
          <Code2 className="h-3 w-3 text-ember-400" /> launch.ts
        </div>
        <p><span className="text-violet-400">const</span> <span className="text-white">product</span> <span className="text-ink-400">=</span> <span className="text-ember-400">await</span> <span className="text-gold-400">build</span><span className="text-ink-300">({"{"}</span></p>
        <p className="pl-3"><span className="text-ink-300">design:</span> <span className="text-emerald-300">&quot;user-first&quot;</span>,</p>
        <p className="pl-3"><span className="text-ink-300">scale:</span> <span className="text-emerald-300">&quot;ready&quot;</span>,</p>
        <p className="pl-3"><span className="text-ink-300">ship:</span> <span className="text-violet-400">true</span></p>
        <p className="text-ink-300">{"});"}</p>
      </div>

      {/* Deploy toast */}
      <div className="absolute bottom-[8%] right-[2%] flex items-center gap-2.5 rounded-xl border border-white/10 bg-ink-850/95 px-3.5 py-2.5 shadow-2xl backdrop-blur animate-float-slow">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-500/15"><CheckCircle2 className="h-4 w-4 text-emerald-400" /></span>
        <div>
          <p className="text-[11px] font-semibold text-white">Deployed to production</p>
          <p className="text-[9px] text-ink-400">All checks passed · just now</p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Per-service illustrations ───────────────────────── */
function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative h-full w-full overflow-hidden rounded-2xl bg-ink-900 ${className}`}>
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="glow-ember absolute -right-10 -top-10 h-48 w-48 opacity-60" />
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}

function WebVisual() {
  return (
    <Frame>
      <div className="absolute inset-x-[8%] top-[12%] rounded-xl border border-white/10 bg-ink-850 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-3 py-2">
          <Dots />
          <div className="h-4 flex-1 rounded bg-white/[0.05]" />
        </div>
        <div className="p-4">
          <div className="h-2 w-16 rounded-full bg-ember-500/70" />
          <div className="mt-3 h-3.5 w-4/5 rounded-full bg-white/80" />
          <div className="mt-2 h-3.5 w-3/5 rounded-full bg-white/80" />
          <div className="mt-3 h-1.5 w-2/3 rounded-full bg-white/20" />
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-20 rounded-full bg-ember-500" />
            <div className="h-6 w-16 rounded-full border border-white/20" />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => <div key={i} className="h-12 rounded-lg bg-white/[0.05]" />)}
          </div>
        </div>
      </div>
      <div className="absolute bottom-[8%] right-[6%] flex gap-2 rounded-xl border border-white/10 bg-ink-850/95 p-2.5 shadow-2xl backdrop-blur">
        {[["Speed", 98], ["SEO", 100], ["A11y", 96]].map(([l, v]) => (
          <div key={l as string} className="flex flex-col items-center">
            <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="white" strokeOpacity=".08" strokeWidth="3" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="#34d399" strokeWidth="3" strokeDasharray={`${(Number(v) / 100) * 94} 94`} strokeLinecap="round" />
            </svg>
            <span className="mt-1 text-[8px] text-ink-400">{l}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Phone({ className = "", accent = "from-ember-500 to-ember-700" }: { className?: string; accent?: string }) {
  return (
    <div className={`rounded-[1.4rem] border border-white/15 bg-ink-950 p-1 shadow-2xl ${className}`}>
      <div className="overflow-hidden rounded-[1.15rem] bg-ink-850 p-2.5">
        <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-black" />
        <div className={`rounded-lg bg-gradient-to-br ${accent} p-2.5`}>
          <div className="h-1.5 w-8 rounded-full bg-white/60" />
          <div className="mt-1.5 h-3 w-12 rounded-full bg-white" />
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="mt-1.5 flex items-center gap-1.5 rounded-md bg-white/[0.05] p-1.5">
            <div className="h-4 w-4 rounded-full bg-white/15" />
            <div className="h-1 flex-1 rounded-full bg-white/20" />
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileVisual() {
  return (
    <Frame>
      <Phone className="absolute left-[18%] top-[14%] w-[30%] -rotate-6" accent="from-violet-400 to-violet-400/40" />
      <Phone className="absolute right-[18%] top-[8%] w-[32%] rotate-3" />
      <div className="absolute bottom-[10%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-ink-850/95 px-3 py-1.5 text-[10px] text-white shadow-xl">
        <Bell className="h-3 w-3 text-ember-400" /> New order received
      </div>
    </Frame>
  );
}

function DesignVisual() {
  return (
    <Frame>
      <div className="absolute inset-[10%] rounded-xl border border-dashed border-white/15" />
      <div className="absolute left-[14%] top-[16%] w-[40%] rounded-lg border-2 border-violet-400 bg-ink-850 p-3">
        <span className="absolute -top-5 left-0 rounded bg-violet-400 px-1.5 py-0.5 text-[8px] font-semibold text-ink-950">Card / Default</span>
        <div className="h-12 rounded-md bg-gradient-to-br from-ember-400 to-gold-400" />
        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/70" />
        <div className="mt-1.5 h-1 w-1/2 rounded-full bg-white/25" />
        <div className="mt-2.5 h-4 w-14 rounded-full bg-ember-500" />
      </div>
      <div className="absolute right-[14%] top-[18%] flex flex-col gap-1.5 rounded-lg border border-white/10 bg-ink-850 p-2">
        {["#f26b1d", "#ffc15e", "#9b8cff", "#0c0c13", "#faf8f5"].map((c) => (
          <span key={c} className="h-5 w-5 rounded-md border border-white/10" style={{ background: c }} />
        ))}
      </div>
      <div className="absolute bottom-[14%] left-[14%] right-[14%] flex items-center gap-2 rounded-lg border border-white/10 bg-ink-850 p-2">
        <span className="rounded bg-white/10 px-2 py-1 font-display text-[11px] text-white">Aa</span>
        <div className="h-1 flex-1 rounded-full bg-white/15"><div className="h-1 w-3/5 rounded-full bg-ember-500" /></div>
        <span className="text-[9px] text-ink-400">8px grid</span>
      </div>
      <MousePointer2 className="absolute left-[52%] top-[50%] h-5 w-5 fill-ember-500 text-ember-500" />
      <span className="absolute left-[56%] top-[58%] rounded bg-ember-500 px-1.5 py-0.5 text-[8px] font-semibold text-white">You</span>
    </Frame>
  );
}

function SaasVisual() {
  return (
    <Frame>
      <div className="absolute inset-x-[8%] top-[12%] grid grid-cols-3 gap-2">
        {["Starter", "Growth", "Scale"].map((p, i) => (
          <div key={p} className={`rounded-xl border p-2.5 ${i === 1 ? "border-ember-500 bg-ember-500/10" : "border-white/10 bg-ink-850"}`}>
            <p className="text-[9px] text-ink-300">{p}</p>
            <div className={`mt-1.5 h-3 w-10 rounded-full ${i === 1 ? "bg-ember-400" : "bg-white/70"}`} />
            {[0, 1, 2].map((j) => (
              <div key={j} className="mt-1.5 flex items-center gap-1">
                <Check className="h-2.5 w-2.5 text-emerald-400" />
                <div className="h-1 flex-1 rounded-full bg-white/15" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="absolute inset-x-[8%] bottom-[10%] rounded-xl border border-white/10 bg-ink-850 p-3">
        <div className="flex items-center justify-between text-[9px]">
          <span className="text-ink-300">Monthly recurring revenue</span>
          <span className="flex items-center gap-1 text-emerald-400"><TrendingUp className="h-3 w-3" /> growing</span>
        </div>
        <AreaChart className="mt-1 h-14 w-full" />
      </div>
    </Frame>
  );
}

function MarketingVisual() {
  const bars = [28, 36, 32, 48, 44, 60, 58, 74, 70, 88];
  return (
    <Frame>
      <div className="absolute inset-x-[8%] top-[12%] bottom-[30%] flex items-end gap-[3%] rounded-xl border border-white/10 bg-ink-850 p-3">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-ember-600 to-gold-400" style={{ height: `${h}%`, opacity: 0.45 + i * 0.055 }} />
        ))}
      </div>
      <div className="absolute bottom-[8%] left-[8%] right-[8%] grid grid-cols-3 gap-2">
        {[
          { I: Search, l: "Organic" },
          { I: MousePointer2, l: "Paid" },
          { I: Users, l: "Outreach" },
        ].map(({ I, l }) => (
          <div key={l} className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-ink-850 px-2 py-1.5">
            <I className="h-3 w-3 text-ember-400" />
            <span className="text-[9px] text-ink-300">{l}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function SupportVisual() {
  return (
    <Frame>
      <div className="absolute inset-x-[8%] top-[12%] rounded-xl border border-white/10 bg-ink-850 p-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] font-medium text-white"><Activity className="h-3 w-3 text-emerald-400" /> System status</span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] text-emerald-400">All operational</span>
        </div>
        <div className="mt-3 flex gap-[2px]">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className={`h-6 flex-1 rounded-[2px] ${i === 23 ? "bg-gold-400" : "bg-emerald-400/70"}`} />
          ))}
        </div>
      </div>
      <div className="absolute inset-x-[8%] bottom-[10%] space-y-1.5">
        {[
          { I: ShieldCheck, t: "Security patches applied" },
          { I: Zap, t: "Performance tuned" },
          { I: Sparkles, t: "New feature shipped" },
        ].map(({ I, t }) => (
          <div key={t} className="flex items-center gap-2 rounded-lg border border-white/10 bg-ink-850 px-2.5 py-1.5">
            <I className="h-3 w-3 text-ember-400" />
            <span className="text-[10px] text-ink-300">{t}</span>
            <CheckCircle2 className="ml-auto h-3 w-3 text-emerald-400" />
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ServiceVisual({ slug, className = "" }: { slug: ServiceSlug; className?: string }) {
  const V = {
    "web-development": WebVisual,
    "mobile-apps": MobileVisual,
    "ui-ux-design": DesignVisual,
    "saas-development": SaasVisual,
    "digital-marketing": MarketingVisual,
    "consulting-support": SupportVisual,
  }[slug];
  return (
    <div className={className}>
      <V />
    </div>
  );
}
