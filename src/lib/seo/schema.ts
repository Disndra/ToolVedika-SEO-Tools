export function wrapJsonLdScript(jsonString: string): string {
  return `<script type="application/ld+json">\n${jsonString}\n</script>`;
}

export function minutesToIsoDuration(minutes: number, seconds = 0): string {
  const m = Math.max(0, Math.floor(minutes));
  const s = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(m / 60);
  const remMin = m % 60;
  let out = "PT";
  if (hours > 0) out += `${hours}H`;
  if (remMin > 0) out += `${remMin}M`;
  if (s > 0 || out === "PT") out += `${s}S`;
  return out;
}

export function buildArticleSchema(params: {
  type: "Article" | "BlogPosting" | "NewsArticle";
  headline: string;
  description: string;
  url: string;
  imageUrl: string;
  authorName: string;
  authorUrl: string;
  publisherName: string;
  publisherLogo: string;
  datePublished: string;
  dateModified: string;
}): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": params.type,
    headline: params.headline.trim(),
  };
  if (params.description.trim()) obj.description = params.description.trim();
  if (params.url.trim()) obj.mainEntityOfPage = { "@type": "WebPage", "@id": params.url.trim() };
  if (params.imageUrl.trim()) obj.image = [params.imageUrl.trim()];
  if (params.authorName.trim()) {
    obj.author = {
      "@type": "Person",
      name: params.authorName.trim(),
      ...(params.authorUrl.trim() ? { url: params.authorUrl.trim() } : {}),
    };
  }
  if (params.publisherName.trim()) {
    obj.publisher = {
      "@type": "Organization",
      name: params.publisherName.trim(),
      ...(params.publisherLogo.trim()
        ? { logo: { "@type": "ImageObject", url: params.publisherLogo.trim() } }
        : {}),
    };
  }
  if (params.datePublished.trim()) obj.datePublished = params.datePublished.trim();
  if (params.dateModified.trim()) obj.dateModified = params.dateModified.trim();
  return obj;
}

export function buildFaqSchema(
  items: Array<{ question: string; answer: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((i) => i.question.trim() && i.answer.trim())
      .map((i) => ({
        "@type": "Question",
        name: i.question.trim(),
        acceptedAnswer: {
          "@type": "Answer",
          text: i.answer.trim(),
        },
      })),
  };
}

export function buildProductSchema(params: {
  name: string;
  description: string;
  imageUrl: string;
  brand: string;
  sku: string;
  url: string;
  price: string;
  currency: string;
  availability: string;
  ratingValue: string;
  reviewCount: string;
}): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: params.name.trim(),
  };
  if (params.description.trim()) obj.description = params.description.trim();
  if (params.imageUrl.trim()) obj.image = [params.imageUrl.trim()];
  if (params.sku.trim()) obj.sku = params.sku.trim();
  if (params.brand.trim()) obj.brand = { "@type": "Brand", name: params.brand.trim() };
  if (params.price.trim()) {
    obj.offers = {
      "@type": "Offer",
      ...(params.url.trim() ? { url: params.url.trim() } : {}),
      priceCurrency: params.currency.trim() || "USD",
      price: params.price.trim(),
      availability: params.availability || "https://schema.org/InStock",
    };
  }
  if (params.ratingValue.trim() && params.reviewCount.trim()) {
    obj.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: params.ratingValue.trim(),
      reviewCount: params.reviewCount.trim(),
    };
  }
  return obj;
}

export function buildOrganizationSchema(params: {
  name: string;
  url: string;
  logo: string;
  description: string;
  email: string;
  telephone: string;
  sameAs: string[];
}): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: params.name.trim(),
    url: params.url.trim(),
  };
  if (params.logo.trim()) obj.logo = params.logo.trim();
  if (params.description.trim()) obj.description = params.description.trim();
  if (params.email.trim() || params.telephone.trim()) {
    obj.contactPoint = {
      "@type": "ContactPoint",
      contactType: "customer service",
      ...(params.email.trim() ? { email: params.email.trim() } : {}),
      ...(params.telephone.trim() ? { telephone: params.telephone.trim() } : {}),
    };
  }
  const socials = params.sameAs.map((s) => s.trim()).filter(Boolean);
  if (socials.length > 0) obj.sameAs = socials;
  return obj;
}

export function buildLocalBusinessSchema(params: {
  type: string;
  name: string;
  url: string;
  telephone: string;
  priceRange: string;
  image: string;
  streetAddress: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  latitude: string;
  longitude: string;
  openingHours: string;
}): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": params.type.trim() || "LocalBusiness",
    name: params.name.trim(),
  };
  if (params.url.trim()) obj.url = params.url.trim();
  if (params.telephone.trim()) obj.telephone = params.telephone.trim();
  if (params.priceRange.trim()) obj.priceRange = params.priceRange.trim();
  if (params.image.trim()) obj.image = params.image.trim();
  if (params.streetAddress.trim() || params.city.trim()) {
    obj.address = {
      "@type": "PostalAddress",
      streetAddress: params.streetAddress.trim(),
      addressLocality: params.city.trim(),
      addressRegion: params.region.trim(),
      postalCode: params.postalCode.trim(),
      addressCountry: params.country.trim(),
    };
  }
  if (params.latitude.trim() && params.longitude.trim()) {
    obj.geo = {
      "@type": "GeoCoordinates",
      latitude: Number(params.latitude),
      longitude: Number(params.longitude),
    };
  }
  if (params.openingHours.trim()) {
    obj.openingHours = params.openingHours.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return obj;
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items
      .filter((i) => i.name.trim())
      .map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name.trim(),
        ...(item.url.trim() ? { item: item.url.trim() } : {}),
      })),
  };
}

export function buildPersonSchema(params: {
  name: string;
  url: string;
  image: string;
  jobTitle: string;
  worksFor: string;
  sameAs: string[];
}): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: params.name.trim(),
  };
  if (params.url.trim()) obj.url = params.url.trim();
  if (params.image.trim()) obj.image = params.image.trim();
  if (params.jobTitle.trim()) obj.jobTitle = params.jobTitle.trim();
  if (params.worksFor.trim()) obj.worksFor = { "@type": "Organization", name: params.worksFor.trim() };
  const socials = params.sameAs.map((s) => s.trim()).filter(Boolean);
  if (socials.length > 0) obj.sameAs = socials;
  return obj;
}

export function buildEventSchema(params: {
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  attendanceMode: "OfflineEventAttendanceMode" | "OnlineEventAttendanceMode" | "MixedEventAttendanceMode";
  eventStatus: "EventScheduled" | "EventPostponed" | "EventCancelled";
  locationName: string;
  locationAddress: string;
  virtualUrl: string;
  organizerName: string;
  organizerUrl: string;
  ticketPrice: string;
  ticketCurrency: string;
  ticketUrl: string;
}): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: params.name.trim(),
    startDate: params.startDate.trim(),
    eventAttendanceMode: `https://schema.org/${params.attendanceMode}`,
    eventStatus: `https://schema.org/${params.eventStatus}`,
  };
  if (params.endDate.trim()) obj.endDate = params.endDate.trim();
  if (params.description.trim()) obj.description = params.description.trim();

  if (params.attendanceMode === "OnlineEventAttendanceMode") {
    obj.location = { "@type": "VirtualLocation", url: params.virtualUrl.trim() };
  } else if (params.attendanceMode === "MixedEventAttendanceMode") {
    obj.location = [
      { "@type": "VirtualLocation", url: params.virtualUrl.trim() },
      { "@type": "Place", name: params.locationName.trim(), address: params.locationAddress.trim() },
    ];
  } else {
    obj.location = {
      "@type": "Place",
      name: params.locationName.trim(),
      address: params.locationAddress.trim(),
    };
  }

  if (params.organizerName.trim()) {
    obj.organizer = {
      "@type": "Organization",
      name: params.organizerName.trim(),
      ...(params.organizerUrl.trim() ? { url: params.organizerUrl.trim() } : {}),
    };
  }

  if (params.ticketPrice.trim()) {
    obj.offers = {
      "@type": "Offer",
      price: params.ticketPrice.trim(),
      priceCurrency: params.ticketCurrency.trim() || "USD",
      ...(params.ticketUrl.trim() ? { url: params.ticketUrl.trim() } : {}),
    };
  }

  return obj;
}

export function buildRecipeSchema(params: {
  name: string;
  description: string;
  author: string;
  imageUrl: string;
  prepMinutes: number;
  cookMinutes: number;
  recipeYield: string;
  calories: string;
  ingredients: string[];
  steps: string[];
}): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: params.name.trim(),
  };
  if (params.description.trim()) obj.description = params.description.trim();
  if (params.imageUrl.trim()) obj.image = [params.imageUrl.trim()];
  if (params.author.trim()) obj.author = { "@type": "Person", name: params.author.trim() };
  if (params.prepMinutes > 0) obj.prepTime = minutesToIsoDuration(params.prepMinutes);
  if (params.cookMinutes > 0) obj.cookTime = minutesToIsoDuration(params.cookMinutes);
  if (params.prepMinutes + params.cookMinutes > 0) {
    obj.totalTime = minutesToIsoDuration(params.prepMinutes + params.cookMinutes);
  }
  if (params.recipeYield.trim()) obj.recipeYield = params.recipeYield.trim();
  if (params.calories.trim()) {
    obj.nutrition = { "@type": "NutritionInformation", calories: `${params.calories.trim()} calories` };
  }
  const ing = params.ingredients.map((i) => i.trim()).filter(Boolean);
  if (ing.length > 0) obj.recipeIngredient = ing;
  const st = params.steps.map((s) => s.trim()).filter(Boolean);
  if (st.length > 0) {
    obj.recipeInstructions = st.map((text) => ({ "@type": "HowToStep", text }));
  }
  return obj;
}

export function buildVideoSchema(params: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  minutes: number;
  seconds: number;
  contentUrl: string;
  embedUrl: string;
}): Record<string, unknown> {
  const obj: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: params.name.trim(),
    description: params.description.trim(),
    thumbnailUrl: [params.thumbnailUrl.trim()],
    uploadDate: params.uploadDate.trim(),
    duration: minutesToIsoDuration(params.minutes, params.seconds),
  };
  if (params.contentUrl.trim()) obj.contentUrl = params.contentUrl.trim();
  if (params.embedUrl.trim()) obj.embedUrl = params.embedUrl.trim();
  return obj;
}

export function buildWebApplicationSchema(params: {
  name: string;
  url: string;
  description: string;
  applicationCategory: string;
  operatingSystem: string;
  price: string;
  currency: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: params.name.trim(),
    url: params.url.trim(),
    description: params.description.trim(),
    applicationCategory: params.applicationCategory.trim() || "UtilitiesApplication",
    operatingSystem: params.operatingSystem.trim() || "Any",
    offers: {
      "@type": "Offer",
      price: params.price.trim() || "0",
      priceCurrency: params.currency.trim() || "USD",
    },
  };
}

export interface JsonLdBlockValidation {
  index: number;
  validJson: boolean;
  type: string;
  formattedJson: string;
  errors: string[];
  warnings: string[];
}

const REQUIRED_BY_TYPE: Record<string, string[]> = {
  Article: ["headline"],
  BlogPosting: ["headline"],
  NewsArticle: ["headline"],
  FAQPage: ["mainEntity"],
  Product: ["name"],
  Organization: ["name", "url"],
  LocalBusiness: ["name"],
  BreadcrumbList: ["itemListElement"],
  Person: ["name"],
  Event: ["name", "startDate", "location"],
  Recipe: ["name"],
  VideoObject: ["name", "thumbnailUrl", "uploadDate"],
  WebApplication: ["name", "url"],
};

export function validateJsonLdInput(rawInput: string): JsonLdBlockValidation[] {
  const trimmed = rawInput.trim();
  if (!trimmed) return [];

  const blocks: string[] = [];
  if (/<script[^>]*type=["']application\/ld\+json["'][^>]*>/i.test(trimmed)) {
    const regex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(trimmed)) !== null) {
      blocks.push(m[1].trim());
    }
  } else {
    blocks.push(trimmed);
  }

  return blocks.map((block, index) => {
    const errors: string[] = [];
    const warnings: string[] = [];
    try {
      const parsed = JSON.parse(block) as Record<string, unknown>;
      const formattedJson = JSON.stringify(parsed, null, 2);

      const ctx = parsed["@context"];
      if (!ctx) {
        errors.push('Missing "@context" property (expected "https://schema.org").');
      } else if (typeof ctx === "string" && !ctx.includes("schema.org")) {
        warnings.push(`Unusual @context "${ctx}"; Schema.org typically uses "https://schema.org".`);
      }

      const rawType = parsed["@type"];
      const type = Array.isArray(rawType) ? String(rawType[0] || "") : String(rawType || "");
      if (!type && !Array.isArray(parsed["@graph"])) {
        errors.push('Missing "@type" property.');
      }

      if (type && REQUIRED_BY_TYPE[type]) {
        for (const field of REQUIRED_BY_TYPE[type]) {
          const val = parsed[field];
          if (val === undefined || val === null || val === "" || (Array.isArray(val) && val.length === 0)) {
            warnings.push(`Recommended/required field "${field}" for ${type} is missing or empty.`);
          }
        }
      }

      return {
        index: index + 1,
        validJson: true,
        type: type || (Array.isArray(parsed["@graph"]) ? "@graph" : "Unknown"),
        formattedJson,
        errors,
        warnings,
      };
    } catch (err) {
      return {
        index: index + 1,
        validJson: false,
        type: "Invalid",
        formattedJson: block,
        errors: [`JSON syntax error: ${err instanceof Error ? err.message : "Invalid JSON"}`],
        warnings: [],
      };
    }
  });
}
