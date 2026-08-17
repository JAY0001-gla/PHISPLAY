import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, ShieldAlert } from "@/components/ui/PhisPlayIcons";
import {
  getAttack,
  getCategory,
  TONE_MAP,
  type Attack,
  type Category,
} from "@/lib/attacks-data";
import { BRIEFINGS } from "@/lib/briefings-data";
import { CinematicShell, FadeIn } from "@/components/cinematic";
import { RoomAtmosphere, SimulationExperience } from "@/components/experience";

// NOTE: loaders must stay fully serializable — Attack objects embed React
// `Icon` components, which crash SSR dehydration (seroval). Resolve the
// rich objects on the client instead; the loader only validates the slug.
type LoaderData = { slug: string };

export const Route = createFileRoute("/a/$slug")({
  loader: ({ params }): LoaderData => {
    const attack = getAttack(params.slug);
    if (!attack) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const attack = getAttack(params.slug);
    return {
      meta: attack
        ? [
            { title: `${attack.name} — PhisPlay simulation` },
            { name: "description", content: attack.hook },
            { property: "og:title", content: `${attack.name} — PhisPlay` },
            { property: "og:description", content: attack.hook },
          ]
        : [{ title: "PhisPlay" }],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background text-foreground grid place-items-center px-6">
      <div className="text-center">
        <h1 className="font-display text-6xl">Simulation not found</h1>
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
  const attack = getAttack(slug)!;
  const cat = getCategory(attack.category)!;
  const t = TONE_MAP[cat.tone];
  
  const [isActive, setIsActive] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);

  const handleStart = () => {
    setIsActive(true);
  };

  const handleExit = () => {
    setIsActive(false);
    setSessionKey(k => k + 1);
  };

  return (
    <CinematicShell className="relative min-h-screen bg-background text-foreground font-sans">
      <RoomAtmosphere cat={cat} />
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
          <h1 className="mt-6 font-display text-6xl tracking-tight md:text-7xl text-foreground drop-shadow-[3px_3px_0px_#000]">{attack.name}</h1>
          <p className="mt-4 max-w-2xl font-hand text-xl text-muted-foreground">{attack.hook}</p>
          <div className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <ShieldAlert className="size-3.5 text-primary" />
            {attack.trapped} people felt this trap · sandbox-safe
          </div>

          <div className="mt-8">
            <button
              onClick={handleStart}
              className="group inline-flex items-center gap-2.5 rounded-none bg-primary px-8 py-4 font-display text-2xl uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] border-[3px] border-black hover:translate-y-1 hover:shadow-[0px_0px_0px_#000] transition-all rotate-[-1deg]"
            >
              INITIALIZE ENVIRONMENT
              <ArrowUpRight className="size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
          </div>
        </FadeIn>
      </header>

      {/* BRIEFING SECTION */}
      {!isActive && BRIEFINGS[attack.slug] && (
        <section className="relative bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-20">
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
                      EVIDENCE // Real World Case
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
        </section>
      )}

      {/* ISOLATED FULL-SCREEN OVERLAY */}
      {isActive && (
        <div className="fixed inset-0 z-[100] bg-background text-foreground flex flex-col overflow-hidden animate-in fade-in duration-500">
          <div className="flex-none flex items-center justify-between px-6 py-4 border-b-[3px] border-black bg-surface-2 z-50 shadow-[0_4px_0px_#000]">
            <div className="flex items-center gap-3">
              <span className="flex size-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Active Session: <span className="text-foreground font-bold">{attack.name}</span>
              </span>
            </div>
            <button
              onClick={handleExit}
              className="inline-flex items-center gap-2 rounded-none border-[2px] border-black bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground shadow-[2px_2px_0px_#000] hover:bg-danger hover:text-danger-foreground transition-all"
            >
              <ArrowLeft className="size-3" /> Exit Room
            </button>
          </div>
          <div className="flex-1 overflow-y-auto relative bg-surface/20">
            <div className="mx-auto max-w-5xl px-6 py-8 h-full">
              <SimulationExperience key={sessionKey} attack={attack} cat={cat} />
            </div>
          </div>
        </div>
      )}
    </CinematicShell>
  );
}
