import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { safeLocalStorage } from "@/lib/storage";
import {
  ArrowUpRight,
  Cable,
  Eye,
  KeyRound,
  ScanLine,
  ShieldAlert,
  Skull,
} from "@/components/ui/PhisPlayIcons";
import { Chiku3D } from "@/components/ui/Chiku3D";
import {
  ATTACKS,
  CATEGORIES,
  TONE_MAP,
  type Attack,
  type CategorySlug,
  type Difficulty,
} from "@/lib/attacks-data";
import { CinematicShell, FadeIn, MotionCard } from "@/components/cinematic";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PhisPlay — Feel cyber attacks before they find you" },
      {
        name: "description",
        content:
          "An interactive cyber attack museum. Experience phishing, UPI scams, OTP fraud & deepfakes safely — through story, psychology, and realistic simulations.",
      },
      { property: "og:title", content: "PhisPlay — Interactive cyber attack experience" },
      {
        property: "og:description",
        content:
          "Not a course. A museum of real-world digital traps you can walk into — and survive.",
      },
    ],
  }),
  component: Index,
});

/* Rooms that are live (playable) — the rest show as "under maintenance" */
const READY_SLUGS = new Set([
  "mirror-login",
  "digital-arrest",
  "telegram-investment",
  "qr-overlay",
  "fake-recruiter",
  "familiar-voice",
  "awaiting-delivery",
  "account-under-review",
  "recruiter-shortcut",
]);

const isReady = (slug: string) => READY_SLUGS.has(slug);

function useCompletedSet() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  useEffect(() => {
    const read = () => {
      const s = new Set<string>();
      for (const k of safeLocalStorage.getKeys()) {
        if (k.startsWith("phisplay_completed_")) {
          s.add(k.replace("phisplay_completed_", ""));
        }
      }
      setCompleted(s);
    };
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, []);

  return completed;
}

function wingProgress(completed: Set<string>, slug: CategorySlug) {
  const ready = ATTACKS.filter((a) => a.category === slug && isReady(a.slug));
  const done = ready.filter((a) => completed.has(a.slug)).length;
  return { done, total: ready.length };
}

function wingIcon(slug: CategorySlug) {
  const first = ATTACKS.find((a) => a.category === slug);
  return first ? first.Icon : KeyRound;
}

function Index() {
  return (
    <CinematicShell className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Nav />
      <Hero />
      <CategoryShowcase />
      <AttackDiscovery />
      <HowItWorks />
      <CtaBand />
      <Footer />
    </CinematicShell>
  );
}

/* ─── NAV ─────────────────────────────────────────────────────────────────── */
function Nav() {
  const completed = useCompletedSet();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const progress = Math.round((completed.size / READY_SLUGS.size) * 100);

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-surface-2 border-b-[3px] border-black shadow-[0_4px_0px_#000]"
          : "bg-background/60 backdrop-blur-sm border-b-[3px] border-black/20",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3.5">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="alert-dot inline-block size-2.5 rounded-full bg-danger animate-pulse" />
          <span className="font-mono text-sm font-black tracking-tighter uppercase">
            PHIS<span className="text-danger">PLAY</span>
          </span>
          <span className="hidden font-mono text-[8px] uppercase tracking-widest text-zinc-600 border border-zinc-700 px-1.5 py-0.5 rounded-sm sm:inline-block group-hover:text-zinc-400 transition-colors">
            Museum
          </span>
        </Link>

        {/* Desktop center links */}
        <div className="hidden items-center gap-7 font-mono text-[10px] uppercase tracking-widest text-zinc-500 lg:flex">
          {/* Wings dropdown */}
          <div className="group relative">
            <a
              href="#categories"
              className="hover:text-foreground transition-colors flex items-center gap-1.5"
            >
              Wings
              <span className="text-[8px] text-zinc-600 group-hover:text-primary transition-colors">
                ▾
              </span>
            </a>
            <div className="invisible absolute left-1/2 top-full z-50 w-[340px] -translate-x-1/2 pt-3 opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200">
              <div className="border-[3px] border-black bg-surface-2 shadow-[6px_6px_0px_#000] p-2">
                <p className="px-3 pb-2 pt-1 font-mono text-[8px] uppercase tracking-widest text-zinc-600 border-b border-zinc-800 mb-1">
                  Enter a wing · {CATEGORIES.length} chambers
                </p>
                {CATEGORIES.map((cat) => {
                  const t = TONE_MAP[cat.tone];
                  const Icon = wingIcon(cat.slug as CategorySlug);
                  const { done, total } = wingProgress(completed, cat.slug as CategorySlug);
                  return (
                    <Link
                      key={cat.slug}
                      to="/c/$slug"
                      params={{ slug: cat.slug } as any}
                      className="flex items-center gap-3 px-3 py-2 hover:bg-surface transition-colors"
                    >
                      <span
                        className={cn(
                          "size-7 shrink-0 rounded-md border-[2px] border-black flex items-center justify-center bg-black/70",
                          t.text,
                        )}
                      >
                        <Icon className="size-3.5" />
                      </span>
                      <span className="flex-1 text-left">
                        <span className="block font-bold text-foreground">{cat.name}</span>
                        <span className="block text-[9px] text-zinc-500 normal-case tracking-normal font-sans">
                          {cat.short}
                        </span>
                      </span>
                      <span className="font-mono text-[9px] text-zinc-500">
                        {total > 0 ? `${done}/${total}` : "—"}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <a
            href="#simulations"
            className="hover:text-foreground transition-colors flex items-center gap-1.5"
          >
            <ShieldAlert className="size-3 text-danger" /> Case Files
          </a>
          <a
            href="#how"
            className="hover:text-foreground transition-colors flex items-center gap-1.5"
          >
            <Eye className="size-3" /> Anatomy
          </a>
        </div>

        <div className="flex items-center gap-3">
          {/* Progress readout */}
          <div className="hidden items-center gap-2 border-[2px] border-black bg-surface-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-400 shadow-[2px_2px_0px_#000] sm:flex">
            <span className="size-1.5 rounded-full bg-danger animate-pulse" />
            Neutralized: {completed.size}/{READY_SLUGS.size}
          </div>

          <a
            href="#simulations"
            className="border-[2px] border-black bg-white px-4 py-2 font-mono text-[10px] uppercase tracking-widest hover:bg-zinc-200 shadow-[2px_2px_0px_#000] hover:translate-y-0.5 hover:shadow-none transition-all text-black font-bold flex items-center gap-1.5"
          >
            Enter <span className="hidden sm:inline">Museum</span>
            <ArrowUpRight className="size-3" />
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="border-[2px] border-black bg-surface-2 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground shadow-[2px_2px_0px_#000] lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Progress bar strip */}
      <div className="h-[3px] w-full bg-black/30">
        <div
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${Math.max(progress, completed.size > 0 ? 2 : 0)}%` }}
        />
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="border-t-[3px] border-black bg-surface-2 shadow-[0_8px_0px_#000] lg:hidden">
          <div className="mx-auto max-w-[1400px] px-6 py-4 space-y-1">
            <a
              href="#categories"
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 font-mono text-xs uppercase tracking-widest text-foreground border-b border-zinc-800"
            >
              // Museum Wings
            </a>
            {CATEGORIES.map((cat) => {
              const t = TONE_MAP[cat.tone];
              const Icon = wingIcon(cat.slug as CategorySlug);
              return (
                <Link
                  key={cat.slug}
                  to="/c/$slug"
                  params={{ slug: cat.slug } as any}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 text-left"
                >
                  <span
                    className={cn(
                      "size-6 rounded flex items-center justify-center bg-black/70",
                      t.text,
                    )}
                  >
                    <Icon className="size-3" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-300">
                    {cat.name}
                  </span>
                </Link>
              );
            })}
            <a
              href="#simulations"
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 font-mono text-xs uppercase tracking-widest text-foreground border-b border-zinc-800"
            >
              // Case Files
            </a>
            <a
              href="#how"
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 font-mono text-xs uppercase tracking-widest text-foreground"
            >
              // Anatomy of an Attack
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─── HERO ────────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <header className="relative overflow-hidden min-h-[92vh] flex flex-col items-center justify-center">
      {/* Soft focal glow behind the wordmark */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vw] h-[42vh] bg-danger/10 blur-[130px] rounded-full" />
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 text-center py-24 md:py-32">
        <FadeIn>
          <p className="inline-flex items-center gap-2 border-[2px] border-black bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-primary shadow-[2px_2px_0px_#000] rotate-[-1deg]">
            <span className="size-1.5 rounded-full bg-danger animate-pulse" />
            Interactive Threat Museum
          </p>
        </FadeIn>

        {/* Focal title */}
        <FadeIn stagger={1}>
          <h1
            className="font-display uppercase leading-none tracking-[0.02em] text-foreground drop-shadow-[8px_8px_0px_#000] mt-8"
            style={{ fontSize: "clamp(64px, 14vw, 210px)" }}
          >
            PHIS<span className="text-danger">PLAY</span>
          </h1>
        </FadeIn>

        <FadeIn stagger={2}>
          <p
            className="mt-6 font-display uppercase leading-[1.2] tracking-widest text-muted-foreground"
            style={{ fontSize: "clamp(15px, 2.2vw, 26px)", textShadow: "2px 2px 0px #000" }}
          >
            Experience cyber attacks before they happen.
          </p>
        </FadeIn>

        <FadeIn stagger={3}>
          <p className="mx-auto mt-5 max-w-2xl text-lg md:text-xl font-hand leading-relaxed text-foreground">
            Not a course. A place to{" "}
            <span className="text-primary font-bold text-2xl rotate-[-3deg] inline-block mx-1">
              feel
            </span>{" "}
            how real attacks work — through story, pressure, and consequence.
          </p>
        </FadeIn>

        {/* Single focal CTA */}
        <FadeIn stagger={3}>
          <a
            href="#categories"
            className="group mt-9 inline-flex items-center gap-2.5 bg-primary px-8 py-4 font-display text-2xl uppercase tracking-widest text-primary-foreground shadow-[5px_5px_0px_#000] border-[3px] border-black hover:translate-y-1 hover:shadow-none hover:bg-primary/90 transition-all rotate-[-1deg]"
          >
            <Skull className="size-6" />
            Enter the Museum
            <ArrowUpRight className="size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </FadeIn>
        <a
          href="#simulations"
          className="mt-5 inline-block font-mono text-[11px] uppercase tracking-widest text-zinc-500 hover:text-primary transition-colors underline underline-offset-4 decoration-dotted"
        >
          or jump straight to a case file →
        </a>

        {/* Guide plaque — floating on desktop, compact below on mobile */}
        <FadeIn stagger={2}>
          <div className="relative mt-10 flex flex-col items-center">
            <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 rotate-[2deg] z-10">
              <div className="relative border-[3px] border-black bg-surface-2 px-5 py-4 shadow-[7px_7px_0px_#000]">
                <div className="absolute -top-3 right-4 border-[2px] border-black bg-black px-2 py-0.5 font-mono text-[8px] uppercase tracking-widest text-primary">
                  Guide Online
                </div>
                <div className="flex items-center gap-4">
                  <Chiku3D size="md" accent="#FF4D4D" className="shrink-0" />
                  <div className="text-left max-w-[160px]">
                    <p className="font-hand text-xl text-primary font-bold tracking-wider leading-none">
                      CHIKU
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] text-muted-foreground uppercase tracking-widest leading-relaxed">
                      "Pick a wing. I'll be right there."
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:hidden inline-flex items-center gap-4 border-[3px] border-black bg-surface-2 px-5 py-3.5 shadow-[5px_5px_0px_#000] rotate-[1deg]">
              <Chiku3D size="sm" accent="#FF4D4D" className="shrink-0" />
              <div className="text-left">
                <p className="font-hand text-xl text-primary font-bold tracking-wider leading-none">
                  CHIKU
                </p>
                <p className="mt-1 font-mono text-[9px] text-muted-foreground uppercase tracking-widest">
                  "Pick a wing — I'll be right there."
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </header>
  );
}

/* ─── MUSEUM WINGS (division of rooms) ────────────────────────────────────── */
function CategoryShowcase() {
  const completed = useCompletedSet();

  const isCategoryLocked = (slug: CategorySlug) => {
    if ((slug === "financial-fraud" || slug === "malware") && completed.size < 1) return true;
    if (slug === "deepfake" && completed.size < 3) return true;
    return false;
  };

  return (
    <section
      id="categories"
      className="scroll-mt-16"
      style={{ background: "oklch(0.16 0.004 240 / 0.6)" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <FadeIn>
          <p className="font-mono text-xl uppercase tracking-widest text-foreground font-black mb-4 rotate-[1deg] inline-block bg-surface border-[3px] border-black px-3 py-1 shadow-[4px_4px_0px_#000]">
            // THE EXHIBITION
          </p>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight leading-none mb-4 text-foreground drop-shadow-[4px_4px_0px_#000]">
            MUSEUM WINGS
          </h2>
          <p className="text-sm text-zinc-500 max-w-lg mb-4">
            Five wings. Each isolates a specific human vulnerability. Enter at your own risk.
          </p>
          <div className="mb-12 flex items-center gap-4">
            <div className="h-[3px] w-24 bg-primary" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
              {completed.size}/{READY_SLUGS.size} rooms neutralized
            </span>
          </div>
        </FadeIn>

        {/* Full-width category grid — 3 columns on desktop, 2 on tablet */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {CATEGORIES.map((cat, i) => {
            const t = TONE_MAP[cat.tone];
            const locked = isCategoryLocked(cat.slug as CategorySlug);
            const attackCount = ATTACKS.filter((a) => a.category === cat.slug).length;
            const Icon = wingIcon(cat.slug as CategorySlug);
            const { done, total } = wingProgress(completed, cat.slug as CategorySlug);

            return (
              <FadeIn key={cat.slug} stagger={i}>
                <div
                  className={cn(
                    "group relative rounded-none border-[3px] border-black p-0 transition-all duration-200 mt-6",
                    locked
                      ? "bg-zinc-900/50 opacity-50 shadow-[6px_6px_0px_#000]"
                      : "bg-surface shadow-[6px_6px_0px_#000] hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000] hover:bg-surface-2",
                  )}
                >
                  {/* Folder Tab */}
                  <div className="absolute -top-[27px] left-[-3px] border-[3px] border-b-0 border-black bg-surface px-4 py-1 font-mono text-[10px] uppercase font-bold tracking-widest">
                    WING: {cat.slug.slice(0, 4).toUpperCase()}
                  </div>
                  {/* Stamped Classification */}
                  <div
                    className={cn(
                      "absolute top-4 right-4 border-[2px] border-black px-2 py-0.5 font-mono text-[8px] uppercase tracking-widest font-bold rotate-[4deg]",
                      locked ? "text-zinc-600 bg-zinc-900" : `bg-black/80 ${t.text}`,
                    )}
                  >
                    {locked ? "SEALED" : "UNCLASSIFIED"}
                  </div>

                  {locked ? (
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="size-12 rounded-xl flex items-center justify-center shadow-lg bg-zinc-950 text-zinc-600">
                            <Icon className="size-5" />
                          </div>
                          <div>
                            <h3 className="font-display text-xl leading-tight">
                              {cat.chamberName}
                            </h3>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-600 mt-0.5">
                              {attackCount} simulations · {cat.emotion}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[8px] uppercase tracking-widest text-red-500/70 bg-red-950/50 px-2 py-0.5 rounded shadow-inner">
                          🔒 locked
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                        {cat.description}
                      </p>
                      <p className="font-mono text-[9px] text-zinc-700 uppercase tracking-widest">
                        Complete {cat.slug === "deepfake" ? "3" : "1"} simulations to unlock wing
                      </p>
                    </div>
                  ) : (
                    <Link to="/c/$slug" params={{ slug: cat.slug } as any} className="block p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              "size-12 rounded-xl flex items-center justify-center shadow-lg bg-black/80 border-2 border-black",
                              t.text,
                            )}
                          >
                            <Icon className="size-5" />
                          </div>
                          <div>
                            <h3 className="font-display text-xl leading-tight group-hover:text-primary transition-colors">
                              {cat.chamberName}
                            </h3>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-600 mt-0.5">
                              {attackCount} simulations · {cat.emotion}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                        {cat.description}
                      </p>

                      {/* Per-wing progress */}
                      <div className="mb-5">
                        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-600 mb-1.5">
                          <span>
                            {total > 0 ? `Entered ${done}/${total}` : "Chamber under construction"}
                          </span>
                          {total > 0 && (
                            <span className={t.text}>{Math.round((done / total) * 100)}%</span>
                          )}
                        </div>
                        <div className="h-1.5 w-full bg-black/40 border border-black/60 overflow-hidden">
                          <div
                            className={cn("h-full transition-all duration-500", t.bg)}
                            style={{
                              width: total > 0 ? `${(done / total) * 100}%` : "8%",
                            }}
                          />
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase font-bold tracking-widest text-foreground group-hover:text-primary transition-colors border-b-2 border-primary pb-0.5">
                        ENTER WING <ArrowUpRight className="size-3.5" />
                      </span>
                    </Link>
                  )}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── CASE FILES — rooms grouped by wing ──────────────────────────────────── */
function AttackDiscovery() {
  const completed = useCompletedSet();
  const [lvl, setLvl] = useState<Difficulty | "All">("All");

  const filtered = useMemo(() => ATTACKS.filter((a) => lvl === "All" || a.level === lvl), [lvl]);

  // Group attacks by museum wing
  const grouped = useMemo(() => {
    const groups: { cat: (typeof CATEGORIES)[number]; attacks: Attack[] }[] = [];
    for (const cat of CATEGORIES) {
      const attacks = filtered.filter((a) => a.category === cat.slug);
      if (attacks.length > 0) groups.push({ cat, attacks });
    }
    return groups;
  }, [filtered]);

  return (
    <section id="simulations" className="scroll-mt-16">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-hand text-xl uppercase tracking-widest text-zinc-400 font-bold mb-2 rotate-[-2deg] inline-block">
                // Choose your simulation
              </p>
              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight leading-none text-foreground drop-shadow-[3px_3px_0px_#000]">
                THE CASE FILES
              </h2>
              <p className="mt-3 text-sm text-zinc-500 max-w-md">
                Every room is grouped inside its wing. Each one teaches through interaction — not
                slides.
              </p>
            </div>

            {/* Difficulty filter */}
            <div className="flex items-center gap-2">
              <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-600 mr-2">
                Clearance:
              </span>
              {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLvl(l)}
                  className={cn(
                    "rounded-lg px-4 py-2 font-mono text-[10px] uppercase tracking-widest transition-all",
                    lvl === l
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "bg-surface text-zinc-400 hover:text-foreground hover:bg-surface-2 shadow-md",
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="space-y-16">
          {grouped.map(({ cat, attacks }) => {
            const t = TONE_MAP[cat.tone];
            const Icon = wingIcon(cat.slug as CategorySlug);
            return (
              <div key={cat.slug}>
                {/* Wing header */}
                <FadeIn>
                  <div className="flex items-center gap-4 mb-6">
                    <span
                      className={cn(
                        "size-10 shrink-0 rounded-lg border-[2px] border-black flex items-center justify-center bg-black/70 shadow-[3px_3px_0px_#000]",
                        t.text,
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-display text-2xl md:text-3xl uppercase tracking-wide text-foreground">
                          {cat.name}
                        </h3>
                        <span
                          className={cn(
                            "font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded border border-black",
                            t.bg,
                            t.text,
                          )}
                        >
                          {attacks.length} rooms
                        </span>
                      </div>
                      <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-600 mt-0.5">
                        {cat.chamberName} · {cat.atmosphere}
                      </p>
                    </div>
                    <Link
                      to="/c/$slug"
                      params={{ slug: cat.slug } as any}
                      className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 hover:text-primary transition-colors flex items-center gap-1 shrink-0"
                    >
                      Enter wing <ArrowUpRight className="size-3" />
                    </Link>
                  </div>
                </FadeIn>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {attacks.map((a, i) => (
                    <AttackCard
                      key={a.slug}
                      a={a}
                      index={i}
                      completed={completed.has(a.slug)}
                      completedCount={completed.size}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-2xl bg-surface-2 p-12 text-center shadow-inner">
            <p className="text-zinc-500 text-sm">No simulations match this difficulty level.</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── ATTACK CARD ─────────────────────────────────────────────────────────── */
function AttackCard({
  a,
  index = 0,
  completed = false,
  completedCount = 0,
}: {
  a: Attack;
  index?: number;
  completed?: boolean;
  completedCount?: number;
}) {
  const cat = CATEGORIES.find((c) => c.slug === a.category)!;
  const t = TONE_MAP[cat.tone];

  const isUnderMaintenance = !isReady(a.slug);
  const isLocked =
    (a.level === "Intermediate" && completedCount < 1) ||
    (a.level === "Advanced" && completedCount < 3);

  if (isUnderMaintenance) {
    return (
      <FadeIn stagger={Math.min(index, 6)}>
        <div className="flex flex-col gap-3 rounded-xl bg-surface p-5 opacity-45 select-none h-full shadow-[4px_4px_0px_#000] border-2 border-black">
          <div className="flex items-center justify-between">
            <div className="size-10 rounded-xl flex items-center justify-center bg-black/50 shadow-inner text-amber-500">
              <a.Icon className="size-5" />
            </div>
            <span className="font-mono text-[8px] uppercase tracking-widest text-amber-500/80">
              🚧
            </span>
          </div>
          <h3 className="font-display text-lg leading-tight text-zinc-600">{a.name}</h3>
          <p className="text-xs text-zinc-700 leading-snug">{a.level} · Under Maintenance</p>
        </div>
      </FadeIn>
    );
  }

  if (isLocked) {
    return (
      <FadeIn stagger={Math.min(index, 6)}>
        <div className="flex flex-col gap-3 rounded-xl bg-surface p-5 opacity-45 select-none h-full shadow-[4px_4px_0px_#000] border-2 border-black">
          <div className="flex items-center justify-between">
            <div className="size-10 rounded-xl flex items-center justify-center bg-black/50 shadow-inner text-zinc-700">
              <a.Icon className="size-5" />
            </div>
            <span className="font-mono text-[8px] uppercase tracking-widest text-red-500/50">
              🔒
            </span>
          </div>
          <h3 className="font-display text-lg leading-tight text-zinc-600">{a.name}</h3>
          <p className="text-xs text-zinc-700 leading-snug">
            {a.level} · Complete more simulations
          </p>
        </div>
      </FadeIn>
    );
  }

  return (
    <FadeIn stagger={Math.min(index, 6)}>
      <MotionCard
        as={Link}
        to="/a/$slug"
        params={{ slug: a.slug } as any}
        className="group relative flex flex-col gap-0 bg-surface shadow-[6px_6px_0px_#000] border-[3px] border-black p-0 transition-all duration-200 hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000] hover:bg-surface-2 cursor-pointer text-left h-full overflow-hidden"
      >
        {/* Colored Threat Level Indicator on top */}
        <div className={cn("h-1 w-full", t.bg)} />

        <div className="p-5 flex flex-col flex-1 gap-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={cn("size-8 flex items-center justify-center", t.text)}>
                <a.Icon className="size-5" />
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">
                  Case File
                </p>
                <p className="font-mono text-[10px] uppercase tracking-widest font-bold text-foreground">
                  #{a.slug.substring(0, 8).toUpperCase()}
                </p>
              </div>
            </div>
            <span
              className={cn(
                "font-mono text-[9px] uppercase tracking-widest flex items-center gap-1 border-[1.5px] px-1.5 py-0.5",
                completed
                  ? "text-emerald-400 border-emerald-500/40 bg-emerald-950/30"
                  : "text-zinc-600 border-zinc-800",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full animate-pulse",
                  completed ? "bg-emerald-400" : "bg-red-500/50",
                )}
              />
              {completed ? "Experienced" : a.level}
            </span>
          </div>

          {/* Body */}
          <div className="mt-2">
            <h3 className="font-display text-2xl leading-tight text-foreground uppercase tracking-wide">
              {a.name}
            </h3>
            {/* Wing + emotion tags */}
            <div className="mt-2 flex items-center gap-1.5 flex-wrap">
              <span
                className={cn(
                  "font-mono text-[8px] uppercase tracking-widest px-1.5 py-0.5 rounded border border-black",
                  t.bg,
                  t.text,
                )}
              >
                {cat.short}
              </span>
              <span className="font-mono text-[8px] uppercase tracking-widest px-1.5 py-0.5 rounded border border-zinc-800 text-zinc-500">
                {a.emotionCategory}
              </span>
            </div>
            <p className="mt-2 text-sm text-zinc-500 font-hand leading-relaxed">{a.hook}</p>
          </div>

          {/* Footer */}
          <div className="mt-auto pt-4 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">
              V/ {a.trapped} VICTIMS
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
              INVESTIGATE <ArrowUpRight className="size-3" />
            </span>
          </div>
        </div>
      </MotionCard>
    </FadeIn>
  );
}

/* ─── HOW IT WORKS ────────────────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "THE HOOK",
      d: "The trap is set. A highly personalized, real-world scenario designed specifically to bypass your logical defenses.",
      Icon: Cable,
    },
    {
      n: "02",
      t: "THE ILLUSION",
      d: "Total immersion. Interact with pixel-perfect clones of UPI apps, corporate emails, and video calls. Feel the pressure.",
      Icon: ShieldAlert,
    },
    {
      n: "03",
      t: "THE DECISION",
      d: "A ticking clock. Do you hit send? Trust your gut, or pay the price. Your instinct is the lesson.",
      Icon: Eye,
    },
    {
      n: "04",
      t: "THE REVELATION",
      d: "The veil lifts. We break down the exact psychological levers the attacker pulled to manipulate your dopamine and fear.",
      Icon: KeyRound,
    },
    {
      n: "05",
      t: "THE FALLOUT",
      d: "The attacker's perspective. Watch a cinematic replay of the breach. See exactly how your data was exfiltrated.",
      Icon: ScanLine,
    },
  ];

  return (
    <section id="how" className="scroll-mt-16">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
        <FadeIn>
          <div className="bg-surface text-foreground p-3 rotate-[-1deg] inline-block mb-6 shadow-[4px_4px_0px_#000] border-[3px] border-black">
            <p className="font-hand text-xl uppercase tracking-widest font-black">
              // The Anatomy of an Attack
            </p>
          </div>
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight leading-none mb-16 text-foreground drop-shadow-[3px_3px_0px_#000]">
            YOU ARE THE TARGET.
          </h2>
        </FadeIn>

        <div className="relative mt-8">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-6 left-6 right-6 h-[1px] bg-border/50 hidden lg:block" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 relative">
            {steps.map((s, i) => (
              <FadeIn key={s.n} stagger={i}>
                <div className="flex flex-row lg:flex-col gap-6 lg:gap-8 relative group">
                  {/* Timeline node */}
                  <div className="flex-none w-12 h-12 rounded-none bg-surface shadow-lg flex items-center justify-center text-zinc-600 z-10 transition-colors group-hover:text-primary group-hover:bg-primary/5 relative">
                    <s.Icon className="size-5" />
                    {/* Active pulse on hover */}
                    <div className="absolute inset-0 border border-primary opacity-0 group-hover:opacity-100 group-hover:animate-ping" />
                  </div>

                  {/* Vertical connecting line for mobile */}
                  {i !== steps.length - 1 && (
                    <div className="absolute top-12 left-6 bottom-[-3rem] w-[1px] bg-border/50 lg:hidden" />
                  )}

                  {/* Content */}
                  <div className="pt-1 lg:pt-0">
                    <span className="font-mono text-[10px] text-zinc-600 mb-1 block">
                      PHASE {s.n}
                    </span>
                    <h3 className="font-display text-3xl mb-2 text-foreground uppercase">{s.t}</h3>
                    <p className="text-sm text-zinc-500 font-hand leading-relaxed max-w-[200px]">
                      {s.d}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA BAND ────────────────────────────────────────────────────────────── */
function CtaBand() {
  return (
    <section className="relative border-y-[3px] border-black bg-surface-2">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20 text-center">
        <FadeIn>
          <p className="font-mono text-[10px] uppercase tracking-widest text-primary mb-3">
            // Your turn
          </p>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight leading-none text-foreground drop-shadow-[4px_4px_0px_#000]">
            THE MUSEUM IS OPEN.
          </h2>
          <p className="mt-4 font-hand text-xl text-muted-foreground max-w-md mx-auto">
            Walk in. Feel the trap. Walk out smarter.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#categories"
              className="inline-flex items-center gap-2 bg-primary px-7 py-3.5 font-display text-xl uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] border-[3px] border-black hover:translate-y-1 hover:shadow-none transition-all rotate-[-1deg]"
            >
              <Skull className="size-5" /> Enter the Wings
            </a>
            <a
              href="#simulations"
              className="inline-flex items-center gap-2 border-[3px] border-black bg-surface px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all rotate-[1deg]"
            >
              Jump to a Case File <ArrowUpRight className="size-4" />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─── FOOTER ──────────────────────────────────────────────────────────────── */
function Footer() {
  const completed = useCompletedSet();

  const featured = ATTACKS.filter((a) => isReady(a.slug)).slice(0, 4);

  return (
    <footer className="bg-background border-t-[3px] border-black mt-20">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1.2fr_1fr]">
          {/* Brand + progress */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="alert-dot inline-block size-2.5 rounded-full bg-danger animate-pulse" />
              <span className="font-mono text-sm font-black uppercase tracking-tighter">
                PHIS<span className="text-danger">PLAY</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-zinc-500 leading-relaxed font-mono">
              Experience cyber attacks before they happen. Every room is sandboxed — nothing leaves
              your browser.
            </p>

            <div className="mt-6 max-w-xs">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-500 mb-1.5">
                <span>Your clearance</span>
                <span className="text-danger">
                  {completed.size}/{READY_SLUGS.size}
                </span>
              </div>
              <div className="h-1.5 w-full bg-black/40 border border-black/60 overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${(completed.size / READY_SLUGS.size) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Museum Wings — real links */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-zinc-300 font-bold border-b border-border/50 pb-2">
              Museum Wings
            </p>
            <ul className="space-y-2.5 font-mono uppercase tracking-wider text-[11px]">
              {CATEGORIES.map((cat) => {
                const t = TONE_MAP[cat.tone];
                return (
                  <li key={cat.slug}>
                    <Link
                      to="/c/$slug"
                      params={{ slug: cat.slug } as any}
                      className="text-zinc-500 hover:text-white hover:pl-2 transition-all flex items-center gap-2"
                    >
                      <span className={cn("size-1.5 rounded-full", t.bg, "bg-current")} />
                      {cat.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Featured case files — real links */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-zinc-300 font-bold border-b border-border/50 pb-2">
              Case Files
            </p>
            <ul className="space-y-2.5 font-mono uppercase tracking-wider text-[11px]">
              {featured.map((a) => (
                <li key={a.slug}>
                  <Link
                    to="/a/$slug"
                    params={{ slug: a.slug } as any}
                    className="text-zinc-500 hover:text-white hover:pl-2 transition-all flex items-center gap-2"
                  >
                    <span className="text-danger opacity-50">&gt;</span> {a.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="#simulations"
                  className="text-zinc-500 hover:text-white hover:pl-2 transition-all flex items-center gap-2"
                >
                  <span className="text-danger opacity-50">&gt;</span> All case files
                </a>
              </li>
            </ul>
          </div>

          {/* The museum */}
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-zinc-300 font-bold border-b border-border/50 pb-2">
              The Museum
            </p>
            <ul className="space-y-2.5 font-mono uppercase tracking-wider text-[11px]">
              <li>
                <a
                  href="#how"
                  className="text-zinc-500 hover:text-white hover:pl-2 transition-all flex items-center gap-2"
                >
                  <span className="text-danger opacity-50">&gt;</span> How rooms work
                </a>
              </li>
              <li>
                <a
                  href="mailto:curator@phisplay.com"
                  className="text-zinc-500 hover:text-white hover:pl-2 transition-all flex items-center gap-2"
                >
                  <span className="text-danger opacity-50">&gt;</span> Curator contact
                </a>
              </li>
              <li>
                <a
                  href="mailto:exhibit@phisplay.com"
                  className="text-zinc-500 hover:text-white hover:pl-2 transition-all flex items-center gap-2"
                >
                  <span className="text-danger opacity-50">&gt;</span> Suggest an exhibit
                </a>
              </li>
              <li>
                <span className="text-zinc-600 flex items-center gap-2">
                  <span className="text-danger opacity-50">&gt;</span> Sandbox: no data stored
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 pt-6 font-mono text-[9px] uppercase tracking-widest text-zinc-600 md:flex-row md:items-center border-t border-border/30">
          <span>© 2026 PhisPlay. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-danger animate-pulse" />
            Educational simulations only — real techniques, zero real damage.
          </span>
        </div>
      </div>
    </footer>
  );
}
