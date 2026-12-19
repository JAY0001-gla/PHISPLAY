import { createFileRoute, Link } from "@tanstack/react-router";
import { socialMeta } from "@/lib/social-metadata";
import { useCompletedRooms } from "@/hooks/use-completed-rooms";
import { PUBLIC_ROOM_COUNT, PUBLIC_WING_SLUGS } from "@/lib/release-policy";
import { CREATOR_NAME, CREATOR_ID, PHISPLAY_LINKEDIN_URL } from "@/lib/creator-identity";
import { MuseumNav, MuseumFooter } from "@/components/museum/Museum";
import { ArrowUpRight } from "@/components/ui/PhisPlayIcons";

const url = "https://phisplay.vercel.app/about";
const title = "About PhisPlay — Interactive Cybersecurity Awareness";
const description =
  "Discover PhisPlay, the interactive cybersecurity awareness museum created by Jay Sharma. Learn how digital manipulation works through decision-based experiences.";

export const Route = createFileRoute("/about")({
  head: () => ({
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      ...socialMeta("about", title, description),
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": url + "#page",
        url,
        name: title,
        description,
        isPartOf: { "@id": "https://phisplay.vercel.app/#website" },
        about: { "@id": "https://phisplay.vercel.app/#brand" },
        creator: { "@id": CREATOR_ID },
        inLanguage: "en",
      }),
    }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const completed = useCompletedRooms();
  return (
    <div className="museum-page">
      <a className="museum-skip" href="#main">Skip to content</a>
      <MuseumNav completed={completed} />
      <main id="main">
        <header className="museum-hero">
          <div className="museum-hero-copy">
            <p className="museum-kicker">THE MISSION / PHISPLAY</p>
            <h1>About <span>PhisPlay</span></h1>
            <p className="museum-manifesto">Awareness begins before the click.</p>
            <p className="museum-hero-description">
              PhisPlay is an interactive cybersecurity awareness museum created by {CREATOR_NAME}.
              It helps visitors recognize digital manipulation by experiencing the pressure,
              decisions and consequences behind common cyber threats.
            </p>
            <div className="museum-actions">
              <Link to="/" hash="simulations" className="museum-primary">
                Explore the museum <ArrowUpRight aria-hidden="true" />
              </Link>
              <a href={PHISPLAY_LINKEDIN_URL} className="museum-secondary" target="_blank" rel="noopener noreferrer">
                Follow PhisPlay <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div className="museum-hero-metrics">
              <div><strong>{PUBLIC_ROOM_COUNT}</strong><span>CASE FILES</span></div>
              <div><strong>{PUBLIC_WING_SLUGS.length}</strong><span>MUSEUM WINGS</span></div>
              <div><strong>V1.0</strong><span>PUBLIC EDITION</span></div>
            </div>
          </div>
          <div className="museum-hero-visual" aria-hidden="true">
            <div className="hero-dossier">
              <p>MISSION / 001</p>
              <div className="hero-orbit"><span /><span /><span /><div>PP</div><i /><b /></div>
              <p>UNDERSTAND. RECOGNIZE. RESPOND.</p>
            </div>
          </div>
        </header>
        <section className="museum-section museum-anatomy">
          <div className="museum-section-head">
            <div><p className="museum-kicker">01 / WHY WE EXIST</p><h2>Beyond the warning.</h2></div>
            <p>Knowing a warning sign is not always the same as recognizing it under pressure.
              PhisPlay offers a controlled environment to practice examining evidence and making informed decisions.</p>
          </div>
          <div className="anatomy-grid">
            {[
              ["Encounter", "Explore a simulated situation inspired by digital threats."],
              ["Investigate", "Examine clues, inconsistencies and signs of manipulation."],
              ["Decide", "Choose a response and see its modeled consequences."],
              ["Reflect", "Review prevention guidance and what the experience teaches."],
            ].map(([name, copy], i) => (
              <article key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>
        <section className="museum-section">
          <div className="museum-section-head">
            <div><p className="museum-kicker">02 / THE COLLECTION</p><h2>Five threat environments.</h2></div>
            <p>Explore phishing, social engineering, financial fraud, malware and AI-enabled deception through individual case files.</p>
          </div>
          <div className="museum-actions">
            <Link to="/" hash="categories" className="museum-primary">Browse all wings <ArrowUpRight aria-hidden="true" /></Link>
            <Link to="/a/$slug" params={{slug:"digital-arrest"}} className="museum-secondary">Digital arrest case <ArrowUpRight aria-hidden="true" /></Link>
            <Link to="/a/$slug" params={{slug:"mirror-login"}} className="museum-secondary">Mirror Login case <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </section>
        <section className="museum-section">
          <div className="museum-section-head">
            <div><p className="museum-kicker">03 / TRUST & SAFETY</p><h2>Learn without real-world risk.</h2></div>
            <p>The experiences are educational simulations, not live attacks or real payment services.
              Never enter actual credentials, OTPs or payment information. Progress may be saved locally
              in your browser. PhisPlay is not a substitute for professional incident response.</p>
          </div>
        </section>
        <section className="museum-section">
          <div className="museum-section-head">
            <div><p className="museum-kicker">04 / THE CREATOR</p><h2>{CREATOR_NAME}</h2></div>
            <p>PhisPlay is an independent educational project created by Jay Sharma, with a focus on making cybersecurity awareness experiential and accessible. The first public edition is available to explore, with further refinements planned.</p>
          </div>
          <div className="museum-actions">
            <a className="museum-secondary" href="https://github.com/jay-sharma001/PHISPLAY" target="_blank" rel="noopener noreferrer">Project repository <ArrowUpRight aria-hidden="true" /></a>
            <a className="museum-secondary" href={PHISPLAY_LINKEDIN_URL} target="_blank" rel="noopener noreferrer">Official LinkedIn <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </section>
      </main>
      <MuseumFooter />
    </div>
  );
}
