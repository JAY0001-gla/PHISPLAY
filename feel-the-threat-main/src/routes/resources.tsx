import { createFileRoute, Link } from "@tanstack/react-router";
import { socialMeta } from "@/lib/social-metadata";
import { useCompletedRooms } from "@/hooks/use-completed-rooms";
import { MuseumNav, MuseumFooter } from "@/components/museum/Museum";
import { ArrowUpRight, ShieldAlert } from "@/components/ui/PhisPlayIcons";
import { AWARENESS_GUIDES } from "@/lib/awareness-guides";

const url = "https://phisplay.vercel.app/resources";
const title = "Cybersecurity Awareness Resources & Scam Prevention | PhisPlay";
const description = "Practical guides to phishing, digital arrest, UPI fraud, fake jobs, AI impersonation and device security, with interactive PhisPlay experiences and official reporting resources.";

export const Route = createFileRoute("/resources")({
  head: () => ({
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      ...socialMeta("resources", title, description),
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": url + "#page",
        url, name: title, description,
        isPartOf: { "@id": "https://phisplay.vercel.app/#website" },
        inLanguage: "en",
      }),
    }],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  const completed = useCompletedRooms();
  return (
    <div className="museum-page">
      <a className="museum-skip" href="#main">Skip to content</a>
      <MuseumNav completed={completed} />
      <main id="main">
        <header className="museum-section">
          <div className="museum-section-head">
            <div><p className="museum-kicker">PHISPLAY / FIELD MANUAL</p><h1 className="font-display text-4xl sm:text-6xl">Cyber awareness resources.</h1></div>
            <p>Recognize the warning signs. Verify before acting. Practice the decisions through the museum's interactive experiences.</p>
          </div>
          <div className="museum-actions"><a className="museum-primary" href="#reporting">Report a real incident <ArrowUpRight aria-hidden="true" /></a><Link className="museum-secondary" to="/" hash="simulations">Explore case files <ArrowUpRight aria-hidden="true" /></Link></div>
        </header>
        <nav className="museum-section" aria-label="Resource topics">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {AWARENESS_GUIDES.map((guide, i) => <a className="museum-secondary" key={guide.id} href={"#" + guide.id}><span>0{i+1} / {guide.title}</span><ArrowUpRight aria-hidden="true" /></a>)}
          </div>
        </nav>
        {AWARENESS_GUIDES.map((guide,i) => (
          <section className="museum-section scroll-mt-28" id={guide.id} key={guide.id}>
            <div className="museum-section-head"><div><p className="museum-kicker">FIELD GUIDE / 0{i+1}</p><h2>{guide.title}</h2></div><p>{guide.summary}</p></div>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="border border-border bg-surface p-5 sm:p-7"><h3 className="font-mono text-sm font-bold uppercase tracking-wider text-primary">Warning signs</h3><ul className="mt-4 list-disc pl-5 space-y-3 text-sm leading-relaxed text-foreground">{guide.signals.map(signal=><li key={signal}>{signal}</li>)}</ul></article>
              <article className="border border-border bg-surface p-5 sm:p-7"><h3 className="font-mono text-sm font-bold uppercase tracking-wider text-primary">What to do</h3><ol className="mt-4 list-decimal pl-5 space-y-3 text-sm leading-relaxed text-foreground">{guide.actions.map(action=><li key={action}>{action}</li>)}</ol></article>
            </div>
            <div className="mt-4 border-l-2 border-primary bg-surface-2 p-5"><h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Everyday example</h3><p className="mt-2 text-sm leading-relaxed">{guide.example}</p></div>
            <div className="museum-actions mt-5 flex-wrap">{guide.rooms.map(room=><Link key={room.slug} className="museum-secondary" to="/a/$slug" params={{slug:room.slug}}>Practice: {room.name} <ArrowUpRight aria-hidden="true"/></Link>)}</div>
            <p className="mt-4 text-sm text-muted-foreground">Further reading: <a className="underline underline-offset-4 hover:text-foreground" href={guide.source.url} target="_blank" rel="noopener noreferrer">{guide.source.name}</a>.</p>
          </section>
        ))}
        <section className="museum-section scroll-mt-28" id="reporting">
          <div className="border border-primary bg-surface p-6 sm:p-9">
            <ShieldAlert className="size-8 text-primary" aria-hidden="true"/>
            <p className="museum-kicker mt-3">REAL INCIDENT / INDIA</p>
            <h2 className="font-display text-3xl sm:text-4xl mt-2">If you suspect cyber fraud.</h2>
            <p className="mt-4 max-w-3xl leading-relaxed">Stop communicating with the suspected scammer. For financial cyber fraud, contact your bank or payment provider immediately and call India's national helpline <strong>1930</strong>. Save relevant messages, transaction IDs and receipts; report through the National Cyber Crime Reporting Portal. Recovery is not guaranteed.</p>
            <div className="museum-actions mt-5"><a className="museum-primary" href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">Official reporting portal <ArrowUpRight aria-hidden="true"/></a><a className="museum-secondary" href="tel:1930">Call 1930 (India)</a></div>
            <p className="mt-4 text-sm text-muted-foreground">PhisPlay is an educational platform, not a reporting service or law enforcement agency. Never submit real credentials or payments in an experience.</p>
          </div>
        </section>
      </main>
      <MuseumFooter />
    </div>
  );
}
