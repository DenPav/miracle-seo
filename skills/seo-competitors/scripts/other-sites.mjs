#!/usr/bin/env node
// Finds community, video and reference sites in the top 10 of the site's keywords.
// Zero dependencies. No API calls. Reads serp-queue.csv and keywords.csv. Writes no file.
//
// Usage: node other-sites.mjs --dir .marketing/seo [--market 2840:en] [--domains "forum.example,other.example"] [--own "@acme,dQw4w9WgXcQ"]
//
// --market:  <location_code>:<language_code>. Without it, the script gives one result for each market.
// --domains: more domains to look for, for example the forums of the market or of the industry.
// --own:     the owner's own channels and videos: names or IDs that are in the URL. They are listed in `own_pages`
//            and do not count as other sites.
// Output (JSON): for each market the number of results, and for each domain its share of the results and
// the 10 keywords with the highest search volume, with the position and the URL. The URLs are normalized.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SITES = ["reddit.com", "quora.com", "youtube.com", "facebook.com", "instagram.com", "tiktok.com", "x.com", "pinterest.com",
  "linkedin.com", "medium.com", "wikipedia.org", "stackoverflow.com", "stackexchange.com", "github.com", "trustpilot.com", "tripadvisor.com"];
const fail = (m) => { console.error(`Error: ${m}`); process.exit(1); };
const args = {};
for (let i = 2; i < process.argv.length; i += 2) {
  const k = process.argv[i].replace(/^--/, "");
  if (!["dir", "market", "domains", "own"].includes(k) || process.argv[i + 1] === undefined) fail(`Unknown option or no value: ${process.argv[i]}`);
  args[k] = process.argv[i + 1];
}
if (!args.dir) fail("Give --dir, for example --dir .marketing/seo");

// CSV with quoted fields.
function parse(text) {
  const rows = [[]]; let f = "", q = false;
  const t = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { rows.at(-1).push(f); f = ""; }
    else if (c === "\n") { rows.at(-1).push(f.replace(/\r$/, "")); f = ""; rows.push([]); }
    else f += c;
  }
  rows.at(-1).push(f);
  const [head, ...body] = rows.filter((r) => r.length > 1 || r[0]);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? "").trim()])));
}
const load = (name, must) => {
  const p = join(args.dir, name);
  if (!existsSync(p)) { if (must) fail(`File not found: ${p}`); return []; }
  return parse(readFileSync(p, "utf8"));
};
const host = (u) => u.trim().toLowerCase().replace(/^https?:\/\//, "").split(/[/?#:]/)[0];
const market = (r) => `${r.location_code}:${String(r.language_code).toLowerCase()}`;
const key = (r) => `${String(r.keyword).normalize("NFC").toLowerCase()}|${market(r)}`;

const sites = [...new Set([...SITES, ...(args.domains || "").split(",").map((d) => host(d)).filter(Boolean)])];
const own = (args.own || "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
const isOwn = (u) => own.some((o) => u.toLowerCase().includes(o));
const info = new Map(load("keywords.csv", false).map((r) => [key(r), r]));
const result = {};
const seen = new Set();
for (const q of load("serp-queue.csv", true)) {
  if (q.status !== "done" || !q.top_urls || (args.market && market(q) !== args.market.toLowerCase()) || seen.has(key(q))) continue;
  const k = info.get(key(q));
  if (k && String(k.status).toLowerCase() === "rejected") continue;
  seen.add(key(q));
  const m = (result[market(q)] ??= { results: 0, sites: new Map(), ownPages: [] });
  m.results++;
  const urls = q.top_urls.split("|").map((u) => u.trim()).filter(Boolean);
  for (const s of sites) {
    const onSite = (u) => host(u) === s || host(u).endsWith("." + s);
    urls.forEach((u, j) => { if (onSite(u) && isOwn(u)) m.ownPages.push({ keyword: q.keyword, position: j + 1, url: u }); });
    const i = urls.findIndex((u) => onSite(u) && !isOwn(u));
    if (i < 0) continue;
    if (!m.sites.has(s)) m.sites.set(s, []);
    m.sites.get(s).push({ keyword: q.keyword, search_volume: Number(k?.search_volume) || 0, position: i + 1, own_rank: Number(q.site_rank) || null, url: urls[i] });
  }
}
if (args.market && !Object.keys(result).length) fail(`No finished results for the market ${args.market}.`);
console.log(JSON.stringify(Object.fromEntries(Object.entries(result).map(([m, r]) => [m, {
  results: r.results,
  own_pages: r.ownPages,
  sites: [...r.sites].sort((a, b) => b[1].length - a[1].length).map(([domain, list]) => ({
    domain, in_results: list.length, share: Math.round((list.length / r.results) * 100) / 100,
    above_own_page: list.filter((x) => x.own_rank && x.position < x.own_rank).length,
    above: list.filter((x) => x.own_rank && x.position < x.own_rank).sort((a, b) => b.search_volume - a.search_volume).slice(0, 10),
    keywords: list.sort((a, b) => b.search_volume - a.search_volume).slice(0, 10),
  })),
}])), null, 2));
