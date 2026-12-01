import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import skyUrl from "@/assets/sky_clouds.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Halo — Your AI money companion" },
      { name: "description", content: "Halo tracks spending, catches duplicate subscriptions and tells you what's safe to spend today." },
      { property: "og:title", content: "Halo — Your AI money companion" },
      { property: "og:description", content: "Know what's safe to spend, every morning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="20" cy="20" r="3.5" fill="currentColor" />
    </svg>
  );
}

function useParallax() {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = (e: PointerEvent) =>
      setP({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, []);
  return p;
}

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const on = () => setY(window.scrollY);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return y;
}

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setShown(true), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function StoreButtons() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <a href="#download" className="flex items-center gap-2.5 rounded-xl bg-background px-4 py-2.5 text-ink shadow-lg transition hover:-translate-y-0.5">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden><path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8s2.2-1.3 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1-2.9-4.3zM13.9 5.1c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/></svg>
        <span className="text-left leading-none"><span className="block text-[10px] opacity-70">Download on the</span><span className="text-sm font-semibold">App Store</span></span>
      </a>
      <a href="#download" className="flex items-center gap-2.5 rounded-xl bg-background px-4 py-2.5 text-ink shadow-lg transition hover:-translate-y-0.5">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden><path fill="currentColor" d="M3.6 1.8 13.5 12l-9.9 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2zm11 9.1 2.6-2.6 3.3 1.9c1 .6 1 2 0 2.6l-3.3 1.9-2.6-2.6-1.1-1.2zM5 1.2l10.8 6.2-2.3 2.3zm0 21.6 8.5-8.5 2.3 2.3z"/></svg>
        <span className="text-left leading-none"><span className="block text-[10px] opacity-70">Get it on</span><span className="text-sm font-semibold">Google Play</span></span>
      </a>
    </div>
  );
}

function Phone({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`rounded-[2.6rem] bg-ink p-2 shadow-[0_40px_80px_-20px_rgba(10,30,80,.55)] ${className}`} style={style}>
      <div className="relative h-full overflow-hidden rounded-[2.1rem]">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  );
}

function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={`flex justify-between px-6 pt-3 text-[11px] font-semibold ${light ? "text-primary-foreground" : "text-ink"}`}>
      <span>9:41</span><span>●●● ▮</span>
    </div>
  );
}

function ChatsScreen() {
  const rows = [
    ["✈️", "The March flight", "Yes — but book after the 15th."],
    ["☕", "Coffee spending", "$94 a month, mostly by your office."],
    ["🏠", "Could I afford to move?", "Up to $2,150 rent without stress."],
    ["💼", "If I quit my job", "4.1 months of runway at your pace."],
  ];
  return (
    <div className="h-full bg-background">
      <StatusBar />
      <div className="px-5 pt-6">
        <p className="text-xl font-semibold text-ink">Chats</p>
        <p className="mt-1 text-[11px] text-muted-foreground">Everything you've asked, answers attached.</p>
        <p className="mt-5 text-[10px] font-semibold tracking-widest text-muted-foreground">THIS WEEK</p>
        <div className="mt-2 space-y-2">
          {rows.map(([e, t, d]) => (
            <div key={t} className="flex gap-3 rounded-2xl bg-secondary p-3">
              <span className="text-lg">{e}</span>
              <div className="min-w-0"><p className="text-[12px] font-semibold text-ink">{t}</p><p className="text-[10px] text-muted-foreground">{d}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeScreen({ amount }: { amount: number }) {
  return (
    <div className="h-full bg-linear-to-b from-sky to-background">
      <StatusBar light />
      <div className="px-5 pt-6 text-primary-foreground">
        <p className="text-[13px] font-medium">Good morning, Maya.</p>
        <p className="text-[11px] opacity-80">Two things need you to secure your spend.</p>
      </div>
      <div className="mt-6 text-center text-primary-foreground">
        <p className="font-serif text-6xl leading-none">${amount}</p>
        <p className="mt-2 text-[9px] font-semibold tracking-[.2em] opacity-90">SAFE TO SPEND TODAY</p>
      </div>
      <div className="mx-4 mt-8 rounded-2xl bg-background p-4 shadow-xl">
        <p className="text-lg">🥁</p>
        <p className="mt-1 text-[12px] font-semibold text-ink">Cancel the second Spotify</p>
        <p className="text-[10px] text-muted-foreground">Two accounts bill the same card. I've drafted the cancellation.</p>
        <div className="mt-3 flex gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-[11px] text-primary-foreground">✓</span>
          <span className="grid h-7 w-7 place-items-center rounded-full bg-secondary text-[11px] text-ink">✕</span>
        </div>
      </div>
      <p className="mx-5 mt-5 text-[9px] font-semibold tracking-widest text-muted-foreground">RECENT</p>
      <div className="mx-4 mt-2 space-y-1.5 text-[11px] text-ink">
        {[["Blue Bottle", "-$6.20"], ["Lyft", "-$14.80"], ["Payroll", "+$3,240"]].map(([a, b]) => (
          <div key={a} className="flex justify-between rounded-xl bg-background/80 px-3 py-2"><span>{a}</span><span className="font-semibold">{b}</span></div>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const p = useParallax();
  const y = useScrollY();
  const [amount, setAmount] = useState(0);
  useEffect(() => {
    let n = 0;
    const id = setInterval(() => { n += 3; setAmount(Math.min(n, 88)); if (n >= 88) clearInterval(id); }, 22);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="grain relative isolate min-h-[100svh] overflow-hidden bg-sky">
      <div
        className="absolute -inset-[8%] -z-10"
        style={{ transform: `translate3d(${p.x * -20}px, ${y * 0.25}px, 0)` }}
      >
        <img
          src={skyUrl}
          alt=""
          fetchPriority="high"
          className="animate-drift h-full w-full object-cover"
        />
      </div>
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-primary-foreground">
        <a href="#" className="flex items-center gap-2 text-lg font-semibold"><Logo className="h-7 w-7" />Halo</a>
        <nav className="hidden gap-8 text-sm opacity-90 md:flex">
          <a href="#features">Features</a><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>
        </nav>
        <a href="#download" className="rounded-full bg-background/15 px-4 py-2 text-sm font-medium backdrop-blur-md ring-1 ring-background/30 transition hover:bg-background/25">Get Halo</a>
      </header>

      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-10 text-center text-primary-foreground md:pt-16"
        style={{ transform: `translate3d(${p.x * 12}px, ${p.y * 8 - y * 0.15}px, 0)` }}>
        <div className="animate-rise mx-auto mb-7 inline-flex items-center gap-2 rounded-full bg-background/15 py-1 pl-1 pr-3 text-xs ring-1 ring-background/30 backdrop-blur-md">
          <span className="rounded-full bg-background px-2 py-0.5 font-semibold text-primary">New</span>
          Subscription Radar is live →
        </div>
        <h1 className="animate-rise text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl md:text-[7.5rem]" style={{ animationDelay: "120ms" }}>
          Meet Halo.<br />
          <span className="font-serif font-normal italic tracking-[-0.02em]">money,</span> made calm.
        </h1>
        <p className="animate-rise mx-auto mt-6 max-w-md text-base opacity-85 md:text-lg" style={{ animationDelay: "260ms" }}>
          Your AI companion that watches every dollar and tells you, each morning, what's safe to spend.
        </p>
        <div className="animate-rise mt-8" style={{ animationDelay: "380ms" }}><StoreButtons /></div>
      </div>

      <div className="relative z-10 mx-auto mt-14 flex h-[440px] max-w-3xl justify-center md:h-[520px]" style={{ perspective: "1400px" }}>
        <div className="animate-rise relative" style={{ animationDelay: "500ms" }}>
          <Phone className="absolute -left-40 top-10 hidden h-[560px] w-[270px] sm:block"
            style={{ transform: `rotateZ(-9deg) rotateY(${p.x * 14}deg) rotateX(${-p.y * 10}deg) translateY(${y * -0.05}px)` }}>
            <ChatsScreen />
          </Phone>
          <Phone className="relative h-[580px] w-[280px]"
            style={{ transform: `rotateZ(4deg) rotateY(${p.x * 18}deg) rotateX(${-p.y * 12}deg) translateX(40px) translateY(${y * -0.12}px)` }}>
            <HomeScreen amount={amount} />
          </Phone>
          <div className="absolute -right-44 top-24 hidden rounded-2xl bg-background/90 p-4 text-left shadow-2xl backdrop-blur-md md:block"
            style={{ transform: `translate3d(${p.x * -40}px, ${p.y * -30}px, 0)` }}>
            <p className="text-[10px] font-semibold tracking-widest text-muted-foreground">SAVED THIS MONTH</p>
            <p className="font-serif text-3xl text-ink">$312.40</p>
            <div className="mt-2 flex h-8 items-end gap-1">{[40, 65, 30, 80, 55, 95, 70].map((h, i) => <span key={i} className="w-2 rounded-sm bg-primary" style={{ height: `${h}%` }} />)}</div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-linear-to-t from-background to-transparent" />
    </section>
  );
}

function Logos() {
  const items = ["Chase", "Monzo", "Revolut", "Amex", "Wells Fargo", "Capital One", "N26", "Ally", "Schwab"];
  return (
    <section className="border-b border-border py-10">
      <p className="text-center text-xs font-semibold tracking-[.25em] text-muted-foreground">CONNECTS WITH 12,000+ BANKS</p>
      <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-16 text-2xl font-semibold text-muted-foreground/70">
          {[...items, ...items].map((n, i) => <span key={i}>{n}</span>)}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const f = [
    ["Safe-to-spend", "One number each morning. Bills, goals and paydays already accounted for.", "$88"],
    ["Subscription Radar", "Halo finds duplicates and forgotten trials, then drafts the cancellation for you.", "−$41/mo"],
    ["Ask anything", "\"Can I afford Lisbon in May?\" Real answers from your real numbers.", "✦"],
  ];
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="text-sm font-semibold text-primary">Features</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-6xl">
          Less spreadsheet. <span className="font-serif font-normal italic text-primary">More sky.</span>
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {f.map(([t, d, k], i) => (
          <Reveal key={t} delay={i * 120}>
            <div className="group h-full rounded-3xl border border-border bg-card p-8 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--primary)_45%,transparent)]">
              <p className="font-serif text-5xl text-primary transition group-hover:scale-105">{k}</p>
              <h3 className="mt-10 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function How() {
  const steps = [["01", "Connect", "Link your accounts in under a minute with bank-grade encryption."], ["02", "Let Halo learn", "In a week it knows your rhythm — rent, coffee, the Friday dinners."], ["03", "Wake up calm", "A morning number, gentle nudges, and fewer surprises."]];
  return (
    <section id="how" className="grain relative overflow-hidden bg-ink py-28 text-primary-foreground">
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-sky/40 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal><h2 className="text-4xl font-semibold tracking-[-0.03em] md:text-6xl">Three steps to <span className="font-serif font-normal italic text-sky">quiet</span> money.</h2></Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 150}>
              <div className="border-t border-background/20 pt-6">
                <p className="font-serif text-6xl text-sky">{n}</p>
                <h3 className="mt-4 text-2xl font-semibold">{t}</h3>
                <p className="mt-2 opacity-70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-28 text-center">
      <Reveal>
        <p className="font-serif text-3xl leading-snug md:text-5xl">“I stopped checking my bank app four times a day. Halo just tells me. It's the first finance thing that made me <em className="text-primary">less</em> anxious.”</p>
        <p className="mt-8 text-sm text-muted-foreground">Priya N. · Designer, Brooklyn</p>
      </Reveal>
      <div className="mt-20 grid grid-cols-3 gap-6 border-y border-border py-10">
        {[["4.9", "App Store rating"], ["$410", "Avg. saved first 90 days"], ["600k", "Calm mornings"]].map(([v, l]) => (
          <div key={l}><p className="text-3xl font-semibold tracking-tight md:text-5xl">{v}</p><p className="mt-1 text-xs text-muted-foreground md:text-sm">{l}</p></div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    { n: "Free", p: "$0", d: "Daily number, 2 accounts, 10 questions a month.", hl: false },
    { n: "Halo Plus", p: "$6", d: "Unlimited accounts and questions, Subscription Radar, auto-drafted cancellations.", hl: true },
    { n: "Together", p: "$10", d: "Everything in Plus, shared for two — with private spaces for each.", hl: false },
  ];
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 pb-28">
      <Reveal><h2 className="text-center text-4xl font-semibold tracking-[-0.03em] md:text-6xl">Simple, like it should be.</h2></Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {plans.map((pl, i) => (
          <Reveal key={pl.n} delay={i * 120}>
            <div className={`flex h-full flex-col rounded-3xl p-8 ${pl.hl ? "bg-primary text-primary-foreground shadow-2xl" : "border border-border bg-card"}`}>
              <p className="font-semibold">{pl.n}</p>
              <p className="mt-6 text-5xl font-semibold tracking-tight">{pl.p}<span className="text-base font-normal opacity-70"> /month</span></p>
              <p className={`mt-4 flex-1 ${pl.hl ? "opacity-85" : "text-muted-foreground"}`}>{pl.d}</p>
              <a href="#download" className={`mt-8 rounded-full py-3 text-center text-sm font-semibold transition hover:opacity-90 ${pl.hl ? "bg-background text-primary" : "bg-ink text-primary-foreground"}`}>Start with {pl.n}</a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const q = [
    ["Is my data safe?", "Halo uses read-only bank connections and 256-bit encryption. We never sell your data and can't move your money."],
    ["How is safe-to-spend calculated?", "Balance minus upcoming bills, savings goals and a buffer — adjusted daily to your real habits."],
    ["Can I cancel anytime?", "Yes. One tap in settings, no emails, no calls."],
  ];
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 pb-28">
      <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Questions</h2>
      <div className="mt-8 divide-y divide-border border-y border-border">
        {q.map(([a, b]) => (
          <details key={a} className="group py-5">
            <summary className="flex cursor-pointer list-none justify-between text-lg font-medium">{a}<span className="transition group-open:rotate-45">+</span></summary>
            <p className="mt-3 text-muted-foreground">{b}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section id="download" className="px-4 pb-4">
      <div className="grain relative isolate overflow-hidden rounded-[2.5rem] bg-sky px-6 py-28 text-center text-primary-foreground">
        <img src={skyUrl} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <Logo className="mx-auto h-14 w-14" />
        <h2 className="mt-6 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">Look up. <span className="font-serif font-normal italic">Breathe out.</span></h2>
        <p className="mx-auto mt-4 max-w-sm opacity-85">Free on iPhone and Android. Your first calm morning is tomorrow.</p>
        <div className="mt-8"><StoreButtons /></div>
      </div>
      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-2 py-8 text-sm text-muted-foreground sm:flex-row">
        <span className="flex items-center gap-2 font-semibold text-foreground"><Logo className="h-5 w-5 text-primary" />Halo</span>
        <span>© 2026 Halo Money Inc. Not a bank.</span>
      </footer>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <Logos />
      <Features />
      <How />
      <Quote />
      <Pricing />
      <Faq />
      <Cta />
    </main>
  );
}
