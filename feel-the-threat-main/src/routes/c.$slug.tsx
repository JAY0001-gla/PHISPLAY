import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { socialMeta } from "@/lib/social-metadata";
import { searchPage, searchSchema } from "@/lib/search-metadata";
import { getCategory } from "@/lib/attacks-data";
import { isPublicWing } from "@/lib/release-policy";
import { useCompletedRooms } from "@/hooks/use-completed-rooms";
import { ArrowLeft } from "@/components/ui/PhisPlayIcons";
import {
  MuseumNav,
  WingHeader,
  CaseArchive,
  GuidePlaque,
  MuseumFooter,
} from "@/components/museum/Museum";
type LoaderData = { slug: string };
export const Route = createFileRoute("/c/$slug")({
  loader: ({ params }): LoaderData => {
    const cat = getCategory(params.slug);
    if (!cat || !isPublicWing(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const cat = getCategory(params.slug);
    if (!cat || !isPublicWing(params.slug)) return { meta: [{ title: "Wing unavailable — PhisPlay" }, { name: "robots", content: "noindex" }] };
    const page = searchPage(params.slug, cat.name, cat.description, "c");
    return {
      links: [{ rel: "canonical", href: page.url }],
      meta: [{ title: page.title }, { name: "description", content: page.description }, { property: "og:title", content: page.title }, { property: "og:description", content: page.description }, { property: "og:url", content: page.url }, ...socialMeta("wing-" + params.slug, page.title, page.description)],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(searchSchema(page)) }],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-background text-foreground grid place-items-center px-6">
      <div className="text-center">
        <h1 className="font-display text-6xl">Wing not found</h1>
        <p className="mt-4 font-hand text-lg text-muted-foreground">
          This wing does not exist in the museum archive.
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

function CategoryPage() {
  const { slug } = Route.useLoaderData() as LoaderData;
  const cat = getCategory(slug)!;
  const completed = useCompletedRooms();
  return (
    <div className="museum-page">
      <a className="museum-skip" href="#main">
        Skip to content
      </a>
      <MuseumNav completed={completed} />
      <main id="main">
        <WingHeader cat={cat} completed={completed} />
        <div className="museum-entry-strip">
          <GuidePlaque>
            Every case in this wing is a distinct controlled reconstruction. Take your time and
            inspect the evidence.
          </GuidePlaque>
        </div>
        <CaseArchive completed={completed} wing={slug} />
      </main>
      <MuseumFooter />
    </div>
  );
}
