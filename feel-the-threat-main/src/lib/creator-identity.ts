/** Public attribution only. Add professional links here once the creator confirms them. */
export const CREATOR_NAME = "Jay Sharma";
export const CREATOR_PROFILES: ReadonlyArray<{ label: string; url: string }> = [
  { label: "GitHub", url: "https://github.com/JAY0001-gla" },
];

export const CREATOR_ID = "https://phisplay.vercel.app/#creator";
export const CREATOR_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": CREATOR_ID,
      name: CREATOR_NAME,
      sameAs: CREATOR_PROFILES.map(({ url }) => url),
    },
    {
      "@type": "WebSite",
      "@id": "https://phisplay.vercel.app/#website",
      url: "https://phisplay.vercel.app/",
      name: "PhisPlay",
      description: "An interactive cybersecurity education museum.",
      creator: { "@id": CREATOR_ID },
      inLanguage: "en",
    },
  ],
};
