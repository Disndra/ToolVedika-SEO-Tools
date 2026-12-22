"use client";

import React, { useMemo, useState } from "react";
import { CopyButton, DownloadButton, ResetButton } from "../ActionButtons";
import { ValidationMessages } from "../ValidationMessages";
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

const SAMPLE_ARTICLE = `<h1>Technical SEO Guide for Static Websites</h1>
<p>Static websites deployed on modern CDNs offer fast page load times and strong security. However, technical SEO fundamentals like canonical tags, XML sitemaps, and structured data remain essential for search engine crawling and indexing.</p>
<h2>1. Clean Metadata and Headings</h2>
<p>Every indexable page should include a unique title tag, a concise meta description, and a single primary H1 heading. Supporting H2 and H3 subheadings help readers scan complex topics quickly.</p>
<h2>2. Crawlability and Sitemaps</h2>
<p>Provide an accurate XML sitemap and a clean robots.txt file so search engine bots can discover important URLs efficiently without wasting crawl budget on utility parameters.</p>`;

export function KeywordToolsImpl({ slug }: { slug: string }) {
  switch (slug) {
    case "keyword-density-checker":
      return <KeywordDensityChecker />;
    case "keyword-frequency-analyzer":
      return <KeywordFrequencyAnalyzer />;
    case "keyword-position-checker":
      return <KeywordPositionChecker />;
    case "long-tail-keyword-generator":
      return <LongTailKeywordGenerator />;
    case "keyword-permutation-generator":
      return <KeywordPermutationGenerator />;
    case "keyword-list-cleaner":
      return <KeywordListCleaner />;
    case "keyword-grouping-tool":
      return <KeywordGroupingTool />;
    case "keyword-merge-tool":
      return <KeywordMergeTool />;
    case "seo-content-analyzer":
      return <SeoContentAnalyzer />;
    case "heading-structure-checker":
      return <HeadingStructureChecker />;
    case "readability-score-checker":
      return <ReadabilityScoreChecker />;
    case "content-length-analyzer":
      return <ContentLengthAnalyzer />;
    default:
      return null;
  }
}

function KeywordDensityChecker() {
  const [text, setText] = useState(SAMPLE_ARTICLE);
  const [targetPhrase, setTargetPhrase] = useState("technical seo");
  const [filterStopWords, setFilterStopWords] = useState(true);
  const [tab, setTab] = useState<1 | 2 | 3>(1);

  const result = useMemo(
    () => analyzeKeywordDensity(text, { filterStopWords, targetPhrase, limit: 20 }),
    [text, filterStopWords, targetPhrase]
  );

  const rows = tab === 1 ? result.oneWord : tab === 2 ? result.twoWord : result.threeWord;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <label className="text-sm font-semibold">Content or HTML</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold">Target Keyword (optional)</label>
            <input
              type="text"
              value={targetPhrase}
              onChange={(e) => setTargetPhrase(e.target.value)}
              placeholder="e.g., technical seo"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={filterStopWords}
              onChange={(e) => setFilterStopWords(e.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />
            Filter English stop words
          </label>
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <div>
              <div className="text-xs text-slate-500">Total Words</div>
              <div className="text-xl font-bold">{result.totalWords}</div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Unique Words</div>
              <div className="text-xl font-bold">{result.uniqueWords}</div>
            </div>
          </div>
          {result.targetMatch && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-sm dark:border-blue-900 dark:bg-blue-950/40">
              <div className="text-xs font-semibold uppercase text-blue-700 dark:text-blue-300">
                Target Phrase Match
              </div>
              <div className="mt-1 font-semibold">
                &ldquo;{result.targetMatch.phrase}&rdquo;: {result.targetMatch.count}x (
                {result.targetMatch.density}%)
              </div>
            </div>
          )}
          <ResetButton onReset={() => setText("")} label="Clear Text" />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {([1, 2, 3] as const).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setTab(n)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold ${
              tab === n
                ? "bg-blue-600 text-white"
                : "border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            {n}-Word Phrases
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950">
            <tr>
              <th className="px-4 py-3">Keyword / Phrase</th>
              <th className="px-4 py-3">Occurrences</th>
              <th className="px-4 py-3">Density</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-slate-500">
                  Enter text above to see phrase frequencies.
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.phrase}>
                  <td className="px-4 py-2.5 font-medium">{r.phrase}</td>
                  <td className="px-4 py-2.5">{r.count}</td>
                  <td className="px-4 py-2.5">{r.density}%</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">
        Note: There is no universal &ldquo;ideal&rdquo; keyword density percentage. Write naturally for readers and avoid forced repetition.
      </p>
    </div>
  );
}

function KeywordFrequencyAnalyzer() {
  const [text, setText] = useState(SAMPLE_ARTICLE);
  const [targets, setTargets] = useState("technical seo, sitemap, canonical, headings");
  const [caseSensitive, setCaseSensitive] = useState(false);

  const res = useMemo(
    () => analyzeKeywordFrequency(text, targets, caseSensitive),
    [text, targets, caseSensitive]
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Content or HTML</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-semibold">
              Target Keywords (comma or newline separated)
            </label>
            <textarea
              value={targets}
              onChange={(e) => setTargets(e.target.value)}
              rows={4}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={caseSensitive}
              onChange={(e) => setCaseSensitive(e.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />
            Case-sensitive matching
          </label>
          <p className="text-xs text-slate-500">Total words analyzed: {res.totalWords}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950">
            <tr>
              <th className="px-4 py-3">Target Keyword</th>
              <th className="px-4 py-3">Count</th>
              <th className="px-4 py-3">Share of Words</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {res.targets.map((t) => (
              <tr key={t.keyword}>
                <td className="px-4 py-2.5 font-medium">{t.keyword}</td>
                <td className="px-4 py-2.5">{t.count}</td>
                <td className="px-4 py-2.5">{t.percentage}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KeywordPositionChecker() {
  const [text, setText] = useState(SAMPLE_ARTICLE);
  const [keywords, setKeywords] = useState("technical seo, XML sitemap, robots.txt, missing term");

  const res = useMemo(() => checkKeywordPositionInContent(text, keywords), [text, keywords]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Supplied Content / HTML</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Keywords to Locate</label>
          <textarea
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            rows={4}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
          <p className="mt-2 text-xs text-slate-500">
            Checks keyword placement within your supplied text ({res.totalWords} words,{" "}
            {res.totalParagraphs} paragraphs)—not live Google search rankings.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950">
            <tr>
              <th className="px-4 py-3">Keyword</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Occurrences</th>
              <th className="px-4 py-3">First Position</th>
              <th className="px-4 py-3">Paragraphs</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {res.results.map((r) => (
              <tr key={r.keyword}>
                <td className="px-4 py-2.5 font-medium">{r.keyword}</td>
                <td className="px-4 py-2.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                      r.found
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                    }`}
                  >
                    {r.found ? "Found" : "Not found"}
                  </span>
                </td>
                <td className="px-4 py-2.5">{r.occurrences}</td>
                <td className="px-4 py-2.5">
                  {r.firstWordIndex ? `Word #${r.firstWordIndex} (${r.firstPercent}%)` : "—"}
                </td>
                <td className="px-4 py-2.5">
                  {r.paragraphIndices.length ? r.paragraphIndices.map((p) => `#${p}`).join(", ") : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LongTailKeywordGenerator() {
  const [seeds, setSeeds] = useState("seo audit\nsitemap generator\nschema markup");
  const [prefixes, setPrefixes] = useState("free\nbest\nhow to\nonline");
  const [suffixes, setSuffixes] = useState("tool\nchecklist\nguide\nfor beginners");
  const [locations, setLocations] = useState("");

  const list = useMemo(
    () =>
      generateLongTailCombinations({
        seeds: seeds.split("\n"),
        prefixes: prefixes.split("\n"),
        suffixes: suffixes.split("\n"),
        locations: locations.split("\n"),
      }),
    [seeds, prefixes, suffixes, locations]
  );

  const output = list.join("\n");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="text-sm font-semibold">Seed Keywords</label>
          <textarea
            value={seeds}
            onChange={(e) => setSeeds(e.target.value)}
            rows={5}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Prefixes</label>
          <textarea
            value={prefixes}
            onChange={(e) => setPrefixes(e.target.value)}
            rows={5}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Suffixes</label>
          <textarea
            value={suffixes}
            onChange={(e) => setSuffixes(e.target.value)}
            rows={5}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Locations (optional)</label>
          <textarea
            value={locations}
            onChange={(e) => setLocations(e.target.value)}
            rows={5}
            placeholder="london&#10;new york"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold">
          Generated Combinations ({list.length})
        </span>
        <div className="flex gap-2">
          <CopyButton text={output} />
          <DownloadButton content={output} filename="long-tail-keywords.txt" />
        </div>
      </div>

      <textarea
        readOnly
        value={output}
        rows={8}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950"
      />
      <p className="text-xs text-slate-500">
        Generated locally via text combinations. No external search volume, CPC, or difficulty metrics are claimed.
      </p>
    </div>
  );
}

function KeywordPermutationGenerator() {
  const [listA, setListA] = useState("free\nbest\nfast");
  const [listB, setListB] = useState("seo\nmeta tag\nsitemap");
  const [listC, setListC] = useState("tool\ngenerator");
  const [matchType, setMatchType] = useState<"broad" | "phrase" | "exact">("broad");

  const perms = useMemo(
    () =>
      generateKeywordPermutations({
        listA: listA.split("\n"),
        listB: listB.split("\n"),
        listC: listC.split("\n"),
        separator: " ",
        matchType,
      }),
    [listA, listB, listC, matchType]
  );

  const output = perms.join("\n");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="text-sm font-semibold">List A</label>
          <textarea
            value={listA}
            onChange={(e) => setListA(e.target.value)}
            rows={5}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">List B</label>
          <textarea
            value={listB}
            onChange={(e) => setListB(e.target.value)}
            rows={5}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">List C (optional)</label>
          <textarea
            value={listC}
            onChange={(e) => setListC(e.target.value)}
            rows={5}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold">Match Format:</span>
          {(["broad", "phrase", "exact"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMatchType(m)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                matchType === m
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 dark:border-slate-700"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <CopyButton text={output} />
          <DownloadButton content={output} filename="keyword-permutations.txt" />
        </div>
      </div>

      <textarea
        readOnly
        value={output}
        rows={8}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950"
      />
    </div>
  );
}

function KeywordListCleaner() {
  const [raw, setRaw] = useState(
    "  SEO Tools \nseo tools\nMeta Tag Generator!\n12345\nXML Sitemap Generator\nmeta tag generator"
  );
  const [lowercase, setLowercase] = useState(true);
  const [deduplicate, setDeduplicate] = useState(true);
  const [stripPunctuation, setStripPunctuation] = useState(true);
  const [removeNumbersOnly, setRemoveNumbersOnly] = useState(true);
  const [sortMode, setSortMode] = useState<"none" | "alpha" | "length-asc" | "length-desc">(
    "alpha"
  );

  const res = useMemo(
    () =>
      cleanKeywordList(raw, {
        lowercase,
        deduplicate,
        stripPunctuation,
        removeNumbersOnly,
        sortMode,
      }),
    [raw, lowercase, deduplicate, stripPunctuation, removeNumbersOnly, sortMode]
  );

  const output = res.cleaned.join("\n");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" checked={lowercase} onChange={(e) => setLowercase(e.target.checked)} className="h-4 w-4 accent-blue-600" />
          Lowercase
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" checked={deduplicate} onChange={(e) => setDeduplicate(e.target.checked)} className="h-4 w-4 accent-blue-600" />
          Remove duplicates
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" checked={stripPunctuation} onChange={(e) => setStripPunctuation(e.target.checked)} className="h-4 w-4 accent-blue-600" />
          Strip punctuation
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" checked={removeNumbersOnly} onChange={(e) => setRemoveNumbersOnly(e.target.checked)} className="h-4 w-4 accent-blue-600" />
          Remove numbers-only lines
        </label>
        <select
          value={sortMode}
          onChange={(e) =>
            setSortMode(e.target.value as "none" | "alpha" | "length-asc" | "length-desc")
          }
          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="alpha">Sort A–Z</option>
          <option value="length-asc">Sort Shortest First</option>
          <option value="length-desc">Sort Longest First</option>
          <option value="none">Original Order</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Raw Keywords ({res.originalCount})</label>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={8}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold">
              Cleaned ({res.cleaned.length}, {res.removedDuplicates} dupes removed)
            </label>
            <div className="flex gap-2">
              <CopyButton text={output} />
              <DownloadButton content={output} filename="cleaned-keywords.txt" />
            </div>
          </div>
          <textarea
            readOnly
            value={output}
            rows={8}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950"
          />
        </div>
      </div>
    </div>
  );
}

function KeywordGroupingTool() {
  const [raw, setRaw] = useState(
    "xml sitemap generator\nxml sitemap validator\nrobots txt generator\nrobots txt tester\nfaq schema generator\narticle schema generator"
  );
  const [customGroups, setCustomGroups] = useState("");

  const groups = useMemo(() => groupKeywordsLocally(raw, customGroups), [raw, customGroups]);
  const csv = groups
    .flatMap((g) => g.keywords.map((k) => `"${g.group.replace(/"/g, '""')}","${k.replace(/"/g, '""')}"`))
    .join("\n");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Keywords (one per line)</label>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={7}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">
            Custom Group Buckets (optional, comma/newline separated)
          </label>
          <textarea
            value={customGroups}
            onChange={(e) => setCustomGroups(e.target.value)}
            rows={4}
            placeholder="Leave empty for automatic shared-token clustering"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
          <div className="mt-3 flex gap-2">
            <DownloadButton
              content={`Group,Keyword\n${csv}`}
              filename="keyword-groups.csv"
              mimeType="text/csv;charset=utf-8"
              label="Download CSV"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div
            key={g.group}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold">{g.group}</h3>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                {g.keywords.length}
              </span>
            </div>
            <ul className="mt-2.5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              {g.keywords.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function KeywordMergeTool() {
  const [listA, setListA] = useState("meta tag generator\nserp preview\nrobots txt generator");
  const [listB, setListB] = useState("serp preview\nxml sitemap generator\nfaq schema generator");
  const [op, setOp] = useState<"union" | "intersection" | "diff-a" | "diff-b">("union");

  const res = useMemo(() => mergeKeywordLists(listA, listB, op), [listA, listB, op]);
  const output = res.result.join("\n");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">List A ({res.countA})</label>
          <textarea
            value={listA}
            onChange={(e) => setListA(e.target.value)}
            rows={6}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">List B ({res.countB})</label>
          <textarea
            value={listB}
            onChange={(e) => setListB(e.target.value)}
            rows={6}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "union", label: "Union (A ∪ B)" },
            { id: "intersection", label: "Common (A ∩ B)" },
            { id: "diff-a", label: "Only in A" },
            { id: "diff-b", label: "Only in B" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOp(item.id as typeof op)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                op === item.id
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 dark:border-slate-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <CopyButton text={output} />
          <DownloadButton content={output} filename="merged-keywords.txt" />
        </div>
      </div>

      <textarea
        readOnly
        value={output}
        rows={7}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs dark:border-slate-800 dark:bg-slate-950"
      />
    </div>
  );
}

function SeoContentAnalyzer() {
  const [content, setContent] = useState(SAMPLE_ARTICLE);
  const [focusKw, setFocusKw] = useState("technical seo");

  const length = useMemo(() => analyzeContentLength(content), [content]);
  const read = useMemo(() => analyzeReadability(content), [content]);
  const headings = useMemo(() => analyzeHeadingStructure(content), [content]);
  const pos = useMemo(
    () => checkKeywordPositionInContent(content, focusKw),
    [content, focusKw]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <label className="text-sm font-semibold">Article Draft or HTML</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={8}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-semibold">Focus Keyword (optional)</label>
          <input
            type="text"
            value={focusKw}
            onChange={(e) => setFocusKw(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            {[
              { label: "Words", val: length.words },
              { label: "Reading Time", val: `${length.readingMinutes} min` },
              { label: "Flesch Ease", val: read.fleschReadingEase },
              { label: "Grade Level", val: read.fleschKincaidGrade },
              { label: "Headings", val: headings.headings.length },
              { label: "KW Count", val: pos.results[0]?.occurrences ?? 0 },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="text-[11px] text-slate-500">{stat.label}</div>
                <div className="text-lg font-bold">{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {headings.warnings.length > 0 && (
        <ValidationMessages
          messages={headings.warnings.map((w) => ({ level: "warning", message: w }))}
        />
      )}
    </div>
  );
}

function HeadingStructureChecker() {
  const [input, setInput] = useState(SAMPLE_ARTICLE);
  const res = useMemo(() => analyzeHeadingStructure(input), [input]);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">HTML or Markdown Content</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={7}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      {res.warnings.length > 0 ? (
        <ValidationMessages
          messages={res.warnings.map((w) => ({ level: "warning", message: w }))}
        />
      ) : (
        <ValidationMessages
          messages={[{ level: "success", message: "Heading hierarchy is sequential with a single H1." }]}
        />
      )}

      <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
        <h3 className="text-sm font-bold">Document Outline ({res.headings.length} headings)</h3>
        <ul className="mt-3 space-y-1.5 text-sm">
          {res.headings.map((h, i) => (
            <li
              key={i}
              style={{ paddingLeft: `${(h.level - 1) * 16}px` }}
              className="flex items-center gap-2"
            >
              <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                H{h.level}
              </span>
              <span className="text-slate-800 dark:text-slate-200">{h.text || "(empty)"}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ReadabilityScoreChecker() {
  const [text, setText] = useState(SAMPLE_ARTICLE);
  const res = useMemo(() => analyzeReadability(text), [text]);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">Text or HTML Content</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={7}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Flesch Reading Ease", value: res.fleschReadingEase },
          { label: "Grade Level", value: res.fleschKincaidGrade },
          { label: "Readability Tier", value: res.label },
          { label: "Avg Words / Sentence", value: res.avgWordsPerSentence },
          { label: "Words", value: res.words },
          { label: "Sentences", value: res.sentences },
          { label: "Syllables", value: res.syllables },
          { label: "Avg Syllables / Word", value: res.avgSyllablesPerWord },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="text-xs text-slate-500">{card.label}</div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {card.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContentLengthAnalyzer() {
  const [text, setText] = useState(SAMPLE_ARTICLE);
  const res = useMemo(() => analyzeContentLength(text), [text]);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">Text or HTML Content</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={7}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Words", value: res.words },
          { label: "Characters (with spaces)", value: res.charsWithSpaces },
          { label: "Characters (no spaces)", value: res.charsWithoutSpaces },
          { label: "Sentences", value: res.sentences },
          { label: "Paragraphs", value: res.paragraphs },
          { label: "Est. Reading Time", value: `${res.readingMinutes} min` },
          { label: "Est. Speaking Time", value: `${res.speakingMinutes} min` },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="text-xs text-slate-500">{item.label}</div>
            <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
