import { describe, expect, it } from "vitest";
import { seoToolsRegistry, getToolBySlug } from "@/config/tools.config";
import { categoriesConfig } from "@/config/categories.config";
import { escapeHtml, escapeXml, isValidHttpUrl } from "@/lib/seo/escape";
import {
  analyzeHtmlMetaTags,
  checkMetaLength,
  generateCanonicalOutput,
  generateMetaRobotsOutput,
  generateMetaTagsHtml,
  generateOpenGraphHtml,
  generateTwitterCardHtml,
} from "@/lib/seo/meta";
import {
  analyzeContentLength,
  analyzeHeadingStructure,
  analyzeKeywordDensity,
  analyzeKeywordFrequency,
  analyzeReadability,
  checkKeywordPositionInContent,
  cleanKeywordList,
  generateKeywordPermutations,
  generateLongTailCombinations,
  groupKeywordsLocally,
  mergeKeywordLists,
} from "@/lib/seo/keywords";
import {
  analyzeUrlStructure,
  cleanUrlParameters,
  extractLinksFromHtml,
  generateHreflangOutput,
  generateHtmlSitemap,
  generateRedirectRules,
  generateRobotsTxt,
  generateSeoSlug,
  generateXmlSitemap,
  testRobotsTxtRule,
  validateHreflangTags,
  validateRobotsTxt,
  validateXmlSitemap,
} from "@/lib/seo/technical";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildEventSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildPersonSchema,
  buildProductSchema,
  buildRecipeSchema,
  buildVideoSchema,
  buildWebApplicationSchema,
  validateJsonLdInput,
} from "@/lib/seo/schema";
import {
  analyzeAnchorText,
  analyzeImageAltText,
  buildSearchOperatorQuery,
  buildUtmUrl,
  parseUtmUrl,
  runHtmlSeoAudit,
} from "@/lib/seo/utilities";

describe("SEO Tool Registry Integrity", () => {
  it("contains exactly 60 unique SEO tools across 5 categories", () => {
    expect(seoToolsRegistry).toHaveLength(60);
    const ids = new Set(seoToolsRegistry.map((t) => t.id));
    const slugs = new Set(seoToolsRegistry.map((t) => t.slug));
    expect(ids.size).toBe(60);
    expect(slugs.size).toBe(60);

    const validCats = new Set(categoriesConfig.map((c) => c.id));
    for (const tool of seoToolsRegistry) {
      expect(validCats.has(tool.category)).toBe(true);
      expect(tool.howToUse.length).toBeGreaterThan(0);
      expect(tool.faqs.length).toBeGreaterThan(0);
      for (const rel of tool.relatedSlugs) {
        expect(getToolBySlug(rel)).toBeDefined();
      }
    }
  });
});

describe("Escaping & URL Validation", () => {
  it("escapes HTML and XML special characters safely", () => {
    expect(escapeHtml(`<script>"alert('x')" & </script>`)).toBe(
      "&lt;script&gt;&quot;alert(&#39;x&#39;)&quot; &amp; &lt;/script&gt;"
    );
    expect(escapeXml(`https://example.com/?a=1&b='2'`)).toBe(
      "https://example.com/?a=1&amp;b=&apos;2&apos;"
    );
    expect(isValidHttpUrl("https://seo.toolvedika.com/")).toBe(true);
    expect(isValidHttpUrl("/relative/path")).toBe(false);
    expect(isValidHttpUrl("javascript:alert(1)")).toBe(false);
  });
});

describe("Meta Tags & SERP Tools", () => {
  it("generates escaped meta tags and analyzes HTML meta tags", () => {
    const html = generateMetaTagsHtml({
      title: 'SEO & "Tools"',
      description: "Free <SEO> tools",
      canonicalUrl: "https://seo.toolvedika.com/",
      author: "ToolVedika",
      language: "en",
      robotsIndex: "index",
      robotsFollow: "follow",
      ogEnabled: true,
      ogType: "website",
      ogSiteName: "ToolVedika",
      ogImage: "https://seo.toolvedika.com/og.png",
      twitterEnabled: true,
      twitterCard: "summary_large_image",
      twitterSite: "toolvedika",
    });

    expect(html).toContain("<title>SEO &amp; &quot;Tools&quot;</title>");
    expect(html).toContain('content="@toolvedika"');

    const analyzed = analyzeHtmlMetaTags(`<html lang="en"><head>${html}</head></html>`);
    expect(analyzed.canonical).toBe("https://seo.toolvedika.com/");
    expect(analyzed.robots).toBe("index, follow");
  });

  it("checks title/description lengths, OG, Twitter, canonical, and robots", () => {
    expect(checkMetaLength("Free Online SEO Tools | ToolVedika", "title").status).toBe("optimal");
    expect(checkMetaLength("", "description").status).toBe("empty");
    expect(
      generateOpenGraphHtml({
        type: "website",
        title: "Test",
        description: "Desc",
        url: "https://example.com",
        siteName: "Ex",
        image: "https://example.com/a.png",
        imageAlt: "Alt",
        locale: "en_US",
      })
    ).toContain('og:image:alt" content="Alt"');
    expect(
      generateTwitterCardHtml({
        card: "summary",
        title: "T",
        description: "D",
        image: "",
        imageAlt: "",
        site: "@x",
        creator: "y",
      })
    ).toContain('content="@y"');
    expect(
      generateCanonicalOutput({
        url: "https://example.com/Path?utm_source=x",
        stripQuery: true,
        forceTrailingSlash: true,
        lowercasePath: true,
      }).normalizedUrl
    ).toBe("https://example.com/path/");
    expect(
      generateMetaRobotsOutput({
        botName: "googlebot",
        index: "noindex",
        follow: "follow",
        noarchive: true,
        nosnippet: false,
        noimageindex: false,
        maxSnippet: "120",
        maxImagePreview: "large",
      }).htmlTag
    ).toContain("noindex, follow, noarchive, max-snippet:120, max-image-preview:large");
  });
});

describe("Keyword & Content SEO Tools", () => {
  it("analyzes density, frequency, position, readability, headings, and Unicode", () => {
    const sample = "<h1>Café SEO Guide</h1><p>Technical SEO helps café websites load fast. Technical SEO is practical.</p>";
    const density = analyzeKeywordDensity(sample, { filterStopWords: true, targetPhrase: "technical seo" });
    expect(density.totalWords).toBeGreaterThan(10);
    expect(density.targetMatch?.count).toBe(2);

    const freq = analyzeKeywordFrequency(sample, "café, technical seo");
    expect(freq.targets[0].count).toBe(2);
    expect(freq.targets[1].count).toBe(2);

    const pos = checkKeywordPositionInContent(sample, "café");
    expect(pos.results[0].found).toBe(true);
    expect(pos.results[0].firstWordIndex).toBe(1);

    const headings = analyzeHeadingStructure("<h1>A</h1><h3>Skipped</h3>");
    expect(headings.warnings.some((w) => w.includes("Skipped"))).toBe(true);

    const read = analyzeReadability("Short sentences are easy to read. Clear writing helps everyone.");
    expect(read.fleschReadingEase).toBeGreaterThan(50);

    const len = analyzeContentLength("One two three.\nFour five.");
    expect(len.words).toBe(5);
  });

  it("generates combinations, permutations, cleans, groups, and merges keyword lists", () => {
    expect(
      generateLongTailCombinations({
        seeds: ["seo audit"],
        prefixes: ["free"],
        suffixes: ["tool"],
        locations: [],
      })
    ).toEqual(["free seo audit", "seo audit tool"]);

    expect(
      generateKeywordPermutations({
        listA: ["free"],
        listB: ["seo"],
        listC: ["tool"],
        separator: " ",
        matchType: "exact",
      })
    ).toEqual(["[free seo tool]"]);

    const cleaned = cleanKeywordList("SEO Tools!\nseo tools\n123", {
      lowercase: true,
      deduplicate: true,
      stripPunctuation: true,
      removeNumbersOnly: true,
      sortMode: "alpha",
    });
    expect(cleaned.cleaned).toEqual(["seo tools"]);
    expect(cleaned.removedDuplicates).toBe(1);

    const groups = groupKeywordsLocally("xml sitemap\nhtml sitemap\nrobots txt");
    expect(groups.length).toBeGreaterThan(0);

    const merged = mergeKeywordLists("a\nb", "b\nc", "intersection");
    expect(merged.result).toEqual(["b"]);
  });
});

describe("Technical SEO Tools", () => {
  it("generates, validates, and tests robots.txt rules", () => {
    const robots = generateRobotsTxt({
      groups: [{ userAgent: "*", allow: ["/admin/public"], disallow: ["/admin/"] }],
      sitemaps: ["https://example.com/sitemap.xml"],
    });
    expect(validateRobotsTxt(robots).valid).toBe(true);
    expect(testRobotsTxtRule(robots, "Googlebot", "/admin/secret").allowed).toBe(false);
    expect(testRobotsTxtRule(robots, "Googlebot", "/admin/public").allowed).toBe(true);
  });

  it("generates and validates XML sitemaps with escaping and duplicate detection", () => {
    const gen = generateXmlSitemap([
      { loc: "https://example.com/?a=1&b=2", lastmod: "2026-12-22" },
      { loc: "https://example.com/?a=1&b=2" },
      { loc: "/relative" },
    ]);
    expect(gen.validCount).toBe(1);
    expect(gen.duplicatesRemoved).toBe(1);
    expect(gen.invalidUrls).toEqual(["/relative"]);
    expect(gen.xml).toContain("&amp;");
    expect(validateXmlSitemap(gen.xml).valid).toBe(true);
    expect(validateXmlSitemap("<!DOCTYPE foo><urlset></urlset>").valid).toBe(false);
  });

  it("handles HTML sitemap, hreflang, redirects, URL cleaning, slugs, and link extraction", () => {
    expect(generateHtmlSitemap("Home | https://example.com/")).toContain("<nav");
    const hl = generateHreflangOutput([{ code: "en-UK", url: "https://example.com/uk/" }], "html");
    expect(validateHreflangTags(hl).entries[0].issues.length).toBeGreaterThan(0);
    expect(generateRedirectRules([{ from: "/old", to: "/new" }], 301, "cloudflare")).toBe(
      "/old /new 301"
    );
    expect(cleanUrlParameters("https://example.com/?id=1&utm_source=x", "tracking-only")[0].cleaned).toBe(
      "https://example.com/?id=1"
    );
    expect(generateSeoSlug("Café & SEO Guide!")).toBe("cafe-seo-guide");
    expect(analyzeUrlStructure("http://example.com/A_B").issues.length).toBeGreaterThan(0);
    const links = extractLinksFromHtml('<a href="/about/">About</a><a href="https://other.com">Other</a>', "https://example.com");
    expect(links.filter((l) => l.isInternal)).toHaveLength(1);
    expect(links.filter((l) => !l.isInternal)).toHaveLength(1);
  });
});

describe("Schema & Structured Data Tools", () => {
  it("builds valid JSON-LD for all 11 schema types and validates JSON-LD", () => {
    const schemas = [
      buildArticleSchema({ type: "BlogPosting", headline: "H", description: "", url: "", imageUrl: "", authorName: "", authorUrl: "", publisherName: "", publisherLogo: "", datePublished: "", dateModified: "" }),
      buildFaqSchema([{ question: "Q?", answer: "A." }]),
      buildProductSchema({ name: "P", description: "", imageUrl: "", brand: "", sku: "", url: "", price: "10", currency: "USD", availability: "", ratingValue: "", reviewCount: "" }),
      buildOrganizationSchema({ name: "O", url: "https://o.com", logo: "", description: "", email: "", telephone: "", sameAs: [] }),
      buildLocalBusinessSchema({ type: "LocalBusiness", name: "L", url: "", telephone: "", priceRange: "", image: "", streetAddress: "", city: "", region: "", postalCode: "", country: "", latitude: "", longitude: "", openingHours: "" }),
      buildBreadcrumbSchema([{ name: "Home", url: "https://o.com/" }]),
      buildPersonSchema({ name: "Alex", url: "", image: "", jobTitle: "", worksFor: "", sameAs: [] }),
      buildEventSchema({ name: "E", description: "", startDate: "2026-12-28", endDate: "", attendanceMode: "OnlineEventAttendanceMode", eventStatus: "EventScheduled", locationName: "", locationAddress: "", virtualUrl: "https://o.com", organizerName: "", organizerUrl: "", ticketPrice: "", ticketCurrency: "", ticketUrl: "" }),
      buildRecipeSchema({ name: "R", description: "", author: "", imageUrl: "", prepMinutes: 10, cookMinutes: 20, recipeYield: "", calories: "", ingredients: ["1 egg"], steps: ["Cook"] }),
      buildVideoSchema({ name: "V", description: "D", thumbnailUrl: "https://o.com/t.jpg", uploadDate: "2026-12-22", minutes: 1, seconds: 30, contentUrl: "", embedUrl: "" }),
      buildWebApplicationSchema({ name: "W", url: "https://o.com", description: "D", applicationCategory: "UtilitiesApplication", operatingSystem: "Any", price: "0", currency: "USD" }),
    ];

    for (const s of schemas) {
      const validated = validateJsonLdInput(JSON.stringify(s));
      expect(validated[0].validJson).toBe(true);
      expect(validated[0].errors).toHaveLength(0);
    }

    const broken = validateJsonLdInput("{ bad json }");
    expect(broken[0].validJson).toBe(false);
  });
});

describe("Search & SEO Utilities", () => {
  it("builds search queries, UTM links, parses UTMs, checks alt/anchors, and runs HTML audit", () => {
    expect(
      buildSearchOperatorQuery({
        keywords: "seo",
        exactPhrase: "meta tags",
        excludeWords: "ads",
        site: "https://toolvedika.com/",
        inurl: "",
        intitle: "",
        filetype: "pdf",
      })
    ).toBe('seo "meta tags" -ads site:toolvedika.com filetype:pdf');

    const utm = buildUtmUrl({
      baseUrl: "https://seo.toolvedika.com/#top",
      source: "Newsletter",
      medium: "Email",
      campaign: "Launch",
      term: "",
      content: "",
      lowercase: true,
    });
    expect(utm.url).toContain("utm_source=newsletter");
    expect(utm.url).toContain("#top");

    const parsed = parseUtmUrl(utm.url);
    expect(parsed.valid).toBe(true);
    expect(parsed.utm.utm_campaign).toBe("launch");

    const alts = analyzeImageAltText('<img src="a.png" alt="Diagram" /><img src="b.png" />');
    expect(alts.missingCount).toBe(1);

    const anchors = analyzeAnchorText('<a href="/a">Click here</a><a href="/b"></a>');
    expect(anchors.genericAnchors).toBe(1);
    expect(anchors.emptyAnchors).toBe(1);

    const audit = runHtmlSeoAudit(
      '<html lang="en"><head><title>Valid SEO Title Here</title><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head><body><main><h1>Hello</h1></main></body></html>'
    );
    expect(audit.heuristicScore).toBeGreaterThan(0);
    expect(audit.passed.length).toBeGreaterThan(0);
  });
});
