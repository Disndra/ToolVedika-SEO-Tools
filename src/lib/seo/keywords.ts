import { extractPlainText, parseHtmlDocument } from "./escape";

export const ENGLISH_STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has", "he",
  "in", "is", "it", "its", "of", "on", "or", "that", "the", "to", "was", "were",
  "will", "with", "this", "these", "those", "you", "your", "we", "our", "they",
  "their", "i", "me", "my", "can", "could", "should", "would", "have", "had",
  "not", "but", "if", "so", "than", "then", "there", "what", "when", "where",
  "which", "who", "why", "how", "all", "any", "both", "each", "more", "most",
  "other", "some", "such", "no", "nor", "only", "own", "same", "too", "very",
  "about", "into", "through", "during", "before", "after", "above", "below",
  "up", "down", "out", "off", "over", "under", "again", "further", "once",
]);

export function tokenizeWords(input: string): string[] {
  const plain = extractPlainText(input);
  if (!plain) return [];
  const matches = plain.toLowerCase().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu);
  return matches ? matches : [];
}

export interface NGramEntry {
  phrase: string;
  count: number;
  density: number;
}

export interface KeywordDensityResult {
  totalWords: number;
  uniqueWords: number;
  oneWord: NGramEntry[];
  twoWord: NGramEntry[];
  threeWord: NGramEntry[];
  targetMatch?: { phrase: string; count: number; density: number };
}

export function analyzeKeywordDensity(
  input: string,
  options: { filterStopWords?: boolean; targetPhrase?: string; limit?: number } = {}
): KeywordDensityResult {
  const { filterStopWords = true, targetPhrase = "", limit = 20 } = options;
  const allWords = tokenizeWords(input);
  const totalWords = allWords.length;
  const uniqueWords = new Set(allWords).size;

  const filtered = filterStopWords
    ? allWords.filter((w) => !ENGLISH_STOP_WORDS.has(w) && w.length > 1)
    : allWords;

  const buildNGrams = (n: number): NGramEntry[] => {
    const map = new Map<string, number>();
    const source = n === 1 ? filtered : allWords;
    for (let i = 0; i <= source.length - n; i++) {
      const slice = source.slice(i, i + n);
      if (
        n > 1 &&
        filterStopWords &&
        slice.every((w) => ENGLISH_STOP_WORDS.has(w))
      ) {
        continue;
      }
      const phrase = slice.join(" ");
      map.set(phrase, (map.get(phrase) || 0) + 1);
    }
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, limit)
      .map(([phrase, count]) => ({
        phrase,
        count,
        density: totalWords > 0 ? Number(((count * n * 100) / totalWords).toFixed(2)) : 0,
      }));
  };

  let targetMatch: KeywordDensityResult["targetMatch"];
  const cleanTarget = targetPhrase.trim().toLowerCase();
  if (cleanTarget && totalWords > 0) {
    const targetTokens = tokenizeWords(cleanTarget);
    const n = targetTokens.length || 1;
    let count = 0;
    for (let i = 0; i <= allWords.length - n; i++) {
      if (allWords.slice(i, i + n).join(" ") === targetTokens.join(" ")) {
        count++;
      }
    }
    targetMatch = {
      phrase: cleanTarget,
      count,
      density: Number(((count * n * 100) / totalWords).toFixed(2)),
    };
  }

  return {
    totalWords,
    uniqueWords,
    oneWord: buildNGrams(1),
    twoWord: buildNGrams(2),
    threeWord: buildNGrams(3),
    targetMatch,
  };
}

export function analyzeKeywordFrequency(
  text: string,
  targetsRaw: string,
  caseSensitive = false
): {
  totalWords: number;
  targets: Array<{ keyword: string; count: number; percentage: number }>;
} {
  const plain = extractPlainText(text);
  const words = tokenizeWords(plain);
  const totalWords = words.length;
  const targets = targetsRaw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const haystack = caseSensitive ? plain : plain.toLowerCase();

  const results = targets.map((kw) => {
    const needle = caseSensitive ? kw : kw.toLowerCase();
    const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, "gu");
    const matches = haystack.match(regex);
    const count = matches ? matches.length : 0;
    const kwWords = Math.max(1, needle.split(/\s+/).length);
    return {
      keyword: kw,
      count,
      percentage: totalWords > 0 ? Number(((count * kwWords * 100) / totalWords).toFixed(2)) : 0,
    };
  });

  return { totalWords, targets: results };
}

export interface ContentPositionResult {
  keyword: string;
  found: boolean;
  occurrences: number;
  firstWordIndex: number | null;
  firstPercent: number | null;
  paragraphIndices: number[];
}

export function checkKeywordPositionInContent(
  input: string,
  keywordsRaw: string
): { totalWords: number; totalParagraphs: number; results: ContentPositionResult[] } {
  const plain = extractPlainText(input);
  const words = tokenizeWords(plain);
  const paragraphs = input
    .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const keywords = keywordsRaw
    .split(/[\n,]+/)
    .map((k) => k.trim())
    .filter(Boolean);

  const results = keywords.map((keyword) => {
    const kwTokens = tokenizeWords(keyword);
    if (kwTokens.length === 0) {
      return {
        keyword,
        found: false,
        occurrences: 0,
        firstWordIndex: null,
        firstPercent: null,
        paragraphIndices: [],
      };
    }

    let firstWordIndex: number | null = null;
    let occurrences = 0;
    for (let i = 0; i <= words.length - kwTokens.length; i++) {
      if (words.slice(i, i + kwTokens.length).join(" ") === kwTokens.join(" ")) {
        if (firstWordIndex === null) firstWordIndex = i + 1;
        occurrences++;
      }
    }

    const paragraphIndices: number[] = [];
    const escaped = keyword.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escaped}\\b`, "i");
    paragraphs.forEach((p, idx) => {
      if (regex.test(p)) paragraphIndices.push(idx + 1);
    });

    return {
      keyword,
      found: occurrences > 0,
      occurrences,
      firstWordIndex,
      firstPercent:
        firstWordIndex !== null && words.length > 0
          ? Number(((firstWordIndex / words.length) * 100).toFixed(1))
          : null,
      paragraphIndices,
    };
  });

  return {
    totalWords: words.length,
    totalParagraphs: paragraphs.length,
    results,
  };
}

export function generateLongTailCombinations(params: {
  seeds: string[];
  prefixes: string[];
  suffixes: string[];
  locations: string[];
  maxResults?: number;
}): string[] {
  const { seeds, prefixes, suffixes, locations, maxResults = 1500 } = params;
  const clean = (arr: string[]) =>
    Array.from(new Set(arr.map((s) => s.trim()).filter(Boolean)));

  const sList = clean(seeds);
  const pList = clean(prefixes);
  const sufList = clean(suffixes);
  const locList = clean(locations);

  const out = new Set<string>();
  const push = (val: string) => {
    if (out.size < maxResults) {
      out.add(val.replace(/\s+/g, " ").trim());
    }
  };

  for (const seed of sList) {
    for (const pre of pList) push(`${pre} ${seed}`);
    for (const suf of sufList) push(`${seed} ${suf}`);
    for (const loc of locList) {
      push(`${seed} in ${loc}`);
      push(`${seed} ${loc}`);
      for (const pre of pList) push(`${pre} ${seed} in ${loc}`);
    }
  }

  return Array.from(out);
}

export function generateKeywordPermutations(params: {
  listA: string[];
  listB: string[];
  listC: string[];
  separator: string;
  matchType: "broad" | "phrase" | "exact";
  maxResults?: number;
}): string[] {
  const clean = (arr: string[]) =>
    Array.from(new Set(arr.map((s) => s.trim()).filter(Boolean)));
  const a = clean(params.listA);
  const b = clean(params.listB);
  const c = clean(params.listC);
  const max = params.maxResults ?? 2000;

  if (!a.length || !b.length) return [];

  const results: string[] = [];
  const format = (phrase: string) => {
    if (params.matchType === "phrase") return `"${phrase}"`;
    if (params.matchType === "exact") return `[${phrase}]`;
    return phrase;
  };

  for (const x of a) {
    for (const y of b) {
      if (c.length > 0) {
        for (const z of c) {
          if (results.length >= max) return results;
          results.push(format([x, y, z].join(params.separator)));
        }
      } else {
        if (results.length >= max) return results;
        results.push(format([x, y].join(params.separator)));
      }
    }
  }
  return results;
}

export function cleanKeywordList(
  raw: string,
  options: {
    lowercase: boolean;
    deduplicate: boolean;
    stripPunctuation: boolean;
    removeNumbersOnly: boolean;
    sortMode: "none" | "alpha" | "length-asc" | "length-desc";
  }
): { cleaned: string[]; originalCount: number; removedDuplicates: number } {
  const lines = raw
    .split(/[\n,]+/)
    .map((l) => l.trim().replace(/\s+/g, " "))
    .filter(Boolean);

  const originalCount = lines.length;
  let processed = lines.map((line) => {
    let val = line;
    if (options.lowercase) val = val.toLowerCase();
    if (options.stripPunctuation) {
      val = val.replace(/[^\p{L}\p{N}\s-]/gu, " ").replace(/\s+/g, " ").trim();
    }
    return val;
  }).filter(Boolean);

  if (options.removeNumbersOnly) {
    processed = processed.filter((item) => !/^\d+$/.test(item));
  }

  let removedDuplicates = 0;
  if (options.deduplicate) {
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const item of processed) {
      const key = item.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(item);
      } else {
        removedDuplicates++;
      }
    }
    processed = unique;
  }

  if (options.sortMode === "alpha") {
    processed.sort((a, b) => a.localeCompare(b));
  } else if (options.sortMode === "length-asc") {
    processed.sort((a, b) => a.length - b.length || a.localeCompare(b));
  } else if (options.sortMode === "length-desc") {
    processed.sort((a, b) => b.length - a.length || a.localeCompare(b));
  }

  return { cleaned: processed, originalCount, removedDuplicates };
}

export function groupKeywordsLocally(
  rawKeywords: string,
  customGroupsRaw = ""
): Array<{ group: string; keywords: string[] }> {
  const keywords = Array.from(
    new Set(
      rawKeywords
        .split(/\n+/)
        .map((k) => k.trim())
        .filter(Boolean)
    )
  );

  const customBuckets = customGroupsRaw
    .split(/[\n,]+/)
    .map((g) => g.trim().toLowerCase())
    .filter(Boolean);

  const buckets = new Map<string, string[]>();

  if (customBuckets.length > 0) {
    for (const kw of keywords) {
      const lower = kw.toLowerCase();
      const matched = customBuckets.find((b) => lower.includes(b)) || "Other";
      const list = buckets.get(matched) || [];
      list.push(kw);
      buckets.set(matched, list);
    }
  } else {
    // Token-frequency clustering
    const tokenCounts = new Map<string, number>();
    const kwTokens = keywords.map((kw) => {
      const tokens = tokenizeWords(kw).filter((t) => !ENGLISH_STOP_WORDS.has(t) && t.length > 2);
      for (const t of new Set(tokens)) {
        tokenCounts.set(t, (tokenCounts.get(t) || 0) + 1);
      }
      return { kw, tokens };
    });

    for (const { kw, tokens } of kwTokens) {
      let bestToken = "General";
      let bestScore = 1;
      for (const t of tokens) {
        const count = tokenCounts.get(t) || 0;
        if (count > bestScore) {
          bestScore = count;
          bestToken = t;
        }
      }
      const groupName = bestToken.charAt(0).toUpperCase() + bestToken.slice(1);
      const list = buckets.get(groupName) || [];
      list.push(kw);
      buckets.set(groupName, list);
    }
  }

  return Array.from(buckets.entries())
    .map(([group, list]) => ({ group, keywords: list }))
    .sort((a, b) => b.keywords.length - a.keywords.length);
}

export function mergeKeywordLists(
  rawA: string,
  rawB: string,
  operation: "union" | "intersection" | "diff-a" | "diff-b"
): { result: string[]; countA: number; countB: number } {
  const parse = (raw: string) => {
    const map = new Map<string, string>();
    for (const item of raw.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean)) {
      const key = item.toLowerCase();
      if (!map.has(key)) map.set(key, item);
    }
    return map;
  };

  const mapA = parse(rawA);
  const mapB = parse(rawB);
  const result: string[] = [];

  if (operation === "union") {
    const combined = new Map<string, string>([...mapA, ...mapB]);
    result.push(...combined.values());
  } else if (operation === "intersection") {
    for (const [k, v] of mapA.entries()) {
      if (mapB.has(k)) result.push(v);
    }
  } else if (operation === "diff-a") {
    for (const [k, v] of mapA.entries()) {
      if (!mapB.has(k)) result.push(v);
    }
  } else if (operation === "diff-b") {
    for (const [k, v] of mapB.entries()) {
      if (!mapA.has(k)) result.push(v);
    }
  }

  result.sort((a, b) => a.localeCompare(b));
  return { result, countA: mapA.size, countB: mapB.size };
}

export interface HeadingNode {
  level: number;
  text: string;
}

export function analyzeHeadingStructure(input: string): {
  headings: HeadingNode[];
  counts: Record<number, number>;
  warnings: string[];
} {
  const headings: HeadingNode[] = [];
  const trimmed = input.trim();
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

  if (/<h[1-6]\b/i.test(trimmed)) {
    const doc = parseHtmlDocument(trimmed);
    if (doc) {
      doc.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((el) => {
        const level = Number(el.tagName.slice(1));
        const text = (el.textContent || "").replace(/\s+/g, " ").trim();
        headings.push({ level, text });
        counts[level] = (counts[level] || 0) + 1;
      });
    } else {
      const regex = /<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi;
      let match: RegExpExecArray | null;
      while ((match = regex.exec(trimmed)) !== null) {
        const level = Number(match[1]);
        const text = match[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        headings.push({ level, text });
        counts[level] = (counts[level] || 0) + 1;
      }
    }
  } else {
    // Markdown headings
    for (const line of trimmed.split(/\n/)) {
      const m = line.match(/^(#{1,6})\s+(.+)$/);
      if (m) {
        const level = m[1].length;
        const text = m[2].trim();
        headings.push({ level, text });
        counts[level] = (counts[level] || 0) + 1;
      }
    }
  }

  const warnings: string[] = [];
  if (headings.length === 0) {
    warnings.push("No H1–H6 headings found.");
  } else {
    if (counts[1] === 0) warnings.push("No H1 heading detected.");
    if (counts[1] > 1) warnings.push(`Multiple H1 headings detected (${counts[1]}).`);
    for (let i = 1; i < headings.length; i++) {
      if (headings[i].level - headings[i - 1].level > 1) {
        warnings.push(
          `Skipped heading level from H${headings[i - 1].level} to H${headings[i].level} ("${headings[i].text.slice(0, 40)}").`
        );
      }
    }
    const emptyCount = headings.filter((h) => !h.text).length;
    if (emptyCount > 0) warnings.push(`${emptyCount} empty heading tag(s) detected.`);
  }

  return { headings, counts, warnings };
}

export function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return 0;
  if (clean.length <= 3) return 1;
  const trimmed = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const matches = trimmed.match(/[aeiouy]{1,2}/g);
  return Math.max(1, matches ? matches.length : 1);
}

export interface ReadabilityResult {
  words: number;
  sentences: number;
  syllables: number;
  avgWordsPerSentence: number;
  avgSyllablesPerWord: number;
  fleschReadingEase: number;
  fleschKincaidGrade: number;
  label: string;
}

export function analyzeReadability(input: string): ReadabilityResult {
  const plain = extractPlainText(input);
  const words = tokenizeWords(plain);
  const sentenceParts = plain
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const sentences = Math.max(1, sentenceParts.length);
  const wordCount = words.length;

  if (wordCount === 0) {
    return {
      words: 0,
      sentences: 0,
      syllables: 0,
      avgWordsPerSentence: 0,
      avgSyllablesPerWord: 0,
      fleschReadingEase: 0,
      fleschKincaidGrade: 0,
      label: "No text supplied",
    };
  }

  const syllables = words.reduce((acc, w) => acc + countSyllables(w), 0);
  const avgWordsPerSentence = wordCount / sentences;
  const avgSyllablesPerWord = syllables / wordCount;

  const ease = Math.max(
    0,
    Math.min(100, 206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord)
  );
  const grade = Math.max(
    0,
    0.39 * avgWordsPerSentence + 11.8 * avgSyllablesPerWord - 15.59
  );

  let label = "Standard";
  if (ease >= 80) label = "Very Easy to Read";
  else if (ease >= 60) label = "Plain & Accessible";
  else if (ease >= 45) label = "Moderately Difficult";
  else label = "Complex / Technical";

  return {
    words: wordCount,
    sentences,
    syllables,
    avgWordsPerSentence: Number(avgWordsPerSentence.toFixed(1)),
    avgSyllablesPerWord: Number(avgSyllablesPerWord.toFixed(2)),
    fleschReadingEase: Number(ease.toFixed(1)),
    fleschKincaidGrade: Number(grade.toFixed(1)),
    label,
  };
}

export function analyzeContentLength(input: string) {
  const plain = extractPlainText(input);
  const words = tokenizeWords(plain);
  const charsWithSpaces = plain.length;
  const charsWithoutSpaces = plain.replace(/\s+/g, "").length;
  const sentences = plain
    ? plain.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length
    : 0;
  const paragraphs = input
    .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean).length;

  return {
    words: words.length,
    charsWithSpaces,
    charsWithoutSpaces,
    sentences,
    paragraphs,
    readingMinutes: Math.max(1, Math.ceil(words.length / 200)),
    speakingMinutes: Math.max(1, Math.ceil(words.length / 130)),
  };
}
