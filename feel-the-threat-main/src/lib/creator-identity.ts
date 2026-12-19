/** Public attribution only. Add professional links here once the creator confirms them. */
export const CREATOR_NAME = "Jay Sharma";
export const CREATOR_PROFILES: ReadonlyArray<{ label: string; url: string }> = [
  { label: "GitHub", url: "https://github.com/jay-sharma001" },
];

export const PHISPLAY_LINKEDIN_URL = "https://www.linkedin.com/company/145560202/";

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
      "@type": "Brand",
      "@id": "https://phisplay.vercel.app/#brand",
      name: "PhisPlay",
      url: "https://phisplay.vercel.app/",
      logo: "https://phisplay.vercel.app/favicon.png",
      sameAs: [PHISPLAY_LINKEDIN_URL],
      description: "An interactive cybersecurity awareness museum.",
    },
    {
      "@type": "WebSite",
      "@id": "https://phisplay.vercel.app/#website",
      url: "https://phisplay.vercel.app/",
      name: "PhisPlay",
      alternateName: ["PhisPlay Cybersecurity Museum", "phisplay.vercel.app"],
      description: "PhisPlay is an interactive cybersecurity awareness platform created by Jay Sharma. Explore digital manipulation, phishing, social engineering, financial fraud, malware and deepfakes through decision-based experiences.",
      about: { "@id": "https://phisplay.vercel.app/#brand" },
      creator: { "@id": CREATOR_ID },
      inLanguage: "en",
    },
  ],
};
