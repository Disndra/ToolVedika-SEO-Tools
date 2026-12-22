"use client";

import React, { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { CodePreview } from "../CodePreview";
import { CopyButton } from "../ActionButtons";
import { ValidationMessages } from "../ValidationMessages";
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
  wrapJsonLdScript,
} from "@/lib/seo/schema";

function SchemaOutputPanel({ data, filename }: { data: Record<string, unknown>; filename: string }) {
  const [asScript, setAsScript] = useState(true);
  const json = useMemo(() => JSON.stringify(data, null, 2), [data]);
  const display = asScript ? wrapJsonLdScript(json) : json;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setAsScript(true)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
              asScript ? "bg-blue-600 text-white" : "border border-slate-200 dark:border-slate-700"
            }`}
          >
            HTML &lt;script&gt; Tag
          </button>
          <button
            type="button"
            onClick={() => setAsScript(false)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
              !asScript ? "bg-blue-600 text-white" : "border border-slate-200 dark:border-slate-700"
            }`}
          >
            Raw JSON-LD
          </button>
        </div>
        <CopyButton text={json} label="Copy JSON" />
      </div>

      <CodePreview
        title="Generated Schema.org JSON-LD"
        code={display}
        filename={filename}
        mimeType="application/ld+json;charset=utf-8"
      />
      <p className="text-xs text-slate-500">
        Note: Valid Schema.org markup makes your page eligible for rich results where applicable, but Google rich result appearance is never guaranteed.
      </p>
    </div>
  );
}

export function SchemaToolsImpl({ slug }: { slug: string }) {
  switch (slug) {
    case "article-schema-generator":
      return <ArticleSchemaForm />;
    case "faq-schema-generator":
      return <FaqSchemaForm />;
    case "product-schema-generator":
      return <ProductSchemaForm />;
    case "organization-schema-generator":
      return <OrganizationSchemaForm />;
    case "local-business-schema-generator":
      return <LocalBusinessSchemaForm />;
    case "breadcrumb-schema-generator":
      return <BreadcrumbSchemaForm />;
    case "person-schema-generator":
      return <PersonSchemaForm />;
    case "event-schema-generator":
      return <EventSchemaForm />;
    case "recipe-schema-generator":
      return <RecipeSchemaForm />;
    case "video-schema-generator":
      return <VideoSchemaForm />;
    case "webapplication-schema-generator":
      return <WebApplicationSchemaForm />;
    case "json-ld-schema-validator":
      return <JsonLdValidatorTool />;
    default:
      return null;
  }
}

function ArticleSchemaForm() {
  const [type, setType] = useState<"Article" | "BlogPosting" | "NewsArticle">("BlogPosting");
  const [headline, setHeadline] = useState("How to Configure Technical SEO for Static Sites");
  const [description, setDescription] = useState("A practical checklist for canonicals, robots.txt, and XML sitemaps.");
  const [url, setUrl] = useState("https://example.com/blog/static-site-seo/");
  const [imageUrl, setImageUrl] = useState("https://example.com/images/seo-guide.png");
  const [authorName, setAuthorName] = useState("Jane Doe");
  const [authorUrl, setAuthorUrl] = useState("https://example.com/authors/jane/");
  const [publisherName, setPublisherName] = useState("ToolVedika");
  const [publisherLogo, setPublisherLogo] = useState("https://toolvedika.com/images/toolvedika-logo.png");
  const [datePublished, setDatePublished] = useState("2026-12-22");
  const [dateModified, setDateModified] = useState("2026-12-22");

  const data = useMemo(
    () =>
      buildArticleSchema({
        type,
        headline,
        description,
        url,
        imageUrl,
        authorName,
        authorUrl,
        publisherName,
        publisherLogo,
        datePublished,
        dateModified,
      }),
    [type, headline, description, url, imageUrl, authorName, authorUrl, publisherName, publisherLogo, datePublished, dateModified]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Schema Type</label>
          <select value={type} onChange={(e) => setType(e.target.value as typeof type)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
            <option value="BlogPosting">BlogPosting</option>
            <option value="Article">Article</option>
            <option value="NewsArticle">NewsArticle</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">Headline (Required)</label>
          <input type="text" value={headline} onChange={(e) => setHeadline(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold">Description (Recommended)</label>
          <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div>
          <label className="text-sm font-semibold">Article URL</label>
          <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div>
          <label className="text-sm font-semibold">Image URL (Recommended)</label>
          <input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div>
          <label className="text-sm font-semibold">Author Name</label>
          <input type="text" value={authorName} onChange={(e) => setAuthorName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div>
          <label className="text-sm font-semibold">Author URL</label>
          <input type="url" value={authorUrl} onChange={(e) => setAuthorUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div>
          <label className="text-sm font-semibold">Publisher Name</label>
          <input type="text" value={publisherName} onChange={(e) => setPublisherName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div>
          <label className="text-sm font-semibold">Publisher Logo URL</label>
          <input type="url" value={publisherLogo} onChange={(e) => setPublisherLogo(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div>
          <label className="text-sm font-semibold">Date Published</label>
          <input type="date" value={datePublished} onChange={(e) => setDatePublished(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
        <div>
          <label className="text-sm font-semibold">Date Modified</label>
          <input type="date" value={dateModified} onChange={(e) => setDateModified(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        </div>
      </div>
      <SchemaOutputPanel data={data} filename="article-schema.json" />
    </div>
  );
}

function FaqSchemaForm() {
  const [items, setItems] = useState([
    {
      question: "Are ToolVedika SEO tools free to use?",
      answer: "Yes, all 60 SEO tools run directly in your browser with no registration required.",
    },
    {
      question: "Is my HTML or content uploaded to a server?",
      answer: "No. Processing happens locally in your browser.",
    },
  ]);

  const data = useMemo(() => buildFaqSchema(items), [items]);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Question #{idx + 1}</span>
              {items.length > 1 && (
                <button type="button" onClick={() => setItems((p) => p.filter((_, i) => i !== idx))} className="text-red-600 hover:underline text-xs">
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            <input
              type="text"
              value={item.question}
              onChange={(e) => setItems((p) => p.map((x, i) => (i === idx ? { ...x, question: e.target.value } : x)))}
              placeholder="Question"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
            <textarea
              value={item.answer}
              onChange={(e) => setItems((p) => p.map((x, i) => (i === idx ? { ...x, answer: e.target.value } : x)))}
              rows={2}
              placeholder="Answer"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() => setItems((p) => [...p, { question: "", answer: "" }])}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold dark:border-slate-700"
        >
          <Plus className="h-3.5 w-3.5" /> Add FAQ Item
        </button>
      </div>
      <SchemaOutputPanel data={data} filename="faq-schema.json" />
    </div>
  );
}

function ProductSchemaForm() {
  const [name, setName] = useState("Ergonomic Mechanical Keyboard");
  const [description, setDescription] = useState("Compact wireless mechanical keyboard with hot-swappable switches.");
  const [imageUrl, setImageUrl] = useState("https://example.com/images/keyboard.jpg");
  const [brand, setBrand] = useState("KeyCraft");
  const [sku, setSku] = useState("KC-75-PRO");
  const [url, setUrl] = useState("https://example.com/products/kc-75-pro/");
  const [price, setPrice] = useState("129.00");
  const [currency, setCurrency] = useState("USD");
  const [availability, setAvailability] = useState("https://schema.org/InStock");
  const [ratingValue, setRatingValue] = useState("4.7");
  const [reviewCount, setReviewCount] = useState("84");

  const data = useMemo(
    () => buildProductSchema({ name, description, imageUrl, brand, sku, url, price, currency, availability, ratingValue, reviewCount }),
    [name, description, imageUrl, brand, sku, url, price, currency, availability, ratingValue, reviewCount]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className="text-sm font-semibold">Product Name (Required)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Brand</label><input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="sm:col-span-2"><label className="text-sm font-semibold">Description</label><input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Image URL</label><input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">SKU</label><input type="text" value={sku} onChange={(e) => setSku(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Offer Price</label><input type="text" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Currency (ISO 4217)</label><input type="text" value={currency} onChange={(e) => setCurrency(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div>
          <label className="text-sm font-semibold">Availability</label>
          <select value={availability} onChange={(e) => setAvailability(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
            <option value="https://schema.org/InStock">InStock</option>
            <option value="https://schema.org/OutOfStock">OutOfStock</option>
            <option value="https://schema.org/PreOrder">PreOrder</option>
          </select>
        </div>
        <div><label className="text-sm font-semibold">Offer URL</label><input type="url" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Rating Value (optional)</label><input type="text" value={ratingValue} onChange={(e) => setRatingValue(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Review Count (optional)</label><input type="text" value={reviewCount} onChange={(e) => setReviewCount(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>
      <SchemaOutputPanel data={data} filename="product-schema.json" />
    </div>
  );
}

function OrganizationSchemaForm() {
  const [name, setName] = useState("ToolVedika");
  const [url, setUrl] = useState("https://toolvedika.com/");
  const [logo, setLogo] = useState("https://toolvedika.com/images/toolvedika-logo.png");
  const [description, setDescription] = useState("Free online tools for everyday digital tasks.");
  const [email, setEmail] = useState("");
  const [telephone] = useState("");
  const [sameAs, setSameAs] = useState("https://github.com/toolvedika");

  const data = useMemo(
    () => buildOrganizationSchema({ name, url, logo, description, email, telephone, sameAs: sameAs.split("\n") }),
    [name, url, logo, description, email, telephone, sameAs]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className="text-sm font-semibold">Organization Name (Required)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Website URL (Required)</label><input type="url" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Logo URL</label><input type="url" value={logo} onChange={(e) => setLogo(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Contact Email (optional)</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="sm:col-span-2"><label className="text-sm font-semibold">Description</label><input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="sm:col-span-2"><label className="text-sm font-semibold">sameAs Social URLs (one per line)</label><textarea value={sameAs} onChange={(e) => setSameAs(e.target.value)} rows={3} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>
      <SchemaOutputPanel data={data} filename="organization-schema.json" />
    </div>
  );
}

function LocalBusinessSchemaForm() {
  const [type, setType] = useState("LocalBusiness");
  const [name, setName] = useState("Sunrise Coffee Roasters");
  const [url] = useState("https://example.com/");
  const [telephone, setTelephone] = useState("+1-555-0199");
  const [priceRange, setPriceRange] = useState("$$");
  const [image] = useState("https://example.com/storefront.jpg");
  const [streetAddress, setStreetAddress] = useState("123 Market Street");
  const [city, setCity] = useState("Austin");
  const [region, setRegion] = useState("TX");
  const [postalCode, setPostalCode] = useState("78701");
  const [country, setCountry] = useState("US");
  const [latitude, setLatitude] = useState("30.2672");
  const [longitude, setLongitude] = useState("-97.7431");
  const [openingHours, setOpeningHours] = useState("Mo-Fr 07:00-18:00, Sa 08:00-16:00");

  const data = useMemo(
    () => buildLocalBusinessSchema({ type, name, url, telephone, priceRange, image, streetAddress, city, region, postalCode, country, latitude, longitude, openingHours }),
    [type, name, url, telephone, priceRange, image, streetAddress, city, region, postalCode, country, latitude, longitude, openingHours]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="text-sm font-semibold">Business Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
            <option value="LocalBusiness">LocalBusiness</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Store">Store</option>
            <option value="MedicalClinic">MedicalClinic</option>
            <option value="LegalService">LegalService</option>
          </select>
        </div>
        <div><label className="text-sm font-semibold">Business Name (Required)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Telephone</label><input type="text" value={telephone} onChange={(e) => setTelephone(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Street Address</label><input type="text" value={streetAddress} onChange={(e) => setStreetAddress(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">City</label><input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">State / Region</label><input type="text" value={region} onChange={(e) => setRegion(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Postal Code</label><input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Country Code</label><input type="text" value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Price Range</label><input type="text" value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Latitude</label><input type="text" value={latitude} onChange={(e) => setLatitude(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Longitude</label><input type="text" value={longitude} onChange={(e) => setLongitude(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Opening Hours</label><input type="text" value={openingHours} onChange={(e) => setOpeningHours(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>
      <SchemaOutputPanel data={data} filename="local-business-schema.json" />
    </div>
  );
}

function BreadcrumbSchemaForm() {
  const [items, setItems] = useState([
    { name: "Home", url: "https://seo.toolvedika.com/" },
    { name: "Schema & Structured Data", url: "https://seo.toolvedika.com/categories/schema-structured-data/" },
    { name: "Breadcrumb Schema Generator", url: "https://seo.toolvedika.com/breadcrumb-schema-generator/" },
  ]);

  const data = useMemo(() => buildBreadcrumbSchema(items), [items]);

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="w-8 text-xs font-bold text-slate-500">#{idx + 1}</span>
            <input type="text" value={item.name} onChange={(e) => setItems((p) => p.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)))} placeholder="Label" className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm sm:w-52 dark:border-slate-700 dark:bg-slate-950" />
            <input type="url" value={item.url} onChange={(e) => setItems((p) => p.map((x, i) => (i === idx ? { ...x, url: e.target.value } : x)))} placeholder="https://..." className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
            {items.length > 1 && (
              <button type="button" onClick={() => setItems((p) => p.filter((_, i) => i !== idx))} className="text-red-600 p-2">
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={() => setItems((p) => [...p, { name: "", url: "" }])} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold dark:border-slate-700">
          <Plus className="h-3.5 w-3.5" /> Add Step
        </button>
      </div>
      <SchemaOutputPanel data={data} filename="breadcrumb-schema.json" />
    </div>
  );
}

function PersonSchemaForm() {
  const [name, setName] = useState("Alex Rivera");
  const [url, setUrl] = useState("https://example.com/authors/alex/");
  const [image, setImage] = useState("https://example.com/images/alex.jpg");
  const [jobTitle, setJobTitle] = useState("Technical SEO Specialist");
  const [worksFor, setWorksFor] = useState("ToolVedika");
  const [sameAs, setSameAs] = useState("https://www.linkedin.com/in/example\nhttps://github.com/example");

  const data = useMemo(
    () => buildPersonSchema({ name, url, image, jobTitle, worksFor, sameAs: sameAs.split("\n") }),
    [name, url, image, jobTitle, worksFor, sameAs]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className="text-sm font-semibold">Full Name (Required)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Job Title</label><input type="text" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Organization (worksFor)</label><input type="text" value={worksFor} onChange={(e) => setWorksFor(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Profile URL</label><input type="url" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="sm:col-span-2"><label className="text-sm font-semibold">Photo URL</label><input type="url" value={image} onChange={(e) => setImage(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="sm:col-span-2"><label className="text-sm font-semibold">sameAs URLs (one per line)</label><textarea value={sameAs} onChange={(e) => setSameAs(e.target.value)} rows={3} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>
      <SchemaOutputPanel data={data} filename="person-schema.json" />
    </div>
  );
}

function EventSchemaForm() {
  const [name, setName] = useState("Modern Technical SEO Workshop");
  const [description] = useState("Hands-on session covering structured data and crawl optimization.");
  const [startDate, setStartDate] = useState("2026-12-28T10:00:00Z");
  const [endDate, setEndDate] = useState("2026-12-28T12:00:00Z");
  const [attendanceMode, setAttendanceMode] = useState<"OfflineEventAttendanceMode" | "OnlineEventAttendanceMode" | "MixedEventAttendanceMode">("OnlineEventAttendanceMode");
  const [eventStatus, setEventStatus] = useState<"EventScheduled" | "EventPostponed" | "EventCancelled">("EventScheduled");
  const [locationName, setLocationName] = useState("Convention Center");
  const [locationAddress, setLocationAddress] = useState("100 Main St, Austin, TX");
  const [virtualUrl, setVirtualUrl] = useState("https://example.com/webinar/");
  const [organizerName, setOrganizerName] = useState("ToolVedika");
  const [organizerUrl] = useState("https://toolvedika.com/");
  const [ticketPrice, setTicketPrice] = useState("0");
  const [ticketCurrency, setTicketCurrency] = useState("USD");
  const [ticketUrl] = useState("https://example.com/register/");

  const data = useMemo(
    () => buildEventSchema({ name, description, startDate, endDate, attendanceMode, eventStatus, locationName, locationAddress, virtualUrl, organizerName, organizerUrl, ticketPrice, ticketCurrency, ticketUrl }),
    [name, description, startDate, endDate, attendanceMode, eventStatus, locationName, locationAddress, virtualUrl, organizerName, organizerUrl, ticketPrice, ticketCurrency, ticketUrl]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className="text-sm font-semibold">Event Name (Required)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div>
          <label className="text-sm font-semibold">Attendance Mode</label>
          <select value={attendanceMode} onChange={(e) => setAttendanceMode(e.target.value as typeof attendanceMode)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
            <option value="OnlineEventAttendanceMode">Online</option>
            <option value="OfflineEventAttendanceMode">In-Person</option>
            <option value="MixedEventAttendanceMode">Hybrid</option>
          </select>
        </div>
        <div><label className="text-sm font-semibold">Start Date (ISO 8601)</label><input type="text" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">End Date (ISO 8601)</label><input type="text" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        {attendanceMode !== "OfflineEventAttendanceMode" && (
          <div className="sm:col-span-2"><label className="text-sm font-semibold">Virtual Stream URL</label><input type="url" value={virtualUrl} onChange={(e) => setVirtualUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        )}
        {attendanceMode !== "OnlineEventAttendanceMode" && (
          <>
            <div><label className="text-sm font-semibold">Venue Name</label><input type="text" value={locationName} onChange={(e) => setLocationName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
            <div><label className="text-sm font-semibold">Venue Address</label><input type="text" value={locationAddress} onChange={(e) => setLocationAddress(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
          </>
        )}
        <div><label className="text-sm font-semibold">Organizer</label><input type="text" value={organizerName} onChange={(e) => setOrganizerName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div>
          <label className="text-sm font-semibold">Status</label>
          <select value={eventStatus} onChange={(e) => setEventStatus(e.target.value as typeof eventStatus)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
            <option value="EventScheduled">EventScheduled</option>
            <option value="EventPostponed">EventPostponed</option>
            <option value="EventCancelled">EventCancelled</option>
          </select>
        </div>
        <div><label className="text-sm font-semibold">Ticket Price (0 for free)</label><input type="text" value={ticketPrice} onChange={(e) => setTicketPrice(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Currency</label><input type="text" value={ticketCurrency} onChange={(e) => setTicketCurrency(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>
      <SchemaOutputPanel data={data} filename="event-schema.json" />
    </div>
  );
}

function RecipeSchemaForm() {
  const [name, setName] = useState("Garlic Lemon Pasta");
  const [description] = useState("Quick 20-minute weeknight pasta with roasted garlic and lemon.");
  const [author, setAuthor] = useState("Chef Maya");
  const [imageUrl, setImageUrl] = useState("https://example.com/images/pasta.jpg");
  const [prepMinutes, setPrepMinutes] = useState(10);
  const [cookMinutes, setCookMinutes] = useState(15);
  const [recipeYield, setRecipeYield] = useState("4 servings");
  const [calories, setCalories] = useState("420");
  const [ingredients, setIngredients] = useState("400g spaghetti\n4 cloves garlic\n2 tbsp olive oil\n1 lemon");
  const [steps, setSteps] = useState("Boil salted water and cook pasta.\nSaute garlic in olive oil.\nToss pasta with garlic oil and lemon zest.");

  const data = useMemo(
    () => buildRecipeSchema({ name, description, author, imageUrl, prepMinutes, cookMinutes, recipeYield, calories, ingredients: ingredients.split("\n"), steps: steps.split("\n") }),
    [name, description, author, imageUrl, prepMinutes, cookMinutes, recipeYield, calories, ingredients, steps]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className="text-sm font-semibold">Recipe Name (Required)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Author</label><input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Prep Time (minutes)</label><input type="number" min={0} value={prepMinutes} onChange={(e) => setPrepMinutes(Number(e.target.value))} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Cook Time (minutes)</label><input type="number" min={0} value={cookMinutes} onChange={(e) => setCookMinutes(Number(e.target.value))} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Yield</label><input type="text" value={recipeYield} onChange={(e) => setRecipeYield(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Calories (optional)</label><input type="text" value={calories} onChange={(e) => setCalories(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="sm:col-span-2"><label className="text-sm font-semibold">Image URL</label><input type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Ingredients (one per line)</label><textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} rows={4} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Instructions (one step per line)</label><textarea value={steps} onChange={(e) => setSteps(e.target.value)} rows={4} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>
      <SchemaOutputPanel data={data} filename="recipe-schema.json" />
    </div>
  );
}

function VideoSchemaForm() {
  const [name, setName] = useState("How to Validate JSON-LD Structured Data");
  const [description, setDescription] = useState("Step-by-step walkthrough of Schema.org JSON-LD validation.");
  const [thumbnailUrl, setThumbnailUrl] = useState("https://example.com/thumbs/video.jpg");
  const [uploadDate, setUploadDate] = useState("2026-12-22");
  const [minutes, setMinutes] = useState(4);
  const [seconds, setSeconds] = useState(30);
  const [contentUrl, setContentUrl] = useState("https://example.com/videos/jsonld.mp4");
  const [embedUrl, setEmbedUrl] = useState("https://example.com/embed/jsonld");

  const data = useMemo(
    () => buildVideoSchema({ name, description, thumbnailUrl, uploadDate, minutes, seconds, contentUrl, embedUrl }),
    [name, description, thumbnailUrl, uploadDate, minutes, seconds, contentUrl, embedUrl]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className="text-sm font-semibold">Video Title (Required)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Upload Date (Required)</label><input type="date" value={uploadDate} onChange={(e) => setUploadDate(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="sm:col-span-2"><label className="text-sm font-semibold">Description (Required)</label><input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Thumbnail URL (Required)</label><input type="url" value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="text-sm font-semibold">Minutes</label><input type="number" min={0} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
          <div><label className="text-sm font-semibold">Seconds</label><input type="number" min={0} max={59} value={seconds} onChange={(e) => setSeconds(Number(e.target.value))} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        </div>
        <div><label className="text-sm font-semibold">Content URL (.mp4)</label><input type="url" value={contentUrl} onChange={(e) => setContentUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Embed URL</label><input type="url" value={embedUrl} onChange={(e) => setEmbedUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>
      <SchemaOutputPanel data={data} filename="video-schema.json" />
    </div>
  );
}

function WebApplicationSchemaForm() {
  const [name, setName] = useState("ToolVedika SEO Tools");
  const [url, setUrl] = useState("https://seo.toolvedika.com/");
  const [description, setDescription] = useState("Free browser-based SEO tools for meta tags, keywords, technical SEO, and schema.");
  const [applicationCategory, setApplicationCategory] = useState("UtilitiesApplication");
  const [operatingSystem, setOperatingSystem] = useState("Any");
  const [price, setPrice] = useState("0");
  const [currency, setCurrency] = useState("USD");

  const data = useMemo(
    () => buildWebApplicationSchema({ name, url, description, applicationCategory, operatingSystem, price, currency }),
    [name, url, description, applicationCategory, operatingSystem, price, currency]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div><label className="text-sm font-semibold">App Name (Required)</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">App URL (Required)</label><input type="url" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="sm:col-span-2"><label className="text-sm font-semibold">Description</label><input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Category</label><input type="text" value={applicationCategory} onChange={(e) => setApplicationCategory(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Operating System</label><input type="text" value={operatingSystem} onChange={(e) => setOperatingSystem(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Price (0 for free)</label><input type="text" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Currency</label><input type="text" value={currency} onChange={(e) => setCurrency(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>
      <SchemaOutputPanel data={data} filename="webapplication-schema.json" />
    </div>
  );
}

function JsonLdValidatorTool() {
  const [raw, setRaw] = useState(`{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is this JSON-LD valid?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, syntax and required Schema.org properties are checked locally."
      }
    }
  ]
}`);

  const results = useMemo(() => validateJsonLdInput(raw), [raw]);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">
          Paste JSON-LD or HTML containing &lt;script type=&quot;application/ld+json&quot;&gt;
        </label>
        <textarea
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          rows={9}
          spellCheck={false}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      {results.map((block) => (
        <div key={block.index} className="space-y-3 rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold">
              Block #{block.index} &mdash; @type: {block.type}
            </h3>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                block.validJson && block.errors.length === 0
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                  : "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300"
              }`}
            >
              {block.validJson && block.errors.length === 0 ? "Valid JSON-LD" : "Has Errors"}
            </span>
          </div>

          <ValidationMessages
            messages={[
              ...block.errors.map((e) => ({ level: "error" as const, message: e })),
              ...block.warnings.map((w) => ({ level: "warning" as const, message: w })),
            ]}
          />

          {block.validJson && (
            <CodePreview title="Formatted JSON-LD" code={block.formattedJson} filename="validated-schema.json" />
          )}
        </div>
      ))}
    </div>
  );
}
