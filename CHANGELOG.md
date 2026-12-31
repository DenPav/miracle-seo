# Changelog

## 0.5.0 (2026-12-31)

Fixes from a live test of 0.4.0 on a review site, and the brand style of Miracle Core.

- Correction of a wrong rule in 0.4.0: a feature list without an AI Overview is not a proof that Google shows none. Only a SERP task that waits for it gives the higher click rate now. The new value is `ai_overview_none`.
- `seo-content-plan`:
  - A keyword with a peak month but searches all year keeps its place. Before, good updates waited for the season.
  - A page does not come into the plan when 6 or more of the top 10 are another page type. This is for new pages, and for pages that rank below 20 or not at all.
  - Items that are drafted or approved keep their place in a new plan.
  - Without Search Console, a Google update no longer makes decay items.
- `seo-competitors`: your own videos are listed apart. The script has the new option `--own`, and it lists the pages above your page.
- `seo-audit`: finds a main image that JavaScript loads late, small preview images on all pages, and one date on many pages. An empty link next to a good link is no longer a problem.
- `seo-report`: the HTML template has the section for AI Overviews and other sites.
- `seo-keywords`: checks the first 20 topics for words with 2 meanings.
- `seo-pages` uses the optional brand style of Miracle Core (`core/style.md`): colors, fonts, logo and page blocks. It offers the style guide one time before the first new page. `seo-report` can use it too.
- Workspace contract 1.24.0.

## 0.4.0 (2026-12-31)

Checked against the changes of Google's documentation in 2026 and the DataForSEO study "Search Insider: 2026 Edition".

- The estimated search value now includes AI Overviews. A keyword with an AI Overview gets a lower click rate, and a keyword without one gets a higher rate. Do not compare the values with older reports.
- New file `search-benchmarks.md`: AI Overviews by intent and industry, click rates of phones and desktops, result types and links. The skills name the source and its limits.
- Falling clicks with the same position are no longer called a problem of the page. The plan does not ask you to rewrite such pages.
- Rules for Google updates: when to wait and which weeks to compare.
- `seo-competitors` shows where Reddit, YouTube, forums and other sites rank for your keywords, and one action for each page. The new script `other-sites.mjs` needs no API call. The skill sends one Labs call less, because featured snippets are rare now.
- `seo-write` asks you for own facts, photos or examples when it finds too few. New rules for videos, link texts, paid reviews and AI-made product data.
- `seo-audit` has 10 new checks.
  - Crawl and pages: back button hijacking, redirects to blocked pages, `#` addresses, sitemap dates.
  - Content: weak link texts, old years in titles, preview images, videos, missing structured data, and buttons and form labels.
- `seo-report` shows the share of keywords with an AI Overview and the AI reports of Search Console.
- `seo-links` prefers relevant links from many different sites, not many links from forums and comments.
- Google removed its page "AI features and your website". The skills now use the guide that replaced it.
- Workspace contract 1.22.0: new value `ai_overview_unknown` in `serp_features`.

## 0.3.1 (2026-12-27)

Fixes from a retest of 0.3.0 on a shop with 2 markets:

- `cluster.mjs --market` keeps all map rows and IDs of the other markets. This is also true for a map from an older version. Before, it could delete rows. The sequence of the markets does not matter now.
- The map stays sorted by `added_value` when it has 2 or more markets.
- `gaps.csv` and `content-plan.csv` have the market of each row. The plan makes one item for one page and adds the values of its markets. The report shows each market.
- The main problem uses new limits that fit the new click rates. Sign 7 uses `current_value`. Both limits were checked with saved data of 15 test sites.
- The plan gives a higher chance to a page near its target position, for example rank 4 against rank 10.
- A won cluster comes into the plan when another of its keywords can still gain.
- `seo-fix` says what happens after a field changed: it makes the new text again from the current value. It continues with the other changes and asks one time. Preview mode has the same check.
- The keyword limit fills free places with the keywords that can add the most, and keeps 15 places for keywords at rank 1 to 3.
- Clear rules for files from older versions.
- Workspace contract 1.21.0. New columns: market and `cpc` in `gaps.csv`, market in `content-plan.csv`.

## 0.3.0 (2026-12-27)

- New value model. The skills now sort work by `added_value`: what the work can add. Before, a keyword at rank 1 could be first in the list, although nothing could be won.
  - `keyword-map.csv` has `current_value`, `est_value` and `added_value`. `gaps.csv` and `content-plan.csv` have `added_value`.
  - A page at rank 4 to 10 has the target position 3. Before, it had no better target.
- New click rates: 0.12, 0.045 and 0.035 for ranks 1, 2 and 3; 0.015 for ranks 4 to 10; 0.003 for ranks 11 to 20. The source and its limits are in `methods.md`. All money values are lower than before. Do not compare them with older reports.
- `cluster.mjs --click-rates` uses the site's own click rates from Search Console.
- `cluster.mjs` never puts keywords of 2 markets in one cluster. The map has `location_code` and `language_code`. `--market` updates one market and keeps the others. Older maps still work.
- One rule for redirects in all skills: `seo-fix` recommends them, and you make them. When you say that a redirect is done, `seo-fix` checks it.
- `seo-fix` reads the current value again before each write. If someone changed the field after your approval, it stops and asks you.
- The README says what is not tested yet and how large a full cycle is.
- Workspace contract 1.20.0.

## 0.2.0 (2026-12-27)

Miracle SEO now uses the files of [Miracle Core](https://github.com/DenPav/miracle-core), if they exist in `.marketing/core/`. Without these files, all skills work as before.

- `seo-setup` shows the competitors and the customer segments of Miracle Core. You confirm them, and do not type them again.
- `seo-keywords` adds up to 3 seed terms from the words of your customers. It shows the keywords of groups that are not your customers, and rejects only the ones that you confirm.
- `seo-write` uses the jobs, the questions, the words and the proven claims of your customers. Search intent stays first. Before a new page, it looks for an own page about the same keyword.
- A skill that uses draft Core items reminds you to confirm them.
- New field `own_other_sites` in `business.md` for your other sites and brands. `seo-setup` moves the old body section "Own other sites" to this field.
- `seo-local` finds review replies with `has_owner_answer`.
- The spam check of Google results is on by default in DataForSEO, and it changes the task price. The recipe says this now (tested on 2026-12-27).
- Workspace contract 1.19.0.

## 0.1.0 (2026-12-14)

- Add the workspace contract (`.marketing/` folder, version 1.8.0), the authoring rules and the check scripts.
- Add 12 skills: `seo`, `seo-setup`, `seo-keywords`, `seo-audit`, `seo-competitors`, `seo-content-plan`, `seo-report`, `seo-write`, `seo-fix`, `seo-pages`, `seo-links`, `seo-local`.
- Add DataForSEO recipes for Labs, SERP, On-Page, Lighthouse, Backlinks, Google Maps, Business Profile and reviews. Each recipe was tested with a live call on 2026-11-24 or 2026-12-03.
- Add CMS guides for WordPress, Shopify, Webflow, Wix and Framer, checked against the vendor documentation on 2026-12-03. The Shopify CLI path was tested on a development store.
- Add business-type profiles: e-commerce, B2B and SaaS, local, app, publisher.
- Add the scripts `cluster.mjs` (keyword clusters by SERP overlap) and `grid.mjs` (Google Maps grid points).
- Add install manifests for Claude Code, Codex, Cursor and Gemini CLI.
- Apply the fixes from a full-cycle test on dataforseo.com on 2026-12-04. Main changes:
  - Recipe L1 gets all markets.
  - On-Page filters for 4 checks have no `checks.` prefix.
  - `seo-fix` has a preview mode when the CMS has no write method.
  - `keywords.csv` does not get the ranks of competitors.
  - The user controls which subdomains belong to the site.
  - The content plan score has a relevance factor.
  - Keyword research uses 150 keywords by default.
  - Smaller calls for agent tools without a shell.
- Apply the fixes from a second full-cycle test on dataforseo.com on 2026-12-04. Main changes:
  - SERP tasks send `"resolve_poisoned_results": false`. Without it, the API used `true`, and each Google organic task cost more.
  - SERP task IDs come from the `task_post` response, so the agent does not copy them from `tasks_ready`.
  - New keywords come from `keyword_suggestions` with short offer terms. `keyword_ideas` is a second option with a topic check.
  - Recipes L4 and L8 have a main-host filter, so subdomain rows are not paid for.
  - The plan checks the crawl or the sitemap before it adds a new page.
  - The user confirms the 3 competitors. Page-type gap values are marked as competitor values.
  - The language filter does not trust the language flag alone. Competitor brand terms are removed for all intents, except comparison terms.
  - `cluster.mjs` uses the live SERP URL before the Labs URL, keeps the `www.` form of URLs, and gives the rank of the primary keyword.
- Apply the fixes from 8 scenario tests on 2026-12-04. The tests used 7 live sites on 5 CMSs and one synthetic test set. The sites were e-commerce, local (1 and 5 locations), German B2B SaaS, publisher, app and a Ukrainian shop. Main changes:
  - SERP tasks keep the default spam check (`resolve_poisoned_results`). The earlier `false` value gave poisoned results: look-alike shops, feed and page-2 URLs, and fewer than 8 results. A new check and `cluster.mjs` stop before clusters are made from such results.
  - Workspace contract 1.9.0: one `run_id` form (`<kind>-<domain-slug>-<YYYYMMDDTHHMM>`) and the page types `review`, `deals` and `news`. Also a `status` column in `local-grid.csv`, location IDs and coordinates, `app_stores`, `language_paths`, and `address` and `spelling` in the brand voice.
  - Reports show money in the user's currency next to USD, with a rate from the user or a web search. CSV files stay in USD.
  - New shared file `methods.md`: one copy of the keyword filters and the estimated value rules for `seo-keywords`, `seo-competitors` and `seo-content-plan`. A publisher uses a maximum CPC of 2.00 (`cluster.mjs --max-cpc`).
  - New recipes: L12 (competitors from keywords), L13 (subdomains), K1 (local volume), M3 (Maps search now), O8 (similar content), O9 (hreflang).
  - Local businesses: local volume for up to 3 towns and SERP tasks for the town. The grid zoom comes from the distance between points (15z and 13z tested). `no_results` points are counted apart.
  - `seo-audit` sets the crawl limit from the sitemap size, because DataForSEO charges the full `max_crawl_pages`.
  - `cluster.mjs` keeps the cluster IDs and decisions of an earlier run. It counts all own URLs in the top 10 and accepts `--lang-prefixes`.
  - `seo-pages` writes a page package when the CMS has no create method. Image method `own` for product and app images.
  - One set of cost estimates for all skills.
- Apply the fixes from 7 verification tests on 2026-12-04 and 2026-12-05. The sites were a US Shopify shop, a dental practice with 3 offices, a Spanish travel blog and a US SaaS site. Also a Squarespace studio, a Polish WooCommerce shop and dataforseo.com. Main changes:
  - New value model in `methods.md` ("Estimated search value"). It uses local volume for local businesses and a click rate by expected position (0.15, 0.04, 0.01). Publishers use the RPM (with a default by market, stated in the report). A cap stops values above the search value of the full site. Values above the cap show as "more than <cap>". Reports say "estimated search value", never income.
  - `cluster.mjs` uses this model (`--rpm`, `--cap`). It ignores an old Labs rank 1 to 10 that the live SERP does not show. It keeps the brand cluster (`--brand`) and skips rejected keywords.
  - Keywords that always stay after the value cut: own brand, comparison, integration, quick wins, local terms and `partner_brands`. Rejected keywords keep `status: rejected`, and the later skills skip them.
  - Workspace contract: `rpm`, `partner_brands`, competitor `priority`, `keywords.csv` `status` and `serp-queue.csv` `pack_rank`. Also the `cms` values `squarespace` and `other`, a `note` in the change log and the fixed site and local issue IDs.
  - Skills that need N competitors take the first N by `priority`. Filter 3 keeps the brands that a shop sells or a publisher writes about. Filter 4 asks one time about adjacent products.
  - The poisoned-SERP check uses only the signals of each row. Many one-keyword clusters are normal.
  - `seo-audit`: site checks by hand when the crawl summary has none, and pages not checked from the sitemap count. Also `custom_robots_txt` for parameter copies, and the language redirect check.
  - New CMS guides `squarespace.md` and `other.md`. All skills that read a CMS guide fall back to `other.md`.
  - Local: K1 with `noAiMode: true` and a county or city fallback, the local pack rank (S5) and review issues. The report top 5 has one local action.
  - Recipe fixes: L12 without `order_by`, and SERP batches of 100 with a last call of 25 tasks or fewer. L1 adds a language market only when the site has pages in it.
  - Report top 5 always has 5 actions, and severe problems come before text problems. A B2B plan has one comparison item each month.
  - Measured agent token ranges (SERP 6,000 to 9,500 for each keyword, grid 4,000 to 15,000 for each point) are shown before big batches.
- Apply the fixes from 4 verification tests on 2026-12-05 and 2026-12-06. The sites were a vet clinic in a small US town (WordPress) and a US review publisher with affiliate links. Also a German Shopify shop with many brands and a UK SaaS site on Webflow behind a proxy. Main changes:
  - Publisher value on one scale: a publisher never uses the CPC. One visit is worth the page RPM ÷ 1,000, plus the affiliate RPM ÷ 1,000 for commercial and transactional keywords (`affiliate_rpm`, default `rpm`). The value cap and the decay items use the same scale. `cluster.mjs` has `--affiliate-rpm`. `--max-cpc` is ignored with `--rpm`.
  - Expected position of a new page: positions 11 to 20, not 4 to 10, in 2 cases. The top 10 is mostly a page type that the site does not have (`--other-type-domains`). Or the keyword is a head term: more than 10 times the median volume of the site's ranking keywords. A cluster whose site page ranks below 20 (`missing_with_own_url`) is an existing page: `optimize`, not `create`.
  - Targets must return 200. A dead target becomes an `is_4xx_code` issue. Values are calculated again after the page check changes an item from new to update.
  - Local: the national CPC when K1 has none, and one count for rows with the same local volume and CPC. Town names that other places share use the full `town,state,country` form. Businesses with the same name in other towns are not competitors.
  - Keywords that always stay have quotas (quick wins first). Keywords that the limit cuts get `status: not_processed`: they are not gaps, and the content plan can use them.
  - SERP sub-agents get groups of 10 keywords and use only the MCP tools. S1 calls have 25 tasks, with a check of each `id` and `data.tag` pair. S3 uses full mode. URLs come only from the response text. Responses can come inline in every agent tool. The measured range is 6,000 to 16,000 tokens for each keyword.
  - `seo-audit`: "pages not checked" comes from a comparison of the sitemap list with the crawl (O3 `url in`, no cost), never negative. There are 7 new site checks, for example `multiple_canonicals`, `cms_origin_indexed` and `proxy_rewrite_404`. Shopify crawls block `/collections/*/products/`.
  - Competitors: a competitor can be a section of a large domain (`path`, for example `/wirecutter/`). Log-in and app subdomains are removed from page-type gaps. `exclude_domains` needs the `www.` forms too.
  - Plan: reserved monthly slots, a season rule, and the `differentiate` item uses the other page's own keyword. The report says that the item values do not add up to an income.
  - Local reviews: `review_recent_rating`, and unanswered 1-star and 2-star reviews of all dates.
  - Workspace contract 1.11.0: `affiliate_rpm`, competitor `path`, `not_processed`, the new site-check IDs, `review_recent_rating`, `is_4xx_code` for plan targets, `brief_path` and `draft_path`, and `verified` set by `seo-audit`.
  - Webflow guide: setting names checked in the Webflow documentation (Global canonical tag URL, Indexing, Auto-generate sitemap). More platform domains and filters for puzzle searches, places of origin and generic "X vs Y" terms.
- Best-practice audit on 2026-12-07. Each SEO rule was compared with the current Google documentation. Main changes:
  - Basis labels: each rule is `google`, `practice` or `miracle` ("Basis of rules" and the list of official sources in `methods.md`). Rule tables have a `Basis` column. No skill shows a `practice` or `miracle` rule as a Google rule, and no skill promises rankings.
  - Field and lab data: Core Web Vitals are field data from the Search Console report. Lighthouse is a lab test, and TBT is a lab signal. Without field data, speed results say "lab test only". DataForSEO has no field-data endpoint, and the skills never ask for a CrUX key.
  - Prune order: improve first, then merge, then remove. Thresholds for word count, age and traffic are signals to review a page, not reasons to delete it. Word counts from the SERP are a guide, not a target.
  - 404 and redirect rules: a removed page with no equivalent returns 404 or 410. Never redirect it to the home page or to an unrelated page.
  - Disavow: `seo-links` makes a draft only after a manual action or bought links. Google ignores most spam links. Paid links need `rel="sponsored"` or `rel="nofollow"`.
  - No invented facts: drafts and page packages never invent authors, credentials, reviews, ratings, test claims, prices or addresses. Drafts have `author`, `author_url`, `date_published` and `date_modified`. The fact check also covers titles, descriptions, alt text and structured data.
  - Structured data: only types in Google's search gallery, never `FAQPage` or `HowTo` for rich results, and markup that matches the visible page. No self-serving `aggregateRating` on the business's own markup.
  - Doorway guard: a location or service + town page needs real local content. Else the site uses one "areas we serve" page. No bulk AI pages.
  - Business Profile rules: the real business name, the fewest and most specific categories, service-area rules, and no review gating, incentives or reviews by staff. New local IDs `name_extra_words`, `sab_address_visible`, `sab_area_too_large` and `chain_consistency`.
  - New technical checks in `seo-audit`: robots.txt status and size, blocked priority pages, and raw against rendered HTML (`custom_js` of O6). Also phone and desktop parity, snippet controls, HTML above 2 MB and temporary redirects. Also redirect hops (new recipe O10), sitemap content and limits, and invalid JSON-LD. The workspace contract lists the new fixed IDs.
- Remove the DataForSEO prices and the fixed spend limit on 2026-12-07. Prices change, so a price in a skill file becomes wrong. Main changes:
  - `shared/dataforseo/prices.md` is now `costs.md`. The agent reads the current prices and the balance with `GET /v3/appendix/user_data`.
  - The skills give the number of calls, tasks and crawl pages, and what drives the cost. They give no USD amounts for calls.
  - `budget.per_run_usd` is removed. Before a large batch, the agent shows the estimate and the balance, and waits for approval. The user can set `spend.ask_above_usd` in `preferences.md`.
  - The README has no cost table. It points to the DataForSEO site for the prices.
- Apply the quality fixes from 3 live tests on 2026-12-07 on 3 sites: a local electrician, a US SaaS startup and a French Magento shop. Token-saving proposals are not applied, because quality comes first. Main changes:
  - The report starts with the main business problem even when its issues are `medium`. Example: top 3 in organic results, but not in the map pack. The report says why it is first. The season comes next when a peak is near.
  - The primary keyword of a plan item matches the page type of the item. Keywords whose top 10 the site cannot match get a lower expected position and a lower value, for updates too.
  - `peak_months` in `keywords.csv` and a season rule in the plan.
  - New checks: groups of similar pages, claims that do not agree, NAP and citations, hours against "24/7" claims. Advice for Search Console and Merchant Center free listings.
  - SERP, Maps and review results: a `tasks_ready` check before the fetch, and status 40601 and 40602 are "not ready", not errors. No row is lost.
  - `cluster.mjs` keeps manual decisions and finds a probable own page for "missing" clusters (`--site-urls`).
  - Keyword rules: the Google Ads group dedupe keeps the form with the site's rank. Dropped rows are `rejected`. The K1 "town too small" rule uses head terms only. L5 rows are never typed by hand.
  - CMS detection for Magento, Duda and managed builders, and a "custom code" result. `cms/other.md` covers managed platforms.
  - Link prospects without product or "powered by" links. One owner skill for each issue. Workspace contract 1.14.0.
- Apply the quality fixes from 3 more live tests on 2026-12-07. The sites: a Denver HVAC contractor, a UK hamper shop and a B2B SaaS. Token-saving proposals are not applied. Main changes:
  - `cluster.mjs`: directory and review sites do not join clusters (`--ignore-domains`, generic home pages). `keep` only when the primary keyword ranks 1 to 3. Manual decisions are kept for all statuses. Better `probable_url` matches: town words in slugs, user-page folders, `--synonyms`. New options `--local`, `--towns` and `--info-max-cpc`.
  - Google Ads groups: the same volume and CPC alone never make a group. The rows must also have the same monthly values and be forms of one search, or have a `core_keyword` link.
  - Season: only the newest 12 months. A peak needs 30% or more of the highest month. No season for more than 4 peaks or for a falling trend. A peak in the current month is too late for page work. The business must offer the season item.
  - Main problem: an exact rule for "wrong visitors". Speed is the main problem only when the slow pages bring 25% or more of the visits or offer value.
  - Winnability: a title check of the top 10 for each plan item. A category page is the target when the top 10 shows category pages. No head-term sign for local keywords. Informational keywords use the median CPC of the offers as a maximum.
  - New local checks: spam listings in the map pack and the booking link. New site checks: user pages on the main host, a crawl that stops, Merchant Center data and broken backlinks.
  - Setup asks for brands that the owner bought. More locations for a service area never count the office town 2 times. Workspace contract 1.15.0.
- Repository layout on 2026-12-07. The repository has only the files that users need. The authoring rules, the shared sources and the scripts are in the project folder. New `CONTRIBUTING.md`.
- README on 2026-12-07: a shorter introduction, a skills table with the results that you get, and the quick start after "How it works". The skill folders have no `shared.txt` files now. The text says "Miracle SEO rule" in place of "Miracle rule".
- Fix on 2026-12-14: the `npx skills` installer skipped `seo-links`, because its description had ": " and was not valid YAML. The description has new words now.
- The Claude Code marketplace file has a description now.
