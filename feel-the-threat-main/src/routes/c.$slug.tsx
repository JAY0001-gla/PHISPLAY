import { useState, useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ShieldAlert } from "@/components/ui/PhisPlayIcons";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { cn } from "@/lib/utils";
import {
  attacksByCategory,
  getCategory,
  TONE_MAP,
  CATEGORIES,
  type Attack,
  type Category,
  type CategorySlug,
} from "@/lib/attacks-data";
import { CinematicShell, FadeIn, MotionCard } from "@/components/cinematic";
import { RoomAtmosphere } from "@/components/experience";

// NOTE: loaders must stay fully serializable — Attack objects embed React
// `Icon` components, which crash SSR dehydration (seroval). Resolve the
// rich objects on the client instead; the loader only validates the slug.
type LoaderData = { slug: string };

export const Route = createFileRoute("/c/$slug")({
  loader: ({ params }): LoaderData => {
    const cat = getCategory(params.slug);
    if (!cat) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const cat = getCategory(params.slug);
    return {
      meta: cat
        ? [
            { title: `${cat.chamberName} — PhisPlay` },
            { name: "description", content: cat.description },
            { property: "og:title", content: `${cat.chamberName} — PhisPlay` },
            { property: "og:description", content: cat.description },
          ]
        : [{ title: "PhisPlay" }],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background text-foreground grid place-items-center px-6">
      <div className="text-center">
        <h1 className="font-display text-6xl">Wing not found</h1>
        <p className="mt-4 font-hand text-lg text-muted-foreground">
          This room isn't in the museum yet.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 border-[3px] border-black bg-primary px-5 py-3 font-mono text-xs uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all"
        >
          <ArrowLeft className="size-4" /> Back to museum
        </Link>
      </div>
    </div>
  ),
  component: CategoryPage,
});

import { safeLocalStorage } from "@/lib/storage";

function CategoryPage() {
  const { slug } = Route.useLoaderData() as LoaderData;
  const cat = getCategory(slug)!;
  const attacks = attacksByCategory(cat.slug as CategorySlug);
  const t = TONE_MAP[cat.tone];
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const fetchProgress = () => {
      const keys = safeLocalStorage.getKeys();
      const completed = keys.filter((k) => k.startsWith("phisplay_completed_")).length;
      setCompletedCount(completed);
    };
    fetchProgress();
    window.addEventListener("storage", fetchProgress);
    return () => window.removeEventListener("storage", fetchProgress);
  }, []);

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
          <div className="flex items-center gap-4">
            <span className="hidden sm:flex items-center gap-2 border-[2px] border-black bg-surface px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-zinc-400 shadow-[2px_2px_0px_#000]">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              Neutralized: {completedCount}/9
            </span>
            <Link
              to="/"
              className="motion-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="size-3" /> All wings
            </Link>
          </div>
        </div>
      </nav>

      <header className="relative">
        <FadeIn className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex items-center gap-4 border-[3px] border-black bg-surface-2 px-6 py-4 shadow-[4px_4px_0px_#000] rotate-[-1deg] inline-flex mb-8">
            <Chiku3D size="md" accent="#FF4D4D" className="shrink-0" />
            <div className="text-left">
              <p className="font-hand text-xl text-primary font-bold tracking-wider leading-none">CHIKU</p>
              <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mt-1">
                "I'll guide you through the {cat.name}. Remember, everything here targets your {cat.emotion}."
              </p>
            </div>
          </div>
          <br/>
          <span
            className={`inline-block border-[2px] border-black px-2 py-0.5 font-mono text-[10px] uppercase font-bold tracking-widest shadow-[2px_2px_0px_#000] rotate-[2deg] ${t.bg} ${t.text}`}
          >
            DOSSIER: {cat.short}
          </span>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {cat.atmosphere}
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-tight md:text-7xl">
            {cat.chamberName}
          </h1>
          <p className="mt-6 max-w-2xl font-hand text-xl text-muted-foreground">
            {cat.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <ShieldAlert className="size-3.5 text-primary" /> {attacks.length} live simulations
            </span>
            <span>Emotion target · {cat.emotion}</span>
          </div>
        </FadeIn>
      </header>

      <section className="relative">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="mb-8 max-w-xl font-hand text-lg text-muted-foreground">
            Each simulation is a self-contained story: setup → interact → decide → reveal → replay.
            Nothing here collects real credentials.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {attacks.map((a) => {
              const isReady =
                a.slug === "mirror-login" ||
                a.slug === "digital-arrest" ||
                a.slug === "telegram-investment" ||
                a.slug === "qr-overlay" ||
                a.slug === "fake-recruiter" ||
                a.slug === "awaiting-delivery" ||
                a.slug === "account-under-review" ||
                a.slug === "familiar-voice" ||
                a.slug === "recruiter-shortcut";

              const isUnderMaintenance = !isReady;

              const isLocked =
                (a.level === "Intermediate" && completedCount < 1) ||
                (a.level === "Advanced" && completedCount < 3);

              if (isUnderMaintenance) {
                return (
                  <div
                    key={a.slug}
                    className="group relative flex flex-col gap-0 bg-surface shadow-[6px_6px_0px_#000] border-[3px] border-black rounded-none p-0 select-none opacity-50 overflow-hidden h-full mt-6"
                  >
                    <div className="absolute -top-[27px] left-[-3px] border-[3px] border-b-0 border-black bg-surface px-4 py-1 font-mono text-[10px] uppercase font-bold tracking-widest">
                      FILE: {a.slug.slice(0,4)}
                    </div>
                    <div className="p-5 flex flex-col flex-1 gap-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="size-8 flex items-center justify-center text-amber-600">
                            <a.Icon className="size-5" />
                          </div>
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-amber-500/80">
                              MAINTENANCE
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-widest font-bold text-zinc-500">
                              #{a.slug.substring(0, 8).toUpperCase()}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-2">
                        <h3 className="font-display text-2xl leading-tight text-zinc-500 uppercase tracking-wide">
                          {a.name}
                        </h3>
                        <p className="mt-2 text-sm text-zinc-600 font-hand leading-relaxed">
                          This simulation chamber is currently under active construction.
                        </p>
                      </div>
                      <div className="mt-auto pt-4 flex items-center justify-between">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">
                          {a.level}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-widest text-amber-500 bg-amber-950/50 shadow-inner px-2 py-0.5 rounded">
                          🚧 OFFLINE
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }

              if (isLocked) {
                const required = a.level === "Intermediate" ? "1" : "3";
                return (
                  <div
                    key={a.slug}
                    className="group relative flex flex-col gap-0 bg-surface shadow-[6px_6px_0px_#000] border-[3px] border-black rounded-none p-0 select-none opacity-50 overflow-hidden h-full mt-6"
                  >
                    <div className="absolute -top-[27px] left-[-3px] border-[3px] border-b-0 border-black bg-surface px-4 py-1 font-mono text-[10px] uppercase font-bold tracking-widest">
                      FILE: {a.slug.slice(0,4)}
                    </div>
                    <div className="p-5 flex flex-col flex-1 gap-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="size-8 flex items-center justify-center text-zinc-600">
                            <a.Icon className="size-5" />
                          </div>
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">
                              SEC-LOCKED
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-widest font-bold text-zinc-500">
                              #{a.slug.substring(0, 8).toUpperCase()}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-2">
                        <h3 className="font-display text-2xl leading-tight text-zinc-500 uppercase tracking-wide">
                          {a.name}
                        </h3>
                        <p className="mt-2 text-sm text-zinc-600 font-hand leading-relaxed">
                          Clear clearance level {a.level} to unlock.
                        </p>
                      </div>
                      <div className="mt-auto pt-4 flex items-center justify-between">
                        <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-600">
                          {a.level}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-widest text-red-500 bg-red-950/50 shadow-inner px-2 py-0.5 rounded">
                          🔒 {required} REQ
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <MotionCard
                  key={a.slug}
                  as={Link}
                  to="/a/$slug"
                  params={{ slug: a.slug } as any}
                  className="group relative flex flex-col gap-0 bg-surface rounded-none border-[3px] border-black shadow-[6px_6px_0px_#000] p-0 transition-all duration-200 hover:-translate-y-1 hover:shadow-[10px_10px_0px_#000] hover:bg-surface-2 cursor-pointer text-left h-full overflow-hidden mt-6"
                >
                  <div className="absolute -top-[27px] left-[-3px] border-[3px] border-b-0 border-black bg-surface px-4 py-1 font-mono text-[10px] uppercase font-bold tracking-widest group-hover:bg-surface-2 transition-colors">
                    FILE: {a.slug.slice(0,4)}
                  </div>
                  <div className="p-5 flex flex-col flex-1 gap-4">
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
                      <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-600 flex items-center gap-1">
                        <span className="size-1.5 rounded-full bg-red-500/50 animate-pulse" />
                        {a.level}
                      </span>
                    </div>
                    <div className="mt-2">
                      <h3 className="font-display text-2xl leading-tight text-foreground uppercase tracking-wide">
                        {a.name}
                      </h3>
                      <p className="mt-2 text-sm text-zinc-500 font-hand leading-relaxed">
                        {a.hook}
                      </p>
                    </div>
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
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative bg-surface">
        <FadeIn className="mx-auto max-w-7xl px-6 py-16">
          <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
            Other chambers
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.slug !== cat.slug).map((c, i) => (
              <FadeIn
                key={c.slug}
                as={Link}
                to="/c/$slug"
                params={{ slug: c.slug } as any}
                stagger={i}
                className="motion-btn glass-panel rounded-md px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
              >
                {c.chamberName}
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </section>
    </CinematicShell>
  );
}
