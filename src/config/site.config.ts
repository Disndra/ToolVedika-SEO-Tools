export const siteConfig = {
  name: "ToolVedika SEO Tools",
  brandName: "ToolVedika",
  domain: "seo.toolvedika.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://seo.toolvedika.com",
  tagline: "Every Tool. One Place.",
  footerTagline: "Making everyday digital tasks simpler.",
  homepageTitle: "Free Online SEO Tools – Meta, Keywords, Technical & Schema | ToolVedika",
  description:
    "Improve your website's search engine optimization with free tools for meta tags, keywords, technical SEO, structured data and content analysis. No registration required.",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-W674VXHR",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  },
  social: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
    twitter: process.env.NEXT_PUBLIC_TWITTER_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  },
  exploreToolVedika: [
    { label: "Home", href: "https://toolvedika.com" },
    { label: "PDF Tools", href: "https://pdf.toolvedika.com" },
    { label: "Image Tools", href: "https://image.toolvedika.com" },
    { label: "Calculator Tools", href: "https://calc.toolvedika.com" },
    { label: "Developer Tools", href: "https://code.toolvedika.com" },
    { label: "Text Tools", href: "https://text.toolvedika.com" },
    { label: "Converter Tools", href: "https://convert.toolvedika.com" },
    { label: "SEO Tools", href: "https://seo.toolvedika.com" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Terms & Conditions", href: "/terms/" },
    { label: "Disclaimer", href: "/disclaimer/" },
  ],
} as const;
