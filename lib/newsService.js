const Parser = require("rss-parser");
const newsSources = require("../newsSources");

const parser = new Parser({
  timeout: 10000,
  headers: {
    "User-Agent": "PulseNews/1.0 (+https://example.com; RSS aggregator)"
  }
});

const CACHE_TTL_MS = 45 * 60 * 1000;
let cache = {
  timestamp: 0,
  items: []
};

const CATEGORY_KEYWORDS = {
  sport: ["sport", "fussball", "fußball", "tennis", "formel", "liga", "team", "spiel", "turnier", "olympia"],
  wirtschaft: ["wirtschaft", "markt", "boerse", "börse", "aktie", "unternehmen", "inflation", "zins", "euro"],
  technologie: ["ki", "ai", "tech", "software", "chip", "cyber", "digital", "app", "daten", "robotik"],
  mode: ["mode", "fashion", "couture", "designer", "kollektion", "style", "look", "runway"]
};

function stripHtml(value = "") {
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeUrl(url = "") {
  try {
    const parsed = new URL(url);
    parsed.hash = "";
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((key) => {
      parsed.searchParams.delete(key);
    });
    return parsed.toString();
  } catch {
    return url;
  }
}

function detectCategory(sourceCategory, title, text) {
  if (sourceCategory && sourceCategory !== "allgemein") {
    return sourceCategory;
  }

  const haystack = `${title} ${text}`.toLowerCase();
  const match = Object.entries(CATEGORY_KEYWORDS).find(([, words]) => words.some((word) => haystack.includes(word)));
  return match ? match[0] : "allgemein";
}

function extractTopics(title) {
  const stopWords = new Set([
    "der",
    "die",
    "das",
    "und",
    "oder",
    "mit",
    "von",
    "fuer",
    "für",
    "auf",
    "aus",
    "bei",
    "nach",
    "vor",
    "eine",
    "einer",
    "einem",
    "neue",
    "neuer",
    "neues",
    "soll",
    "sind",
    "ist"
  ]);

  return stripHtml(title)
    .split(/\W+/)
    .map((word) => word.trim())
    .filter((word) => word.length > 3 && !stopWords.has(word.toLowerCase()))
    .slice(0, 4);
}

function createOriginalSummary(item, source, category) {
  const topics = extractTopics(item.title);
  const topicSentence = topics.length
    ? `Im Mittelpunkt stehen ${topics.join(", ")}.`
    : `Die Meldung ordnet ein aktuelles Thema aus dem Bereich ${category} ein.`;

  return `${topicSentence} PulseNews zeigt bewusst nur eine kurze eigene Einordnung und verweist fuer Details auf den Originalartikel bei ${source.name}.`;
}

function mapFeedItem(item, source) {
  const title = stripHtml(item.title);
  const text = stripHtml(item.contentSnippet || item.content || item.summary || "");
  const category = detectCategory(source.category, title, text);
  const originalUrl = normalizeUrl(item.link || item.guid || "");

  return {
    id: `${source.id}:${originalUrl || title}`.toLowerCase(),
    title,
    source: source.name,
    sourceId: source.id,
    publishedAt: item.isoDate || item.pubDate || new Date().toISOString(),
    category,
    summary: createOriginalSummary({ title, text }, source, category),
    originalUrl
  };
}

function dedupe(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = item.originalUrl || item.title.toLowerCase();
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

async function fetchSource(source) {
  if (source.type !== "rss") {
    return [];
  }

  const feed = await parser.parseURL(source.url);
  return (feed.items || []).slice(0, 12).map((item) => mapFeedItem(item, source));
}

async function getNews(options = {}) {
  const now = Date.now();
  if (!options.forceRefresh && cache.items.length && now - cache.timestamp < CACHE_TTL_MS) {
    return cache.items;
  }

  const settled = await Promise.allSettled(newsSources.map((source) => fetchSource(source)));
  const items = settled
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value)
    .filter((item) => item.title && item.originalUrl)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  cache = {
    timestamp: now,
    items: dedupe(items).slice(0, 80)
  };

  return cache.items;
}

function filterNews(items, category) {
  if (!category || category === "all") {
    return items;
  }

  return items.filter((item) => item.category === category);
}

module.exports = {
  getNews,
  filterNews,
  newsSources
};
