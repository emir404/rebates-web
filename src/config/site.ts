/**
 * Central site configuration.
 * Single source of truth for metadata, URLs, and navigation.
 * Copy/values are placeholders — fill in as the product is finalized.
 */
export const siteConfig = {
  name: "Rebates.ai",
  description: "Rebates.ai landing page.",
  url: "https://rebates.ai",
  ogImage: "https://rebates.ai/opengraph-image.png",
  links: {
    twitter: "https://x.com/rebatesai",
    github: "https://github.com/rebatesai",
  },
  // Header navigation.
  nav: [
    { title: "How it works", href: "#how-it-works" },
    { title: "Docs", href: "#docs" },
    { title: "Trust", href: "#trust" },
  ] as Array<{ title: string; href: string }>,
};

export type SiteConfig = typeof siteConfig;
