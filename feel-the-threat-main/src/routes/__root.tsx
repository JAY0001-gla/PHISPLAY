import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { PageTransition } from "@/components/cinematic";
import { CREATOR_NAME } from "@/lib/creator-identity";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="max-w-md w-full bg-surface border-[4px] border-black p-10 shadow-[8px_8px_0px_#000] relative">
        <div className="absolute -top-[16px] left-[20px] bg-red-600 text-white font-mono text-[10px] uppercase tracking-widest font-bold px-3 py-1 border-[2px] border-black shadow-[2px_2px_0px_#000]">
          ERR: 404
        </div>
        <h1 className="text-6xl font-display text-foreground mt-4">Signal lost</h1>
        <p className="mt-4 text-sm text-zinc-400 font-mono leading-relaxed border-l-[2px] border-red-500/50 pl-3">
          This sector got disconnected from the grid. The file you are looking for does not exist in
          the archive.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center border-[3px] border-black bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all w-full"
          >
            Return to Base
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  if (import.meta.env.DEV) {
    console.error(error);
  }
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <div className="max-w-md w-full bg-surface border-[4px] border-black p-10 shadow-[8px_8px_0px_#000] relative">
        <div className="absolute -top-[16px] left-[20px] bg-amber-500 text-black font-mono text-[10px] uppercase tracking-widest font-bold px-3 py-1 border-[2px] border-black shadow-[2px_2px_0px_#000]">
          SYSTEM FAULT
        </div>
        <h1 className="text-4xl font-display text-foreground mt-4">Critical Error</h1>
        <p className="mt-4 text-sm text-zinc-400 font-mono leading-relaxed border-l-[2px] border-amber-500/50 pl-3">
          The case could not be loaded. Your saved progress is unaffected.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center border-[3px] border-black bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all w-full"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border-[3px] border-black bg-surface-2 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all w-full"
          >
            Abort to Base
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: CREATOR_NAME },
      { title: "PhisPlay — Interactive cyber attack experience museum" },
      {
        name: "description",
        content:
          "Experience how cyberattacks manipulate people through 28 controlled, interactive cybersecurity reconstructions.",
      },
      { property: "og:title", content: "PhisPlay — Feel cyber attacks before they find you" },
      {
        property: "og:description",
        content:
          "An interactive museum of digital traps. Story, psychology, consequence — sandbox-safe.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "PhisPlay" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg", sizes: "any" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Special+Elite&family=Kalam:wght@400;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <PageTransition>
        <Outlet />
      </PageTransition>
    </QueryClientProvider>
  );
}
