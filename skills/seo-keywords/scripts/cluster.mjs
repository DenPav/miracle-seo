#!/usr/bin/env node
// Groups keywords into clusters by SERP overlap and builds the keyword-to-page map.
// Zero dependencies. No API calls. No credentials.
//
// Usage:
//   node cluster.mjs --dir .marketing/seo --domain example.com [--subdomains docs.example.com,app.example.com]
//                    [--lang-prefixes ru,en] [--brand "acme,acme shoes"] [--threshold 3]
//                    [--rpm 10] [--affiliate-rpm 10] [--max-cpc 2] [--cap 5000] [--ctr 0.1]
//                    [--other-type-domains "homedepot.com,lowes.com" | @file.txt] [--accept-short-serps]
//                    [--site-urls cache/sitemap-urls.txt,cache/crawl-pages.csv]
//                    [--ignore-domains "yelp.com,angi.com" | @file] [--synonyms file.txt] [--towns "denver,aurora"] [--local]
//
// --ignore-domains: directories, review sites, marketplaces and other platforms, separated by commas, or @<file>.
//                  A file is a list (one domain on each line, or separated by commas) or a Markdown file: then the
//                  script takes the quoted domains of its ```json blocks (for example platform-domains.md).
//                  Give more than one source with commas: @a.md,@b.txt,yelp.com. Subdomains count too.
//                  URLs on these domains do not count as shared URLs: a directory page shows for many different
//                  services (Miracle SEO rule, round 10). The own domain is never ignored.
//                  Also without the option, a home page that is in more than 1 of 5 SERPs of the run does not
//                  count as a shared URL (a generic winner, Miracle SEO rule). The rule needs 30 or more SERPs.
//                  The summary lists these URLs in `generic_urls`.
// --local:        the site is a `local` business. The head-term sign is not used: local volumes are small
//                  (the median is often 10), so most service keywords would be head terms (methods.md).
// --towns:        town names of the service area, separated by commas. In the Google Ads group check (below),
//                  these words do not count, as "near me" does not count.
// --synonyms:     a file with one group of equal words on each line, separated by commas, for example
//                  "gift, present, hamper" or "baby, new parent". Write the words in the site's language.
//                  The page check (--site-urls) treats the words of a group as one word.
//
// --subdomains:    the subdomains that belong to the site (`subdomains` in business.md).
//                  Other subdomains are not own pages. Use --subdomains all to count all of them.
// --lang-prefixes: the first folders of the URLs of the other language versions of the site,
//                  for example "ru,en" for /ru/ and /en/. Pages in these folders are hreflang
//                  alternates, not own pages of this market. Give the folders of all markets
//                  except the market of the keywords.
// --brand:        the brand names of the site, separated by commas (`brand` in business.md, with its
//                  other spellings). A brand cluster has a primary keyword that is a brand name, or that
//                  contains a brand name and has the intent `navigational`. Google shows the home page and
//                  other pages of the site (sitelinks) for it. When the home page is the best own page and
//                  ranks 1 to 3, the cluster is not cannibalized: the script writes `exists` and `keep`.
// Three values of a keyword (methods.md, "Estimated search value"), each: search_volume x click rate x value of one visit.
//   current_value: with the click rate of the rank now (0 when the site does not rank in the top 20).
//   est_value:     with the click rate of the target position.
//   added_value:   est_value - current_value. It is what the work can add. The map is sorted by it.
//   Click rates: rank 1: 0.12, rank 2: 0.045, rank 3: 0.035, rank 4 to 10: 0.015, rank 11 to 20: 0.003.
//   Target: rank 1 to 3 keeps its rank (added_value 0). Rank 4 to 10: rank 3. Rank 11 to 20: 4 to 10.
//   A new page with keyword_difficulty 0 to 30: 4 to 10. All others (ranks lower than 20, a page of the cluster
//   exists but does not rank for the keyword, a new page with a higher or empty keyword_difficulty): 11 to 20.
//   The rank is the SERP rank, else the Labs rank 11 or lower.
//   A page that ranks 4 to 20 keeps its group when the SERP is of another page type (--other-type-domains):
//   better text alone does not move the page up for such a keyword.
//   A new page also gets the target 11 to 20 when one of these is true:
//   - head term: the volume is more than 10 times the median volume of the keywords that the site ranks for
//     (SERP rank or Labs rank). The rule needs 5 or more such keywords.
//   - other page type: more than half of the top URLs are on --other-type-domains.
//   AI Overview (serp_features): with `ai_overview` the click rates x 0.8. With `ai_overview_none` x 1.3.
//   All other cases x 1: a list without `ai_overview` is not a proof (methods.md). The factor is the same for the rank now and the target.
//   Value of one visit: cpc; without cpc 0.05 (informational) or 0.5 (other intents).
//   Google Ads group: rows of one cluster with the same search_volume, the same cpc (more than 0) and the same
//   words, when you ignore word order, plural forms, stop words, "near me" and the --towns words. The cluster
//   counts their volume one time, with the highest value of the group. Equal numbers alone are not a group:
//   Labs gives the same numbers to different keywords (methods.md).
// --rpm:          publisher: the page RPM in USD (earnings for 1,000 page views; `rpm` in business.md, or the
//                  default of methods.md). The value of one visit is rpm / 1,000. A publisher never uses CPC.
// --affiliate-rpm: publisher with affiliate links: the affiliate earnings for 1,000 visits in USD (`affiliate_rpm`
//                  in business.md; the default of methods.md is the page RPM). Keywords with the intent commercial
//                  or transactional then use (rpm + affiliate-rpm) / 1,000. Needs --rpm.
// --max-cpc:      the highest CPC, for example 2. Not for a publisher: with --rpm the script ignores it.
// --info-max-cpc: the median cpc of the offer keywords (methods.md, "Value of one visit"). For a keyword with the
//                  intent informational, the value of one visit is the lower of its cpc and this number. Advertisers
//                  can pay for an informational keyword for another meaning. Not for a publisher (--rpm).
// --other-type-domains: domains of a page type that the site does not have (for example shops for a blog,
//                  guides for a shop, directories for a local business), separated by commas, or @<file> with
//                  one domain on each line. Subdomains count too.
// --cap:          the value cap of the site in USD (methods.md, "Value cap"). The script writes the calculated
//                  value, and counts the clusters with an added_value above the cap in the summary.
// --click-rates:  the site's own click rates from Search Console, for example "0.2,0.09,0.06,0.02,0.004": the rates
//                  for rank 1, 2, 3, 4 to 10 and 11 to 20. See "Click rate" in methods.md for the conditions.
// --market:       one market of keywords.csv, as <location_code>:<language_code>, for example 2372:en. The script then
//                  reads and changes only the rows of this market, and keeps the map rows of the other markets.
//                  Use it when keywords.csv has 2 or more markets: --lang-prefixes, --brand, --towns, --cap, --rpm and
//                  the other options are different for each market. Without it, the script still never puts
//                  2 markets in one cluster.
// --ctr:          old option: one click rate for all keywords. It replaces the click rates by position.
//                  Use it only to compare with an earlier run.
// Rows of keywords.csv with status "rejected" are not clustered. They keep their row, without a cluster.
//
// --accept-short-serps: use the SERPs also when more than half of them have fewer than 8 URLs. Without it,
//                  the script stops: it sets these rows of serp-queue.csv to `failed` (they can be
//                  poisoned, see serp.md) and writes no map. Use the option only after a check by hand.
//
// --site-urls:    files with the URLs of the site, separated by commas: the sitemap URLs or the crawl pages.
//                  A file is a list with one URL on each line, or a CSV with a `url` column (also `page_address`
//                  or `loc`) and optional `title` and `h1` columns. For each `missing` cluster, the script looks
//                  for a page whose slug (or title or H1) has all the words of a cluster keyword. It writes the
//                  best page to `probable_url` (Miracle SEO rule). This is a mark for the page check of the agent,
//                  not a decision: the status stays `missing`. A slug with more topic words than the keyword is
//                  a narrower page and is not a match (for example `employee-survey-questions` for
//                  "survey questions"). Rules of the compare (Miracle SEO rules):
//                  - Slug words that are in 20% or more of the site's slugs (town names, brand words) do not
//                    count as extra words. The rule needs 10 or more pages.
//                  - Common verbs and "best" ("add", "get", "make", "use") do not count, in the languages of
//                    the keywords (en, de, fr, es, pt, it, nl, pl, ru, uk). For other languages, the verbs count as
//                    topic words: check these marks by hand.
//                  - A file whose name has "sitemap" is the sitemap. A page in the sitemap wins over a page
//                    that is only in the crawl. A first folder with no sitemap page and 10 or more crawl pages
//                    (user pages such as /p/) gives no match.
//                  - An informational keyword with only one topic word gives no match ("what is a hamper").
//                  - A title match needs one keyword word in the URL path, when the path has words in the
//                    same script (Latin or other) as the keyword.
//                  The agent still checks each page.
//
// Decisions of an earlier run (keyword-map.csv). The script keeps a decision of the agent or the user while the
// own pages of the cluster stay the same, for all statuses:
//   - wrong_intent;
//   - exists with a target_url from the page check, when no own page ranks in the top 20;
//   - cannibalized from the page check (2 or more own pages that do not rank in the top 20);
//   - each other action that the script does not write itself for these pages: cannibalized with an action
//     other than review; exists with competing_urls (for example sitelinks of a brand and topic search);
//     exists + keep at rank 4 or lower, exists + optimize at rank 1 to 3, or exists with another action;
//     missing with an action other than create. A cannibalized target_url that does not rank (from the page
//     check) does not change "the same pages".
//   When the own pages changed, the script writes the new status and lists the cluster in
//   `decisions_to_check` of the summary. It also lists a kept decision there when the rank of the cluster
//   changed, and a kept `keep` whose primary keyword ranks 4 or lower.
//
// Reads:  <dir>/keywords.csv, <dir>/serp-queue.csv, <dir>/keyword-map.csv (earlier run, optional)
// Writes: <dir>/keywords.csv (cluster_id, cluster_name), <dir>/keyword-map.csv
// Prints: a short JSON summary. Warnings go to stderr.
//
// The input files can have a byte order mark, CRLF line ends, and ";" or tab as separator
// (Excel). The script writes the files back with "," as separator, as the workspace contract says.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

function fail(msg) { console.error(`Error: ${msg}`); process.exit(1); }
const warn = (msg) => console.error(`Warning: ${msg}`);

// ---------- Arguments ----------
const known = new Set(["dir", "domain", "subdomains", "lang-prefixes", "brand", "threshold", "ctr", "max-cpc", "rpm", "affiliate-rpm", "cap", "other-type-domains", "site-urls", "ignore-domains", "synonyms", "towns", "info-max-cpc", "click-rates", "market"]);
const flags = new Set(["accept-short-serps", "local"]);
const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (!a.startsWith("--")) fail(`Unexpected argument "${a}". Use the form --name value.`);
  const name = a.slice(2);
  if (name.includes("=")) fail(`Use "--${name.split("=")[0]} value", not "${a}".`);
  if (flags.has(name)) { args[name] = true; continue; }
  if (!known.has(name)) fail(`Unknown option --${name}. Options: ${[...known, ...flags].map((k) => "--" + k).join(", ")}.`);
  const v = argv[i + 1];
  if (v === undefined || v.startsWith("--")) fail(`Give a value for --${name}.`);
  args[name] = v; i++;
}
const dir = args.dir || ".marketing/seo";
const domain = normHost(args.domain || "");
if (!domain || !domain.includes(".")) fail("Give --domain <domain>, for example --domain example.com.");
const threshold = args.threshold === undefined ? 3 : Number(args.threshold);
if (!Number.isInteger(threshold) || threshold < 1) fail("--threshold must be a whole number of 1 or more.");
const ctr = args.ctr === undefined ? null : Number(args.ctr);
if (ctr !== null && !(ctr > 0 && ctr <= 1)) fail("--ctr must be a number more than 0 and not more than 1.");
if (ctr !== null) warn(`--ctr ${ctr} replaces the click rates by position of methods.md. Use it only to compare with an earlier run.`);
let rates = [0.12, 0.045, 0.035, 0.015, 0.003]; // rank 1, 2, 3, 4 to 10, 11 to 20 (methods.md, "Click rate")
if (args["click-rates"] !== undefined) {
  rates = args["click-rates"].split(",").map((x) => (x.trim() === "" ? NaN : Number(x)));
  if (rates.length !== 5 || rates.some((x) => !(x > 0 && x <= 1))) fail('--click-rates needs 5 numbers between 0 and 1, for rank 1, 2, 3, 4 to 10 and 11 to 20. Example: "0.2,0.09,0.06,0.02,0.004".');
  if (rates.some((x, i) => i && x > rates[i - 1])) fail("--click-rates: a lower position has a higher rate than a better position. The data is too small. Do not give the option.");
}
const marketKey = (l, g) => `${String(l ?? "").trim()}:${String(g ?? "").trim().toLowerCase()}`;
const onlyMarket = args.market === undefined ? null : args.market.trim().toLowerCase();
if (onlyMarket !== null && !/^\d+:[a-z]{2,3}([-_][a-z]+)*$/.test(onlyMarket)) fail("--market must be <location_code>:<language_code>, for example 2372:en.");
const inMarket = (r) => onlyMarket === null || marketKey(r.location_code, r.language_code) === onlyMarket;
const rpm = args.rpm === undefined ? null : Number(args.rpm);
if (rpm !== null && !(rpm > 0)) fail("--rpm must be a number more than 0 (USD for 1,000 page views).");
const cap = args.cap === undefined ? null : Number(args.cap);
if (cap !== null && !(cap > 0)) fail("--cap must be a number more than 0 (USD).");
const affRpm = args["affiliate-rpm"] === undefined ? null : Number(args["affiliate-rpm"]);
if (affRpm !== null && !(affRpm >= 0)) fail("--affiliate-rpm must be a number of 0 or more (USD for 1,000 visits).");
if (affRpm !== null && rpm === null) fail("--affiliate-rpm needs --rpm. Give the page RPM too.");
if (rpm !== null && affRpm === null) warn("--rpm without --affiliate-rpm: commercial and transactional keywords use only the page RPM. " +
  "If the site has affiliate links, give --affiliate-rpm (the default of methods.md is the page RPM).");
let maxCpc = args["max-cpc"] === undefined ? Infinity : Number(args["max-cpc"]);
if (!(maxCpc > 0)) fail("--max-cpc must be a number more than 0.");
if (rpm !== null && Number.isFinite(maxCpc)) {
  warn("--max-cpc is ignored with --rpm: a publisher never uses CPC (methods.md). Use --affiliate-rpm for affiliate links.");
  maxCpc = Infinity;
}
let otherArg = (args["other-type-domains"] || "").trim();
if (otherArg.startsWith("@")) {
  const f = otherArg.slice(1);
  if (!existsSync(f)) fail(`File not found for --other-type-domains: ${f}`);
  otherArg = readFileSync(f, "utf8");
}
const otherTypes = [...new Set(otherArg.split(/[\s,]+/).map((s) => normHost(s)).filter((s) => s.includes(".")))];
// --ignore-domains: lists, @files and Markdown files (quoted domains in ```json blocks).
const ignoreDomains = new Set();
for (const part of String(args["ignore-domains"] || "").split(",").map((s) => s.trim()).filter(Boolean)) {
  let text = part;
  if (part.startsWith("@")) {
    const f = part.slice(1);
    if (!existsSync(f)) fail(`File not found for --ignore-domains: ${f}`);
    text = readFileSync(f, "utf8");
    if (/\.md$/i.test(f)) {
      const blocks = [...text.matchAll(/```json\s*([\s\S]*?)```/g)].map((m) => m[1]).join("\n");
      text = [...blocks.matchAll(/"([^"\s]+\.[^"\s]+)"/g)].map((m) => m[1]).join("\n");
    } else text = text.split(/\r?\n/).map((l) => l.replace(/#.*$/, "")).join("\n");
  }
  for (const s of text.split(/[\s,]+/)) { const h = normHost(s); if (h.includes(".")) ignoreDomains.add(h); }
}
const townWords = new Set(String(args.towns || "").split(",").flatMap((t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().split(/[^\p{L}\p{N}]+/u)).filter((w) => w.length >= 2));
const isLocal = !!args.local;
const infoMax = args["info-max-cpc"] === undefined ? null : Number(args["info-max-cpc"]);
if (infoMax !== null && !(infoMax > 0)) fail("--info-max-cpc must be a number more than 0 (USD): the median cpc of the offer keywords.");
if (rpm !== null && infoMax !== null) warn("--info-max-cpc is ignored with --rpm: a publisher never uses CPC (methods.md).");
const subArg = (args.subdomains || "").trim().toLowerCase();
const allSubs = subArg === "all";
const subs = new Set(allSubs ? [] : subArg.split(",").map((s) => normHost(s)).filter(Boolean));
const langPrefixes = new Set((args["lang-prefixes"] || "").split(",")
  .map((s) => s.trim().toLowerCase().replace(/^\/+|\/+$/g, "")).filter(Boolean));
// Brand names: lower case, NFC, without accents and spaces, so that "Great Jones" matches "greatjones".
const fold = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").toLowerCase().replace(/[\s\-_.'’]+/g, "");
const brands = [...new Set((args.brand || "").split(",").map(fold).filter((b) => b.length >= 2))];
if (!existsSync(dir)) fail(`Folder not found: ${dir}`);

// ---------- CSV ----------
function detectSep(text) {
  const first = text.slice(0, text.search(/\r?\n|$/));
  const count = (c) => first.split(c).length - 1;
  if (count(",") > 0) return ",";
  if (count(";") > 0) return ";";
  if (count("\t") > 0) return "\t";
  return ",";
}
function parseCsv(text, sep) {
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
    } else if (c === '"') q = true;
    else if (c === sep) { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const [head = [], ...body] = rows;
  const h = head.map((x) => x.trim());
  return { head: h, rows: body.map((r) => Object.fromEntries(h.map((k, i) => [k, r[i] ?? ""]))) };
}
function toCsv(head, rows) {
  const esc = (v) => {
    const s = v === undefined || v === null ? "" : String(v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [head.join(","), ...rows.map((r) => head.map((h) => esc(r[h])).join(","))].join("\n") + "\n";
}
function read(name, required, optional = false) {
  const p = join(dir, name);
  if (!existsSync(p)) { if (optional) return null; fail(`Missing file: ${p}`); }
  const text = readFileSync(p, "utf8").replace(/^﻿/, "");
  if (!text.trim()) { if (optional) return null; fail(`Empty file: ${p}. It must have the header row of the workspace contract.`); }
  const sep = detectSep(text);
  if (sep !== ",") warn(`${name} uses "${sep === "\t" ? "tab" : sep}" as separator. The script writes "," (workspace contract, rule 6).`);
  const csv = parseCsv(text, sep);
  const missing = required.filter((c) => !csv.head.includes(c));
  if (missing.length) fail(`${p}: missing column(s): ${missing.join(", ")}. Check the header row and the separator.`);
  return csv;
}
// Numbers from Excel can have a decimal comma ("2,5") or spaces ("1 000").
function num(v) {
  let s = String(v ?? "").trim().replace(/[\s ]/g, "");
  if (!s) return NaN;
  if (/^-?\d+,\d+$/.test(s)) s = s.replace(",", ".");
  else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  return Number(s);
}
const numOr0 = (v) => { const n = num(v); return Number.isFinite(n) && n > 0 ? n : 0; };

// ---------- URL ----------
// The steps are the same as "Normalize a URL" in serp.md.
function normHost(h) { return String(h).trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/[/?#].*$/, ""); }
const tracking = /^(utm_[a-z_]*|gclid|gbraid|wbraid|fbclid|msclkid|srsltid|yclid|mc_cid|mc_eid|_ga|ref)$/i;
function decode(s) {
  try { s = decodeURI(s); } catch { /* keep the raw form */ }
  return s.normalize("NFC");
}
// Splits a URL without the scheme into host, path and the query parameters to keep.
function parts(u) {
  let s = decode(String(u).trim()).replace(/^https?:\/\//i, "").replace(/#.*$/, "");
  const yb = s.match(/^(?:www\.)?youtu\.be\/([^?#/]+)/i);
  if (yb) s = `youtube.com/watch?v=${yb[1]}`;
  const qi = s.indexOf("?");
  const base = qi === -1 ? s : s.slice(0, qi);
  const query = qi === -1 ? "" : s.slice(qi + 1);
  const slash = base.indexOf("/");
  const host = (slash === -1 ? base : base.slice(0, slash)).toLowerCase();
  const path = slash === -1 ? "" : base.slice(slash);
  const params = query.split("&").filter(Boolean).map((p) => { const i = p.indexOf("="); return i === -1 ? [p, ""] : [p.slice(0, i), p.slice(i + 1)]; });
  // "m." is a mobile host only when a domain with a dot follows (m.example.com), not in "m.de".
  const bare = host.replace(/^www\./, "").replace(/^m\.(?=[^.]+\.[^.])/, "");
  const only = (name) => params.filter(([k]) => k.toLowerCase() === name);
  let keep = [];
  if (bare === "youtube.com" && /^\/watch\/?$/i.test(path)) keep = only("v");
  else if (bare === "play.google.com" && /^\/store\/apps\/details\/?$/i.test(path)) keep = only("id");
  else if (/^google\.[a-z.]+$/.test(bare) && /^\/maps/i.test(path)) keep = only("cid");
  // Shopify brand and type pages exist only with `q` (/collections/vendors?q=<brand>).
  else if (/\/collections\/(vendors|types)\/?$/i.test(path)) keep = only("q");
  else if (/\/search\/?$/i.test(path) || /\.(php|aspx?|jsp|cfm)$/i.test(path)) {
    keep = params.filter(([k]) => !tracking.test(k)).sort((a, b) => a[0].localeCompare(b[0]));
  }
  return { host, path, keep, bare };
}
function normUrl(u) {
  if (!u) return "";
  const { path, keep, bare } = parts(u);
  const q = keep.map(([k, v]) => (k.toLowerCase() === "v" && bare === "youtube.com" ? `v=${v}` : `${k}=${v}`.toLowerCase())).join("&");
  const p = path.toLowerCase().replace(/\/+$/, "");
  return bare + p + (q ? "?" + q : "");
}
// The URL for the CSV: the form of the source (case, www), without tracking parameters and the fragment.
function cleanUrl(u) {
  const { host, path, keep } = parts(u);
  const q = keep.map(([k, v]) => `${k}=${v}`).join("&");
  return host + path + (q ? "?" + q : "");
}
const pathOf = (nu) => nu.slice(nu.indexOf("/") === -1 ? nu.length : nu.indexOf("/"));
const isOwn = (u) => {
  const nu = normUrl(u);
  const h = nu.split(/[/?]/)[0];
  if (!(h === domain || (h.endsWith("." + domain) && (allSubs || subs.has(h))))) return false;
  const path = pathOf(nu);
  const first = path.split("/")[1] || "";
  if (langPrefixes.has(first)) return false;   // a page of another language version
  if (/\/(feed|comments\/feed)$/.test(path)) return false; // a feed, not a page
  return true;
};
// Value of one keyword (methods.md, "Estimated search value"). hasPage: the cluster has an own page.
function visitValue(m) {
  const intent = (m.r.intent || "").trim().toLowerCase();
  const fallback = intent === "informational" ? 0.05 : 0.5;
  if (rpm !== null) {
    // A publisher: one scale for all keywords (methods.md, "Value of one visit").
    if (affRpm !== null && (intent === "commercial" || intent === "transactional")) return (rpm + affRpm) / 1000;
    return rpm / 1000;
  }
  // Informational keyword: the lower of its cpc and the median cpc of the offer keywords (--info-max-cpc, methods.md).
  const cpc = intent === "informational" && infoMax !== null && m.cpc ? Math.min(m.cpc, infoMax) : m.cpc;
  return Math.min(maxCpc, cpc || fallback);
}
// The click rate of a rank now. 0 when the site does not rank in the top 20.
function currentRate(m) {
  const r = m.rank;
  if (!(r >= 1 && r <= 20)) return 0;
  if (ctr !== null) return ctr;
  return r <= 3 ? rates[Math.round(r) - 1] : r <= 10 ? rates[3] : rates[4];
}
// The click rate of the target position (methods.md, "Click rate").
function targetRate(m, hasPage) {
  if (ctr !== null) return ctr;
  const r = m.rank;
  if (r >= 1 && r <= 3) return currentRate(m);
  // Better text alone does not move a page up in a SERP of another page type.
  if (r >= 4 && r <= 10) return m.otherType ? rates[3] : rates[2];
  if (r >= 11 && r <= 20) return m.otherType ? rates[4] : rates[3];
  if (r > 20 || hasPage) return rates[4];
  // A new page: a head term or a SERP of another page type gets position 11 to 20.
  if (m.headTerm || m.otherType) return rates[4];
  const kd = num(m.r.keyword_difficulty);
  return Number.isFinite(kd) && kd <= 30 ? rates[3] : rates[4];
}
// AI Overview factor (methods.md, "Click rate"). Miracle SEO rule. "unknown": a list of features, but no proof.
const AIO_FACTOR = { with: 0.8, none: 1.3, unknown: 1, no_data: 1 };
function aioState(m) {
  const f = String(m.r.serp_features || "").toLowerCase().split("|").map((x) => x.trim()).filter(Boolean);
  if (f.includes("ai_overview")) return "with";
  return f.includes("ai_overview_none") ? "none" : f.length ? "unknown" : "no_data";
}
const aioFactor = (m) => (ctr !== null ? 1 : AIO_FACTOR[aioState(m)]);
const kwValue = (m, hasPage = false) => m.vol * targetRate(m, hasPage) * aioFactor(m) * visitValue(m);
const kwCurrent = (m) => m.vol * currentRate(m) * aioFactor(m) * visitValue(m);
const byValue = (a, b) => ["added_value", "est_value", "total_volume"].reduce((d, c) => d || (Number(b[c]) || 0) - (Number(a[c]) || 0), 0);
const round2 = (x) => Math.round(x * 100) / 100;
// The values of a cluster: the sum of its keywords. A Google Ads group counts one time, with its best values.
function clusterValues(groups, hasPage) {
  let est = 0, current = 0;
  for (const g of groups.values()) {
    est += Math.max(...g.map((m) => kwValue(m, hasPage)));
    current += Math.max(...g.map(kwCurrent));
  }
  return { est_value: round2(est), current_value: round2(current), added_value: round2(Math.max(0, est - current)) };
}

// ---------- Words ----------
// Words: lower case, without accents, split on all characters that are not letters or digits.
// Words of 1 character and a short list of function words do not count.
const STOP = new Set(("a an and are as at be by for from how in is it me my near of on or the to what when where which who why with your you " +
  "au aux avec ce ces dans de des du en et la le les leur ou par pour sans se sur un une " +
  "am auf aus bei das dem den der des die ein eine einen fur im in ist mit oder und von vom zu zum zur " +
  "al como con del el en las los para por que sin su una uno y " +
  "da de do dos das em na no nos o os para por um uma e " +
  "di il la le lo per tra un una gli " +
  "de het een en van voor met op in " +
  "i na w z do od dla po " +
  "в во на с со и из для по к у о от до как что это или").split(/\s+/));
const tokens = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC").toLowerCase()
  .split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const words = (s) => tokens(s).filter((t) => t.length >= 2 && !STOP.has(t));
// Two words match when they are equal, or when one is the other with an ending of 1 to 3 characters
// (form, forms; savon, savons; builder, builders). The shorter word must have 4 or more characters.
const sameWord = (a, b) => {
  if (a === b) return true;
  const [s, l] = a.length <= b.length ? [a, b] : [b, a];
  return s.length >= 4 && l.length - s.length <= 3 && l.startsWith(s);
};
const hasWord = (list, w) => list.some((x) => sameWord(x, w));
// Common verbs and "best" of each language (without accents). They do not name a topic, so the page check
// does not count them ("add testimonials to squarespace" = /squarespace-testimonials). Miracle SEO rule.
const VERBS = {
  en: "add adding get getting make making use using create creating find buy best top",
  de: "hinzufugen bekommen erhalten machen erstellen nutzen verwenden finden kaufen beste bester besten",
  fr: "ajouter obtenir faire creer utiliser trouver acheter meilleur meilleure meilleurs meilleures",
  es: "anadir agregar obtener conseguir hacer crear usar utilizar encontrar comprar mejor mejores",
  pt: "adicionar obter conseguir fazer criar usar encontrar comprar melhor melhores",
  it: "aggiungere ottenere fare creare usare utilizzare trovare comprare migliore migliori",
  nl: "toevoegen krijgen maken gebruiken vinden kopen beste",
  pl: "dodaj dodac zrob zrobic uzyj uzywac stworz kup kupic najlepszy najlepsze najlepsza",
  ru: "добавить получить сделать создать использовать найти купить лучший лучшие лучшая",
  uk: "додати отримати зробити створити використати знайти купити найкращий найкращі найкраща",
};
let verbSet = new Set();
// Synonym groups (--synonyms): each group becomes one token "syn<n>". A member can have more than one word.
const synGroups = [];
if (args.synonyms) {
  if (!existsSync(args.synonyms)) fail(`File not found for --synonyms: ${args.synonyms}`);
  readFileSync(args.synonyms, "utf8").replace(/^﻿/, "").split(/\r?\n/).forEach((line) => {
    const members = line.replace(/#.*$/, "").split(/[,;=|]/).map((m) => tokens(m)).filter((t) => t.length);
    if (members.length >= 2) synGroups.push(members);
  });
  if (!synGroups.length) warn("--synonyms gave no group. Write one group on each line, with the words separated by commas.");
}
function applySyn(list) {
  if (!synGroups.length) return list;
  const out = [];
  for (let i = 0; i < list.length;) {
    let hit = null;
    for (let g = 0; g < synGroups.length && !hit; g++) {
      for (const m of synGroups[g]) {
        if (m.length && i + m.length <= list.length && m.every((w, j) => sameWord(w, list[i + j]))) {
          if (!hit || m.length > hit.len) hit = { g, len: m.length };
        }
      }
    }
    if (hit) { out.push(`syn${hit.g}q`); i += hit.len; } else { out.push(list[i]); i++; }
  }
  return out;
}
// Words for the page check: synonyms joined, then stop words and verbs removed.
const pageWords = (s) => applySyn(tokens(s)).filter((t) => t.length >= 2 && !STOP.has(t) && !verbSet.has(t));

// ---------- Load ----------
const kw = read("keywords.csv", ["keyword", "location_code", "language_code", "search_volume"]);
// Write numbers in one form ("0,2" from Excel becomes "0.2"), so that the CSV has no quoted numbers.
for (const r of kw.rows) {
  for (const c of ["search_volume", "cpc", "competition", "keyword_difficulty", "current_rank"]) {
    if (!(c in r) || String(r[c]).trim() === "") continue;
    const v = num(r[c]);
    if (Number.isFinite(v)) r[c] = String(v);
  }
}
const queue = read("serp-queue.csv", ["keyword", "location_code", "language_code", "status", "top_urls"]);
const key = (k, l, g) => `${String(k).trim().normalize("NFC").toLowerCase()}|${String(l).trim()}|${String(g).trim().toLowerCase()}`;
const serp = new Map();
let urlCounts = [];
for (const q of queue.rows) {
  if (!inMarket(q) || q.status !== "done" || !q.top_urls) continue;
  const urls = q.top_urls.split("|").map((u) => u.trim()).filter(Boolean);
  urlCounts.push(urls.length);
  serp.set(key(q.keyword, q.location_code, q.language_code), {
    raw: urls,
    urls: new Set(urls.map(normUrl).filter(Boolean)),
    siteUrl: (q.site_url || "").trim(), siteRank: num(q.site_rank) || null,
  });
}
const notDone = queue.rows.filter((q) => inMarket(q) && (q.status === "queued" || q.status === "posted")).length;
if (notDone) warn(`${notDone} rows in serp-queue.csv are not done. Finish the SERP batches first.`);

// Guard against poisoned SERPs. It uses only signals of each row: normal results have 9 or 10 URLs.
// The number of clusters with one keyword is not a signal: catalogues and place names give many of them.
const shortRows = urlCounts.filter((c) => c < 8).length;
{
  const sorted = [...urlCounts].sort((a, b) => a - b);
  const median = sorted.length ? sorted[Math.floor((sorted.length - 1) / 2)] : 0;
  if (sorted.length >= 10 && shortRows * 2 > sorted.length && !args["accept-short-serps"]) {
    let failed = 0;
    for (const q of queue.rows) {
      if (!inMarket(q) || q.status !== "done" || !q.top_urls) continue;
      if (q.top_urls.split("|").filter((u) => u.trim()).length < 8) { q.status = "failed"; failed++; }
    }
    writeFileSync(join(dir, "serp-queue.csv"), toCsv(queue.head, queue.rows));
    fail(`${shortRows} of ${sorted.length} keywords have fewer than 8 URLs (median ${median}). Normal SERPs have 9 or 10. The results can be poisoned. ` +
      `${failed} rows in serp-queue.csv now have status "failed". No map was written. Do the check "Check a batch for poisoned results" in serp.md ` +
      `and post these keywords again. If the check by hand shows normal results, run again with --accept-short-serps.`);
  }
}

// The markets of each cluster ID of the earlier run. Read them before the script clears the IDs.
const idMarkets = new Map();
for (const r of kw.rows) {
  const id = String(r.cluster_id ?? "").trim();
  if (!id || !String(r.keyword || "").trim()) continue;
  if (!idMarkets.has(id)) idMarkets.set(id, new Set());
  idMarkets.get(id).add(marketKey(r.location_code, r.language_code));
}
// Duplicate keywords stay in keywords.csv, but count only one time.
const seen = new Set();
const items = [];
let rejected = 0;
for (const r of kw.rows) {
  if (!String(r.keyword || "").trim() || !inMarket(r)) continue;
  if (String(r.status || "").trim().toLowerCase() === "rejected") {
    rejected++;
    if ("cluster_id" in r) r.cluster_id = "";
    if ("cluster_name" in r) r.cluster_name = "";
    continue;
  }
  const k = key(r.keyword, r.location_code, r.language_code);
  const it = { r, k, mk: marketKey(r.location_code, r.language_code), dup: seen.has(k), vol: numOr0(r.search_volume), cpc: numOr0(r.cpc) };
  if (it.dup) warn(`Duplicate keyword counted one time: "${r.keyword}"`);
  seen.add(k);
  items.push(it);
}
const uniq = items.filter((it) => !it.dup);
if (onlyMarket !== null && !items.length) fail(`keywords.csv has no active row for --market ${onlyMarket}. Check location_code and language_code.`);
const markets = [...new Set(uniq.map((it) => it.mk))];
if (markets.length > 1) warn(`keywords.csv has ${markets.length} markets (${markets.join(", ")}). The script makes separate clusters for each market. ` +
  "But the other options apply to all of them. Run the script one time for each market with --market.");
// Verbs of the languages of the keywords (language_code, for example "en" or "pt-BR").
const langs = [...new Set(uniq.map((it) => String(it.r.language_code || "").trim().toLowerCase().split(/[-_]/)[0]).filter(Boolean))];
verbSet = new Set(langs.flatMap((l) => (VERBS[l] || "").split(/\s+/).filter(Boolean)));
const langsWithoutVerbs = langs.filter((l) => !VERBS[l]);
uniq.forEach((it) => { it.s = serp.get(it.k); });
// The newest rank of the site for each keyword: the SERP (site_url or an own URL in top_urls), else a Labs rank
// lower than 10 (a Labs rank 1 to 10 that the SERP does not show is old).
for (const it of uniq) {
  it.rank = null;
  const labs = num(it.r.current_rank);
  if (it.s) {
    if (it.s.siteUrl && isOwn(it.s.siteUrl) && it.s.siteRank) it.rank = it.s.siteRank;
    else {
      const i = it.s.raw.findIndex((u) => isOwn(u));
      if (i !== -1) it.rank = i + 1;
      else if (Number.isFinite(labs) && labs > 10) it.rank = labs;
    }
  } else if (Number.isFinite(labs) && labs > 0) it.rank = labs;
}

// New-page rules of methods.md: head terms and SERPs of another page type.
// Not for a local business (--local): its K1 volumes are small, so most service keywords would be head terms.
const medianRankedVol = new Map(markets.map((mk) => {
  const vols = uniq.filter((it) => it.mk === mk && it.rank && it.rank <= 100 && it.vol > 0).map((it) => it.vol).sort((a, b) => a - b);
  return [mk, !isLocal && vols.length >= 5 ? vols[Math.floor((vols.length - 1) / 2)] : null];
}));
const isOtherType = (u) => { const h = normUrl(u).split(/[/?]/)[0]; return otherTypes.some((d) => h === d || h.endsWith("." + d)); };
for (const it of uniq) {
  it.headTerm = medianRankedVol.get(it.mk) !== null && it.vol > 10 * medianRankedVol.get(it.mk);
  it.otherType = !!(otherTypes.length && it.s && it.s.raw.length && it.s.raw.filter(isOtherType).length * 2 > it.s.raw.length);
}

// The host form of the site (with or without www.), from the full URLs of the sources.
const hostVotes = new Map();
for (const u of [...kw.rows.map((r) => r.current_url), ...queue.rows.map((q) => q.site_url)]) {
  if (!u || !/^https?:\/\//i.test(u.trim()) || !isOwn(u)) continue;
  const h = parts(u).host;
  hostVotes.set(h, (hostVotes.get(h) || 0) + 1);
}
const mainHost = [...hostVotes.entries()].filter(([h]) => h.replace(/^www\./, "") === domain).sort((a, b) => b[1] - a[1])[0]?.[0] || domain;
const fullUrl = (u) => {
  let c = cleanUrl(u);
  if (c.split("/")[0].replace(/^www\./, "") === domain) c = mainHost + c.slice(c.split("/")[0].length);
  return "https://" + c;
};

// ---------- Cluster: hub method ----------
// The keyword with the highest volume that has no cluster becomes a hub.
// Each other free keyword that shares `threshold` or more URLs with the hub joins it.
// SERP overlap clustering is common practice. The default threshold of 3 is a Miracle SEO rule.
const withSerp = uniq.filter((it) => it.s).sort((a, b) => b.vol - a.vol || kwValue(b) - kwValue(a) || a.r.keyword.length - b.r.keyword.length);
const noSerp = uniq.filter((it) => !it.s);
if (!withSerp.length) warn("No keyword has SERP data with status done. The map is empty.");

// URLs that count as shared URLs (Miracle SEO rules, round 10). Not counted:
// - URLs on --ignore-domains (directories, review sites, marketplaces): one directory page shows for many services;
// - generic winners: a home page that is in more than 1 of 5 SERPs of the run (30 or more SERPs). Round 10: the
//   home pages of 2 strong local competitors were in 25% and 21% of 150 Denver SERPs, with all services.
const hostOfNu = (nu) => nu.split(/[/?]/)[0];
const isIgnored = (nu) => {
  const h = hostOfNu(nu);
  if (h === domain || h.endsWith("." + domain)) return false; // the own domain is never ignored
  for (const d of ignoreDomains) if (h === d || h.endsWith("." + d)) return true;
  return false;
};
const genericUrls = new Map(); // "<market> <url>" -> number of SERPs
for (const mk of markets) {
  const list = withSerp.filter((it) => it.mk === mk);
  if (list.length < 30) continue;
  const urlFreq = new Map();
  for (const it of list) for (const u of it.s.urls) urlFreq.set(u, (urlFreq.get(u) || 0) + 1);
  for (const [u, f] of urlFreq) {
    if (isIgnored(u)) continue;
    const home = /^(\/index\.(html?|php))?$/i.test(u.slice(hostOfNu(u).length).replace(/\?.*$/, ""));
    if (home && f * 5 > list.length) genericUrls.set(`${mk} ${u}`, f);
  }
}
let ignoredUrlCount = 0;
for (const it of withSerp) {
  it.ov = new Set([...it.s.urls].filter((u) => !isIgnored(u) && !genericUrls.has(`${it.mk} ${u}`)));
  ignoredUrlCount += it.s.urls.size - it.ov.size;
}

// IDs and decisions of an earlier run: a cluster keeps its ID when its primary keyword had an ID.
const old = read("keyword-map.csv", ["cluster_id", "primary_keyword"], true);
const oldRows = old ? old.rows : [];
const kwText = (k) => String(k).trim().normalize("NFC").toLowerCase();
// The market of an old map row. Maps before contract 1.20.0 have no market columns. Then use, in this sequence:
// the market of the keywords with this cluster ID, the market of the primary keyword, and the first market of the
// primary keyword in keywords.csv. The result does not depend on --market, so no run takes a row or an ID of another market.
const kwMarkets = new Map();
for (const r of kw.rows) {
  const k = kwText(r.keyword);
  if (!k) continue;
  if (!kwMarkets.has(k)) kwMarkets.set(k, new Set());
  kwMarkets.get(k).add(marketKey(r.location_code, r.language_code));
}
const firstMarket = kw.rows.filter((r) => String(r.keyword || "").trim()).map((r) => marketKey(r.location_code, r.language_code))[0];
const guessedMarket = [];
function oldMarket(r) {
  if (String(r.location_code ?? "").trim()) return marketKey(r.location_code, r.language_code);
  const byId = idMarkets.get(String(r.cluster_id ?? "").trim());
  if (byId && byId.size === 1) return [...byId][0];
  const byKw = kwMarkets.get(kwText(r.primary_keyword));
  if (byKw && byKw.size === 1) return [...byKw][0];
  if (new Set([...kwMarkets.values()].flatMap((s) => [...s])).size > 1) guessedMarket.push(r.cluster_id);
  return byKw ? [...byKw][0] : firstMarket;
}
const oldByKw = new Map(); // "<market> <keyword>"
const otherMarketRows = [];
for (const r of oldRows) {
  const mk = oldMarket(r);
  if (onlyMarket !== null && mk !== onlyMarket) {
    const [loc, lang] = mk.split(":");
    otherMarketRows.push({ ...r, location_code: r.location_code || loc, language_code: r.language_code || lang });
  } else oldByKw.set(`${mk} ${kwText(r.primary_keyword)}`, r);
}
if (guessedMarket.length) warn(`${guessedMarket.length} old map row(s) have no market, and their keyword is in 2 or more markets: ${guessedMarket.join(", ")}. ` +
  "The script gives them to the first market of the keyword in keywords.csv. Check these rows.");
const oldFor = (m) => oldByKw.get(`${m.mk} ${kwText(m.r.keyword)}`);
let n = Math.max(0, ...oldRows.map((r) => Number(String(r.cluster_id).replace(/^c/, "")) || 0));
const used = new Set(otherMarketRows.map((r) => r.cluster_id));
const clusters = [];
for (const hub of withSerp) {
  if (hub.cid) continue;
  const c = { hub, members: [hub] };
  hub.cid = c;
  for (const other of withSerp) {
    if (other.cid || other.mk !== hub.mk) continue; // never 2 markets in one cluster
    let shared = 0;
    for (const u of other.ov) if (hub.ov.has(u)) shared++;
    if (shared >= threshold) { other.cid = c; c.members.push(other); }
  }
  clusters.push(c);
}
// Give IDs: first the old ID of the hub, then the old ID of another member, else a new ID.
for (const c of clusters) {
  const o = oldFor(c.hub);
  if (o && !used.has(o.cluster_id)) { c.id = o.cluster_id; c.old = o; used.add(o.cluster_id); }
}
for (const c of clusters) {
  if (c.id) continue;
  for (const m of c.members) {
    const o = oldFor(m);
    if (o && !used.has(o.cluster_id)) { c.id = o.cluster_id; c.old = o; used.add(o.cluster_id); break; }
  }
}
for (const c of clusters) if (!c.id) c.id = `c${String(++n).padStart(4, "0")}`;

// ---------- Map clusters to pages ----------
const brandKeptIds = [];
const equalRows = [];
const validActions = new Set(["keep", "optimize", "create", "merge", "redirect", "differentiate", "review"]);
const keptDecisions = [];
const decisionsToCheck = [];
// The keyword is a brand name, or it has a brand name and the intent "navigational".
function isBrandCluster(hub) {
  if (!brands.length) return false;
  const k = fold(hub.r.keyword);
  if (brands.includes(k)) return true;
  return brands.some((b) => k.includes(b)) && (hub.r.intent || "").trim().toLowerCase() === "navigational";
}
// Words of a Google Ads group check: stop words ("near", "me"), other "near me" words and --towns words do not count.
const NEAR = new Set(["nearest", "nearby", "closest"]); // English; other languages: give them with --towns
const adsWords = (s) => words(s).filter((w) => !townWords.has(w) && !NEAR.has(w));
// The same words in any order, with plural forms (sameWord): each word of one list has a partner in the other.
function sameWordSet(a, b) {
  const ua = [...new Set(a)], ub = [...new Set(b)];
  if (!ua.length || !ub.length) return false;
  return ua.every((x) => ub.some((y) => sameWord(x, y))) && ub.every((y) => ua.some((x) => sameWord(x, y)));
}
// The home page: no path, or only an index file.
const isHome = (nu) => /^(\/index\.(html?|php))?$/i.test(pathOf(nu));
const mapRows = clusters.map((c) => {
  // A Google Ads group: the same volume, the same CPC and the same words (forms of one search). Count it one time.
  const groups = new Map();
  for (const m of c.members) {
    let g = `row|${groups.size}|${m.k}`;
    if (m.vol > 0 && m.cpc > 0) {
      const w = adsWords(m.r.keyword);
      for (const [gk, list] of groups) {
        const f = list[0];
        if (f.vol === m.vol && f.cpc === m.cpc && sameWordSet(adsWords(f.r.keyword), w)) { g = gk; break; }
      }
    }
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(m);
  }
  for (const g of groups.values()) if (g.length > 1) equalRows.push(...g.slice(1).map((m) => m.r.keyword));
  const total = [...groups.values()].reduce((s, g) => s + g[0].vol, 0);
  // Own URLs that rank for keywords in this cluster, from the SERP (site_url, top_urls) and Labs (current_url).
  const own = new Map();
  for (const m of c.members) {
    const add = (u, rank) => {
      if (!u || !isOwn(u)) return;
      if (rank > 20) return; // a page lower than position 20 does not compete
      const nu = normUrl(u);
      const e = own.get(nu) || { url: nu, raw: u.trim(), best: 999, vol: 0, hits: 0, hubRank: null };
      e.best = Math.min(e.best, rank || 999);
      if (m === c.hub && rank && (!e.hubRank || rank < e.hubRank)) e.hubRank = rank;
      e.vol += m.vol; e.hits++;
      if (/^https?:\/\//i.test(u.trim()) && !/^https?:\/\//i.test(e.raw)) e.raw = u.trim();
      own.set(nu, e);
    };
    const labsRank = num(m.r.current_rank);
    const site = m.s.siteUrl && isOwn(m.s.siteUrl) ? m.s.siteUrl : "";
    const serpOwn = m.s.raw.map((u, i) => [u, i + 1]).filter(([u]) => isOwn(u));
    if (site) add(site, m.s.siteRank || serpOwn.find(([u]) => normUrl(u) === normUrl(site))?.[1] || null);
    // Every own URL in the top 10 counts, also when site_url has only one of them.
    for (const [u, pos] of serpOwn) if (!site || normUrl(u) !== normUrl(site)) add(u, pos);
    // The SERP covers the top 10 and is newer than Labs. A Labs rank 1 to 10 that the SERP does not show is old.
    // A Labs rank 11 to 20 is outside the SERP, so it is still useful.
    if (!site && !serpOwn.length && Number.isFinite(labsRank) && labsRank > 10) add(m.r.current_url, labsRank);
  }
  const pages = [...own.values()].sort((a, b) => b.vol - a.vol || a.best - b.best);
  const values = clusterValues(groups, pages.length > 0);
  let status = "missing", action = "create";
  // `keep` only when the primary keyword (the hub) ranks 1 to 3 with the page. A smaller keyword of the cluster
  // at rank 1 to 3 does not make `keep` (Miracle SEO rule, round 10: "christmas hampers" at rank 7 had `keep`).
  const hubRank = pages.length ? (pages[0].hubRank || null) : null;
  if (pages.length === 1) { status = "exists"; action = hubRank && hubRank <= 3 ? "keep" : "optimize"; }
  // The agent selects the action with the rules in cannibalization.md.
  if (pages.length > 1) { status = "cannibalized"; action = "review"; }
  // A brand cluster with the home page as the best own page (rank 1 to 3) is not cannibalized:
  // the other own pages are sitelinks.
  let brandKept = false;
  if (status === "cannibalized" && isBrandCluster(c.hub)) {
    const home = pages.find((p) => isHome(p.url));
    if (home && home.best <= 3 && pages.every((p) => p === home || p.best >= home.best)) {
      status = "exists"; action = "keep"; brandKept = true;
      pages.splice(0, pages.length, home);
    }
  }
  const keeper = pages[0];
  const row = {
    cluster_id: c.id,
    cluster_name: c.hub.r.keyword,
    primary_keyword: c.hub.r.keyword,
    location_code: c.hub.r.location_code,
    language_code: c.hub.r.language_code,
    total_volume: total,
    ...values,
    target_url: keeper ? fullUrl(keeper.raw) : "",
    // The rank of the primary keyword when the page ranks for it, else the best rank of a cluster keyword.
    current_rank: keeper ? (keeper.hubRank || (keeper.best < 999 ? keeper.best : "")) : "",
    page_status: status,
    competing_urls: pages.slice(1).map((p) => fullUrl(p.raw)).join("|"),
    action,
    probable_url: "",
  };
  // Keep the decisions of the agent or the user from the earlier run while the own pages stay the same.
  const o = c.old;
  if (o) {
    const oStatus = String(o.page_status || "").trim().toLowerCase();
    const oAction = String(o.action || "").trim().toLowerCase();
    const oTarget = String(o.target_url || "").trim();
    const oCompeting = String(o.competing_urls || "").split("|").map((u) => u.trim()).filter(Boolean);
    const oSet = new Set([oTarget, ...oCompeting].filter(Boolean).map(normUrl));
    const nSet = new Set(pages.map((p) => p.url));
    const oRank = num(o.current_rank);
    // The same own pages. A cannibalized target_url that does not rank (from the page check) does not count.
    const extra = [...oSet].filter((u) => !nSet.has(u));
    const added = [...nSet].filter((u) => !oSet.has(u));
    const samePages = nSet.size === 0
      ? oSet.size === 0
      : !added.length && (!extra.length || (extra.length === 1 && oCompeting.length > 0 && !!oTarget && extra[0] === normUrl(oTarget)));
    // The value of a page that exists (methods.md): recalculate it with the click rate of an own page.
    const ownValue = () => Object.assign(row, clusterValues(groups, true));
    const restore = (st, act) => {
      row.page_status = st; row.action = act;
      if (oTarget) row.target_url = oTarget;
      row.competing_urls = oCompeting.join("|");
      keptDecisions.push({ cluster_id: c.id, page_status: st, action: act, script_action: `${status}/${action}` });
    };
    // A kept decision with new data: list it for a new check.
    const checkData = () => {
      const reasons = [];
      const nRank = num(row.current_rank);
      if (Number.isFinite(oRank) && Number.isFinite(nRank) && oRank !== nRank) reasons.push(`the rank changed from ${oRank} to ${nRank}`);
      if (row.action === "keep" && row.page_status === "exists" && pages.length && !(hubRank && hubRank <= 3)) {
        reasons.push(`the primary keyword ranks ${hubRank || "lower than 20"}: the script writes keep only for rank 1 to 3`);
      }
      if (reasons.length) decisionsToCheck.push({ cluster_id: c.id, old: `${oStatus}/${oAction}`, now: `${row.page_status}/${row.action} (kept)`, reason: reasons.join("; ") });
    };
    // A decision that the script does not write itself for these pages: it is the work of the agent or the user.
    const scriptLike = (oStatus === "exists" && !oCompeting.length &&
        ((oAction === "keep" && oRank >= 1 && oRank <= 3) || (oAction === "optimize" && !(oRank >= 1 && oRank <= 3))))
      || (oStatus === "cannibalized" && oAction === "review") || (oStatus === "missing" && oAction === "create");
    const decided = !!oAction && validActions.has(oAction) && !scriptLike;
    if (oStatus === "wrong_intent") {
      row.page_status = oStatus; row.action = oAction || row.action;
      keptDecisions.push({ cluster_id: c.id, page_status: oStatus, action: row.action, script_action: `${status}/${action}` });
    } else if (status === "missing" && oStatus === "exists" && oTarget) {
      // The agent found the page in the crawl or the sitemap (page check of seo-keywords).
      restore("exists", decided ? oAction : "optimize");
      ownValue();
    } else if (status === "missing" && oStatus === "cannibalized" && oTarget && oCompeting.length) {
      // The page check found 2 or more own pages that do not rank in the top 20.
      restore("cannibalized", decided ? oAction : "review");
      ownValue();
    } else if (decided && ["exists", "cannibalized", "missing"].includes(oStatus)) {
      if (samePages) { restore(oStatus, oAction); checkData(); }
      else if (status === "exists" && oStatus === "cannibalized" && oSet.has(pages[0].url) && oCompeting.length) {
        // Only one of the pages ranks in the top 20 now. The other pages of the decision can still be live.
        restore("cannibalized", oAction);
        decisionsToCheck.push({ cluster_id: c.id, old: `${oStatus}/${oAction}`, now: `${oStatus}/${oAction} (kept)`, reason: "only one own page ranks in the top 20 now: check that the other pages are still live" });
      } else decisionsToCheck.push({ cluster_id: c.id, old: `${oStatus}/${oAction}`, now: `${row.page_status}/${row.action}`, reason: "the own pages changed" });
    }
  }
  if (brandKept) brandKeptIds.push(c.id);
  return row;
}).sort(byValue);

// Clusters without an own page whose keywords have an own current_url in keywords.csv: the page can exist.
const mayExist = [];
for (const c of clusters) {
  const row = mapRows.find((r) => r.cluster_id === c.id);
  if (!row || row.page_status !== "missing") continue;
  const u = c.members.map((m) => (m.r.current_url || "").trim()).find((x) => x && isOwn(x));
  if (u) mayExist.push({ cluster_id: c.id, url: u });
}
if (mayExist.length) warn(`${mayExist.length} clusters are "missing", but keywords.csv has an own current_url for them. The page may exist: do the page check (seo-keywords Step 6) before you plan a new page.`);

// ---------- Probable pages for "missing" clusters (--site-urls) ----------
const brandWords = new Set(brands);
const probable = [];
let siteSummary = null;
if (args["site-urls"]) {
  const pages = new Map();
  let hasSitemap = false;
  for (const f of args["site-urls"].split(",").map((s) => s.trim()).filter(Boolean)) {
    if (!existsSync(f)) fail(`File not found for --site-urls: ${f}`);
    // A file whose name has "sitemap" is the sitemap (cache/sitemap-urls.txt of the workspace contract).
    const isSitemap = /sitemap/i.test(f.split(/[\\/]/).pop());
    if (isSitemap) hasSitemap = true;
    const text = readFileSync(f, "utf8").replace(/^\uFEFF/, "");
    const firstLine = text.slice(0, text.search(/\r?\n|$/)).toLowerCase();
    let list;
    if (/(^|[,;\t])\s*"?(url|page_address|loc)"?\s*([,;\t]|$)/.test(firstLine)) {
      const csv = parseCsv(text, detectSep(text));
      const col = ["url", "page_address", "loc"].find((c) => csv.head.map((h) => h.toLowerCase()).includes(c));
      const name = (c) => csv.head.find((h) => h.toLowerCase() === c);
      list = csv.rows.map((r) => ({ url: r[name(col)], title: [name("title") && r[name("title")], name("h1") && r[name("h1")]].filter(Boolean).join(" ") }));
    } else list = text.split(/\r?\n/).map((l) => ({ url: l.trim(), title: "" }));
    for (const { url, title } of list) {
      let u = String(url || "").trim();
      if (!u || u.startsWith("#")) continue;
      if (u.startsWith("/")) u = domain + u;
      if (!isOwn(u)) continue;
      const nu = normUrl(u);
      const path = pathOf(nu);
      if (!path || /\/(page|p)\/\d+$|\/(feed|tag|tags|author)(\/|$)/.test(path)) continue;
      const segs = path.split("/").filter(Boolean);
      const e = pages.get(nu) || { nu, raw: /^https?:\/\//i.test(u) ? u : "https://" + u, path: [], slug: [], title: [], depth: segs.length,
        folder: segs.length >= 2 ? segs[0] : "", inSitemap: false };
      e.path = pageWords(segs.join(" "));
      e.slug = pageWords(segs[segs.length - 1] || "").filter((w) => !/^\d+$/.test(w));
      if (title) e.title = [...new Set([...e.title, ...pageWords(title)])];
      if (isSitemap) e.inSitemap = true;
      pages.set(nu, e);
    }
  }
  let siteList = [...pages.values()];
  // A first folder with no sitemap page and 10 or more crawl pages: user pages (for example /p/<name>). No match.
  const skippedFolders = [];
  if (hasSitemap) {
    const inMap = new Map(), crawlOnly = new Map();
    for (const p of siteList) {
      if (!p.folder) continue;
      const m = p.inSitemap ? inMap : crawlOnly;
      m.set(p.folder, (m.get(p.folder) || 0) + 1);
    }
    for (const [f, n] of crawlOnly) if (n >= 10 && !inMap.get(f)) skippedFolders.push({ folder: "/" + f + "/", pages: n });
    const skip = new Set(skippedFolders.map((x) => x.folder.slice(1, -1)));
    siteList = siteList.filter((p) => !skip.has(p.folder));
  }
  // Slug words in 20% or more of the slugs (town names, brand words) are not extra topic words. 10 or more pages.
  const slugFreq = new Map();
  for (const p of siteList) for (const w of new Set(p.slug)) slugFreq.set(w, (slugFreq.get(w) || 0) + 1);
  const commonSlug = new Set(siteList.length >= 10 ? [...slugFreq].filter(([, f]) => f * 5 >= siteList.length).map(([w]) => w) : []);
  siteSummary = { pages: siteList.length, sitemap_given: hasSitemap, sitemap_pages: siteList.filter((p) => p.inSitemap).length,
    skipped_folders: skippedFolders, common_slug_words: [...commonSlug], synonym_groups: synGroups.length,
    verb_languages: langs.filter((l) => VERBS[l]), languages_without_verb_list: langsWithoutVerbs };
  // Index: the first 4 characters of each word. Words that match (sameWord) have the same key.
  const index = new Map();
  siteList.forEach((p, i) => {
    for (const w of new Set([...p.path, ...p.title])) {
      const k = w.slice(0, 4);
      if (!index.has(k)) index.set(k, new Set());
      index.get(k).add(i);
    }
  });
  const isLatin = (w) => /\p{Script=Latin}/u.test(w);
  const better = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; };
  for (const c of clusters) {
    const row = mapRows.find((r) => r.cluster_id === c.id);
    if (!row || row.page_status !== "missing") continue;
    const members = [c.hub, ...c.members.filter((m) => m !== c.hub).sort((a, b) => b.vol - a.vol)];
    let best = null;
    for (const m of members) {
      const kwWords = [...new Set(pageWords(m.r.keyword).filter((w) => !brandWords.has(w)))];
      if (!kwWords.length) continue;
      // One topic word of an informational keyword is not enough ("what is a hamper" is not /hampers).
      if (kwWords.length === 1 && (m.r.intent || "").trim().toLowerCase() === "informational") continue;
      const buckets = kwWords.map((w) => index.get(w.slice(0, 4)) || new Set()).sort((a, b) => a.size - b.size);
      for (const i of buckets[0]) {
        const p = siteList[i];
        let by = null;
        if (kwWords.every((w) => hasWord(p.path, w))) {
          // A narrower page: its own slug has topic words that the keyword does not have.
          const extra = p.slug.filter((w) => !hasWord(kwWords, w) && !brandWords.has(w) && !commonSlug.has(w));
          if (!extra.length) by = "slug";
        }
        if (!by && p.title.length && kwWords.every((w) => hasWord(p.title, w))) {
          // The URL path must have one keyword word, when it has words in the script of the keyword.
          const script = isLatin(kwWords[0]);
          const pathSame = p.path.filter((w) => /\p{L}/u.test(w) && isLatin(w) === script);
          if (!pathSame.length || kwWords.some((w) => hasWord(p.path, w))) by = "title";
        }
        if (!by) continue;
        const score = [hasSitemap && !p.inSitemap ? 1 : 0, by === "slug" ? 0 : 1, p.depth, p.nu.length];
        if (!best || better(score, best.score)) best = { p, by, keyword: m.r.keyword, score };
      }
      if (best && best.by === "slug" && best.score[0] === 0) break;
    }
    if (best) {
      // The form of the sitemap or the crawl (host with or without www., end slash): it is the live form.
      row.probable_url = /^https?:\/\//i.test(best.p.raw) ? best.p.raw.replace(/#.*$/, "") : fullUrl(best.p.raw);
      probable.push({ cluster_id: c.id, primary_keyword: c.hub.r.keyword, keyword: best.keyword, url: row.probable_url, matched_by: best.by,
        in_sitemap: hasSitemap ? best.p.inSitemap : null });
    }
  }
  if (!siteList.length) warn("--site-urls gave no URL of the site. Check the files and --domain.");
}
// An own current_url of a cluster keyword is also a probable page.
for (const e of mayExist) {
  const row = mapRows.find((r) => r.cluster_id === e.cluster_id);
  if (row && !row.probable_url) {
    row.probable_url = fullUrl(e.url);
    probable.push({ cluster_id: e.cluster_id, primary_keyword: row.primary_keyword, keyword: "", url: row.probable_url, matched_by: "current_url" });
  }
}
if (probable.length) warn(`${probable.length} "missing" clusters have a probable own page in probable_url. Check each page (live, not a soft 404, the same intent) before you plan a new page.`);
if (decisionsToCheck.length) warn(`${decisionsToCheck.length} decisions of the earlier run need a new check: see decisions_to_check.`);

// ---------- Write ----------
for (const it of items) {
  const c = (it.dup ? uniq.find((u) => u.k === it.k) : it).cid;
  it.r.cluster_id = c ? c.id : "";
  it.r.cluster_name = c ? c.hub.r.keyword : "";
}
const kwHead = kw.head.includes("cluster_id") ? kw.head : [...kw.head, "cluster_id", "cluster_name"];
if (!kwHead.includes("cluster_name")) kwHead.push("cluster_name");
writeFileSync(join(dir, "keywords.csv"), toCsv(kwHead, kw.rows));
const mapHead = ["cluster_id", "cluster_name", "primary_keyword", "location_code", "language_code", "total_volume", "est_value", "current_value", "added_value", "target_url", "current_rank", "page_status", "competing_urls", "action", "probable_url"];
writeFileSync(join(dir, "keyword-map.csv"), toCsv(mapHead, [...mapRows, ...otherMarketRows].sort(byValue)));

// ---------- Summary and checks ----------
const count = (s) => mapRows.filter((r) => r.page_status === s).length;
// Keywords with an AI Overview, for the report: in all, and for each intent (`with` of `checked`).
// The share is a minimum: an "unknown" keyword can have one.
const aio = { with: 0, none: 0, unknown: 0, no_data: 0, by_intent: {} };
for (const it of uniq) {
  if (String(it.r.status || "").trim().toLowerCase() === "not_processed") continue;
  const s = aioState(it);
  aio[s]++;
  if (s === "no_data") continue;
  const i = String(it.r.intent || "").trim().toLowerCase() || "empty";
  aio.by_intent[i] ??= { with: 0, checked: 0 };
  aio.by_intent[i].checked++;
  if (s === "with") aio.by_intent[i].with++;
}
const sorted = [...urlCounts].sort((a, b) => a - b);
const median = sorted.length ? sorted[Math.floor((sorted.length - 1) / 2)] : 0;
const single = clusters.filter((c) => c.members.length === 1).length;
const oldIds = clusters.filter((c) => c.old).length;
if (shortRows) warn(`${shortRows} keywords have fewer than 8 URLs. Look at these rows with the check "Check a batch for poisoned results" in serp.md.`);
console.log(JSON.stringify({
  keywords: items.length,
  duplicate_keywords: items.length - uniq.length,
  keywords_without_serp: noSerp.length,
  clusters: clusters.length,
  single_keyword_clusters: single,
  ids_from_earlier_run: oldIds,
  median_urls_per_keyword: median,
  keywords_with_fewer_than_8_urls: shortRows,
  exists: count("exists"), missing: count("missing"), cannibalized: count("cannibalized"),
  brand: brands.length ? brands : null,
  brand_clusters_kept: brandKeptIds,
  rejected_keywords: rejected,
  not_processed_keywords: items.filter((it) => String(it.r.status || "").trim().toLowerCase() === "not_processed").length,
  markets, map_rows_of_other_markets: otherMarketRows.length,
  threshold, click_rate: ctr !== null ? ctr : args["click-rates"] !== undefined ? rates : "by position (methods.md)",
  ai_overview: aio,
  rpm, affiliate_rpm: affRpm, max_cpc: Number.isFinite(maxCpc) ? maxCpc : null, info_max_cpc: rpm === null ? infoMax : null,
  head_term_median_volume: markets.length > 1 ? Object.fromEntries(medianRankedVol) : (medianRankedVol.get(markets[0]) ?? null),
  new_page_head_terms: uniq.filter((it) => it.headTerm && it.s).length,
  other_type_domains: otherTypes.length,
  other_type_serps: uniq.filter((it) => it.otherType).length,
  equal_volume_cpc_rows_counted_once: equalRows.length,
  missing_with_own_url: mayExist,
  local: isLocal,
  ignore_domains: ignoreDomains.size,
  shared_urls_not_counted: ignoredUrlCount,
  generic_urls: [...genericUrls].sort((a, b) => b[1] - a[1]).map(([k, serps]) => ({ url: k.slice(k.indexOf(" ") + 1), serps, ...(markets.length > 1 ? { market: k.slice(0, k.indexOf(" ")) } : {}) })),
  site_urls_checked: args["site-urls"] ? true : false,
  site_pages: siteSummary,
  probable_pages: probable,
  kept_decisions: keptDecisions,
  decisions_to_check: decisionsToCheck,
  cap, clusters_above_cap: cap === null ? null : mapRows.filter((r) => r.added_value > cap).length,
  main_host: mainHost,
  lang_prefixes: [...langPrefixes],
}, null, 2));
