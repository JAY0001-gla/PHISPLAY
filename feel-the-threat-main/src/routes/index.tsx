import { createFileRoute, Link } from "@tanstack/react-router";
import { socialMeta } from "@/lib/social-metadata";
import { useCompletedRooms } from "@/hooks/use-completed-rooms";
import { PUBLIC_ROOM_COUNT, PUBLIC_WING_SLUGS } from "@/lib/release-policy";
import { ATTACKS } from "@/lib/attacks-data";
import { CREATOR_SCHEMA } from "@/lib/creator-identity";
import {
  ArrowUpRight,
  Eye,
  ShieldAlert,
  ScanLine,
  KeyRound,
  Fingerprint,
} from "@/components/ui/PhisPlayIcons";
import {
  MuseumNav,
  WingGallery,
  CaseArchive,
  GuidePlaque,
  MuseumFooter,
  WingArt,
} from "@/components/museum/Museum";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://phisplay.vercel.app/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(CREATOR_SCHEMA) },
    ],
    meta: [
      { title: "PhisPlay — Experience how cyberattacks manipulate people" },
      { name: "google-site-verification", content: "L39SMTdqUcQ3mJ0D11r5g3r9dXye9EhdD-t6XK__dmM" },
      {
        name: "description",
        content: `Explore ${PUBLIC_ROOM_COUNT} interactive cybersecurity awareness experiences across five museum wings. Explore phishing, social engineering, digital fraud, malware and deepfakes.`,
      },
      ...socialMeta("home", "PhisPlay — The museum of digital manipulation", "Explore 28 interactive cybersecurity awareness experiences across five museum wings."),
      { property: "og:url", content: "https://phisplay.vercel.app/" },
      { property: "og:title", content: "PhisPlay — The museum of digital manipulation" },
      {
        property: "og:description",
        content: "Fictional environments. Real security concepts. Explore how trust is exploited.",
      },
    ],
  }),
  component: Index,
});
function Index() {
  const completed = useCompletedRooms();
  const resume = ATTACKS.find((a) => !completed.has(a.slug));
  return (
    <div className="museum-page">
      <a className="museum-skip" href="#main">
        Skip to content
      </a>
      <MuseumNav completed={completed} home />
      <main id="main">
        <header className="museum-hero">
          <div className="museum-hero-copy">
            <p className="museum-kicker">
              <span className="museum-signal" /> THE INTERACTIVE THREAT MUSEUM
            </p>
            <h1>
              PHIS<span>PLAY</span>
            </h1>
            <p className="museum-manifesto">
              Experience cyber attacks
              <br />
              before they happen.
            </p>
            <p className="museum-hero-description">
              Not a course. Step inside a fictional world where trust, fear, authority and curiosity
              become the lesson.
            </p>
            <div className="museum-release-note">
              <span className="museum-release-version">V1.0 / PUBLIC PROTOTYPE</span>
              <p>Our first public edition. More experiences and refinements are planned.</p>
            </div>
            <div className="museum-actions">
              <a href="#categories" className="museum-primary">
                Enter the museum <ArrowUpRight />
              </a>
              <a href="#simulations" className="museum-secondary">
                Browse all cases <ArrowUpRight />
              </a>
            </div>
            <div className="museum-hero-metrics">
              <div>
                <strong>{String(PUBLIC_WING_SLUGS.length).padStart(2, "0")}</strong>
                <span>WINGS</span>
              </div>
              <div>
                <strong>{PUBLIC_ROOM_COUNT}</strong>
                <span>CASE FILES</span>
              </div>
              <div>
                <strong>{String(completed.size).padStart(2, "0")}</strong>
                <span>EXPERIENCED</span>
              </div>
            </div>
          </div>
          <div className="museum-hero-visual" aria-hidden="true">
            <div className="hero-dossier">
              <p>COLLECTION / 001</p>
              <div className="hero-orbit">
                <span />
                <span />
                <span />
                <div>
                  <Fingerprint />
                </div>
                <i />
                <b />
              </div>
              <p>TRUST IS THE INTERFACE</p>
              <div className="hero-evidence-row">
                <WingArt slug="phishing" />
                <WingArt slug="deepfake" />
                <WingArt slug="malware" />
              </div>
            </div>
            <div className="hero-stamp">
              CONTROLLED
              <br />
              RECONSTRUCTION
            </div>
          </div>
        </header>
        <div className="museum-entry-strip">
          <GuidePlaque>Look closely. The smallest detail can change the entire story.</GuidePlaque>
          <div className="museum-next-case">
            <p className="museum-kicker">
              {completed.size === 0
                ? "FIRST VISIT"
                : resume
                  ? "CONTINUE EXPLORING"
                  : "COLLECTION EXPERIENCED"}
            </p>
            {resume ? (
              <Link to="/a/$slug" params={{ slug: resume.slug }}>
                {resume.name} <ArrowUpRight />
              </Link>
            ) : (
              <a href="#simulations">
                Revisit the archive <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
        <WingGallery completed={completed} />
        <CaseArchive completed={completed} />
        <section className="museum-section museum-anatomy" id="how">
          <div className="museum-section-head">
            <div>
              <p className="museum-kicker">03 / THE ANATOMY OF AN ATTACK</p>
              <h2>
                Curiosity. Suspicion.
                <br />
                Realization.
              </h2>
            </div>
            <p>
              Each room has a different mechanism. The shared purpose is to understand the
              manipulation, not to win a quiz.
            </p>
          </div>
          <div className="anatomy-grid">
            {[
              {
                Icon: Eye,
                t: "Encounter",
                d: "Enter a familiar or technical fictional environment.",
              },
              {
                Icon: ScanLine,
                t: "Investigate",
                d: "Explore the details and compare independent evidence.",
              },
              {
                Icon: KeyRound,
                t: "Decide",
                d: "Take an action, refuse it or examine the alternative.",
              },
              {
                Icon: ShieldAlert,
                t: "Reconstruct",
                d: "Review the consequences, evidence and prevention guidance.",
              },
            ].map((step, i) => (
              <article key={step.t}>
                <span>0{i + 1}</span>
                <step.Icon aria-hidden="true" />
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <MuseumFooter />
    </div>
  );
}
