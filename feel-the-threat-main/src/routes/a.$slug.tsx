import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { socialMeta } from "@/lib/social-metadata";
import { searchPage, searchSchema } from "@/lib/search-metadata";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { PUBLIC_ROOM_SLUGS, isPublicRoom } from "@/lib/release-policy";
import { ArrowLeft, ArrowUpRight, ShieldAlert } from "@/components/ui/PhisPlayIcons";
import {
  getAttack,
  getCategory,
  TONE_MAP,
} from "@/lib/attacks-data";
import { BRIEFINGS } from "@/lib/briefings-data";
import { CinematicShell, FadeIn } from "@/components/cinematic";
import { RoomAtmosphere } from "@/components/experience/RoomAtmosphere";
import { RoomErrorBoundary } from "@/components/experience/RoomErrorBoundary";
const SimulationExperience = lazy(() => import("@/components/experience/SimulationExperience").then((m) => ({ default: m.SimulationExperience })));

// NOTE: loaders must stay fully serializable — Attack objects embed React
// `Icon` components, which crash SSR dehydration (seroval). Resolve the
// rich objects on the client instead; the loader only validates the slug.
type LoaderData = { slug: string };

export const Route = createFileRoute("/a/$slug")({
  loader: ({ params }): LoaderData => {
    const attack = getAttack(params.slug);
    if (!attack || !isPublicRoom(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const attack = getAttack(params.slug);
    if (!attack || !isPublicRoom(params.slug)) return { meta: [{ title: "Room unavailable — PhisPlay" }, { name: "robots", content: "noindex" }] };
    const page = searchPage(params.slug, attack.name, attack.hook, "a");
    const category = getCategory(attack.category);
    return {
      links: [{ rel: "canonical", href: page.url }],
      meta: [{ title: page.title }, { name: "description", content: page.description }, { property: "og:title", content: page.title }, { property: "og:description", content: page.description }, { property: "og:url", content: page.url }, ...socialMeta("room-" + params.slug, page.title, page.description)],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(searchSchema(page, category)) }],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background text-foreground grid place-items-center px-6">
      <div className="text-center">
        <h1 className="font-display text-4xl sm:text-6xl">Room unavailable</h1>
        <p className="mt-4 text-muted-foreground">This exhibit does not exist in the museum archive.</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 border-[3px] border-black bg-primary px-5 py-3 font-mono text-xs uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all"
        >
          <ArrowLeft className="size-4" /> Back to museum
        </Link>
      </div>
    </div>
  ),
  component: AttackPage,
});

function AttackPage() {
  const { slug } = Route.useLoaderData() as LoaderData;
  return <AttackCase key={slug} slug={slug} />;
}

// Keep the dialog and its timers scoped to a single room, including same-route navigation.
function AttackCase({ slug }: { slug: string }) {
  const attack = getAttack(slug)!;
  const cat = getCategory(attack.category)!;
  const t = TONE_MAP[cat.tone];
  const nextSlug = PUBLIC_ROOM_SLUGS[(PUBLIC_ROOM_SLUGS.indexOf(slug as (typeof PUBLIC_ROOM_SLUGS)[number]) + 1) % PUBLIC_ROOM_SLUGS.length];
  const nextAttack = getAttack(nextSlug);
  
  const [isActive, setIsActive] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);

  const startRef = useRef<HTMLButtonElement>(null);
  const exitRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isActive) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    exitRef.current?.focus();
    // Native media controls and removed stage elements can move focus outside the dialog.
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      setIsActive(false);
      setSessionKey(k => k + 1);
      requestAnimationFrame(() => startRef.current?.focus());
    };
    document.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", escape); };
  }, [isActive]);

  const handleStart = () => {
    setIsActive(true);
  };

  const handleExit = () => {
    setIsActive(false);
    setSessionKey(k => k + 1);
    requestAnimationFrame(() => startRef.current?.focus());
  };

  return (
    <CinematicShell className="relative min-h-screen bg-background text-foreground font-sans">
      <RoomAtmosphere cat={cat} />
      <div inert={isActive}>
      <nav className="sticky top-0 z-50 bg-surface-2 border-b-[3px] border-black shadow-[0_4px_0px_#000]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="alert-dot inline-block size-2.5 rounded-full bg-primary" />
            <span className="font-mono text-sm font-bold tracking-tighter uppercase">
              PhisPlay<span className="text-muted-foreground"> //</span> museum
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              hash="categories"
              className="motion-link inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-primary"
            >
              <ArrowLeft className="size-3" /> All Wings
            </Link>
            <span className="text-zinc-700 font-mono text-[10px]">/</span>
            <Link
              to="/c/$slug"
              params={{ slug: cat.slug }}
              className="motion-link inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-foreground font-bold hover:text-primary"
            >
              <ArrowLeft className="size-3" /> {cat.name}
            </Link>
          </div>
        </div>
      </nav>

      <header className="relative">
        <FadeIn className="mx-auto max-w-7xl px-6 py-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Simulation chamber · {cat.emotion}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div
              className={`grid size-12 place-items-center rounded ${t.bg} ${t.text} ring-1 ${t.ring}`}
            >
              <attack.Icon className="size-6" />
            </div>
            <div>
              <Link
                to="/c/$slug"
                params={{ slug: cat.slug }}
                className={`font-mono text-[10px] uppercase tracking-widest ${t.text}`}
              >
                {cat.chamberName}
              </Link>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Level · {attack.level}
              </p>
            </div>
          </div>
          <h1 className="mt-6 font-display text-4xl sm:text-6xl tracking-tight md:text-7xl text-foreground drop-shadow-[3px_3px_0px_#000]">{attack.name}</h1>
          <p className="mt-4 max-w-2xl font-hand text-xl text-muted-foreground">{attack.hook}</p>
          <div className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <ShieldAlert className="size-3.5 text-primary" />
            Controlled reconstruction · sandbox-safe
          </div>

          <div className="mt-8">
            <button
              ref={startRef}
              type="button"
              onClick={handleStart}
              className="group inline-flex items-center gap-2.5 rounded-none bg-primary px-4 sm:px-8 py-4 font-display text-lg sm:text-2xl uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] border-[3px] border-black hover:translate-y-1 hover:shadow-[0px_0px_0px_#000] transition-all rotate-[-1deg]"
            >
              ENTER EXPERIENCE
              <ArrowUpRight className="size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>
          <p className="qa-room-entry-note">Explore at your own pace. You can refuse a request, inspect the environment or exit at any time. Nothing here accesses a real account or device.</p>
          <div className="qa-room-navigation"><Link to="/" hash="simulations">Return to case archive</Link>{nextAttack && <Link to="/a/$slug" params={{slug:nextAttack.slug}}>Next case: {nextAttack.name} <ArrowUpRight className="size-4"/></Link>}</div>
        </FadeIn>
      </header>

      {/* Optional briefing avoids spoiling the room before entry. */}
      {!isActive && BRIEFINGS[attack.slug] && (
        <details className="relative bg-surface">
          <summary className="mx-auto max-w-7xl px-6 py-6 cursor-pointer font-mono text-sm text-foreground">Optional case briefing · contains spoilers</summary>
          <div className="mx-auto max-w-7xl px-6 py-12">
            <FadeIn>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                {/* Left Column */}
                <div className="space-y-10">
                  <div>
                    <div className="bg-surface border-[3px] border-black text-foreground px-3 py-1.5 rotate-[-1deg] inline-block mb-4 shadow-[4px_4px_0px_#000]">
                      <h2 className="font-hand text-xl uppercase tracking-widest font-black">
                        // Tactical Overview
                      </h2>
                    </div>
                    <p className="text-base text-zinc-400 leading-relaxed font-hand">
                      {BRIEFINGS[attack.slug].overview}
                    </p>
                  </div>
                  <div>
                    <div className="bg-surface border-[3px] border-black text-foreground px-3 py-1.5 rotate-[1deg] inline-block mb-4 shadow-[4px_4px_0px_#000]">
                      <h2 className="font-hand text-xl uppercase tracking-widest font-black">
                        // The Bait
                      </h2>
                    </div>
                    <p className="text-base text-zinc-400 leading-relaxed font-hand">
                      {BRIEFINGS[attack.slug].theBait}
                    </p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <div className="bg-background border-[3px] border-black p-6 rounded-none shadow-[6px_6px_0px_#000] relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
                      <ShieldAlert className="size-32" />
                    </div>
                    <h2 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-3 flex items-center gap-2 border-b border-border/50 pb-2">
                      <span className="size-1.5 rounded-none bg-red-500 animate-pulse" />
                      CONTEXT // Documented pattern
                    </h2>
                    <p className="text-sm text-zinc-300 leading-relaxed relative z-10 pt-2 font-mono">
                      "{BRIEFINGS[attack.slug].realWorldExample}"
                    </p>
                  </div>

                  <div className="bg-surface-2 border-[3px] border-black p-6 rounded-none shadow-[6px_6px_0px_#000] mt-6">
                    <h2 className="font-mono text-[10px] uppercase tracking-widest text-primary mb-3 border-b border-primary/20 pb-2">
                      EXPLOIT VECTOR
                    </h2>
                    <p className="text-sm text-zinc-300 leading-relaxed pt-2 font-mono">
                      {BRIEFINGS[attack.slug].emotionalTarget}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </details>
      )}

      </div>
      {/* ISOLATED FULL-SCREEN OVERLAY */}
      {isActive && (
        <div ref={dialogRef} onKeyDown={(event) => {
          if (event.key === "Escape" && !event.defaultPrevented) { event.preventDefault(); handleExit(); return; }
          if (event.key !== "Tab") return;
          const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, audio[controls], [tabindex]:not([tabindex="-1"])',
          ) ?? []).filter((element) => element.getClientRects().length > 0 && !element.closest('[inert], [aria-hidden="true"]') && element.tabIndex >= 0);
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first && last) {
            event.preventDefault(); last.focus();
          } else if (!event.shiftKey && document.activeElement === last && first) {
            event.preventDefault(); first.focus();
          }
        }} role="dialog" aria-modal="true" aria-label={`${attack.name} simulation`} className="qa-room-dialog fixed inset-0 z-[100] bg-background text-foreground flex flex-col overflow-hidden">
          <div className="flex-none flex flex-wrap gap-2 items-center justify-between px-3 sm:px-6 py-3 border-b-[3px] border-black bg-surface-2 z-50 shadow-[0_4px_0px_#000]">
            <div className="flex items-center gap-3">
              <span className="flex size-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Active Session: <span className="text-foreground font-bold">{attack.name}</span>
              </span>
            </div>
            <button
              ref={exitRef}
              type="button"
              onClick={handleExit}
              className="inline-flex items-center gap-2 rounded-none border-[2px] border-black bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground shadow-[2px_2px_0px_#000] hover:bg-danger hover:text-danger-foreground transition-all"
            >
              <ArrowLeft className="size-3" /> Exit Room
            </button>
          </div>
          <p className="flex-none px-3 py-2 text-xs text-amber-200 bg-surface border-b border-border" role="note">Educational simulation only. Use fictional information; never enter real passwords, OTPs or payment details.</p>
          <div className="flex-1 min-h-0 overflow-y-auto relative bg-surface/20">
            <div className="mx-auto max-w-[1500px] px-4 sm:px-6 py-5 sm:py-8 min-h-full">
              <RoomErrorBoundary onExit={handleExit}>
              <Suspense fallback={<p role="status" className="p-6 font-mono text-muted-foreground">Opening case file…</p>}>
                <SimulationExperience key={`${slug}:${sessionKey}`} attack={attack} cat={cat} />
              </Suspense>
              </RoomErrorBoundary>
            </div>
          </div>
        </div>
      )}
    </CinematicShell>
  );
}
