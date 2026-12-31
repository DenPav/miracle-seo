<!-- Generated from shared/methods.md of the Miracle project. Do not edit this copy. -->

# Keyword methods

`seo-keywords`, `seo-competitors`, `seo-content-plan` and `seo-report` use these rules. Keep one copy of the rules here. The skills refer to this file.

## Basis of rules

Each rule in the skills has a basis. The basis tells the user how strong the rule is. All skills use these 4 labels:

| Label | Meaning | How a skill shows it |
|---|---|---|
| `google` | An official Google source says it (see the list below). | No mark is necessary. In a report, you can name the source. |
| `vendor` | An official page of another AI or search platform says it: OpenAI, Anthropic, Perplexity or Microsoft (see the list below). | Name the platform, for example "(OpenAI)". |
| `practice` | Common SEO practice. Many experts use it, but Google does not say it. | In prose, write "(common practice)" after the rule. |
| `miracle` | Our own assumption: a score, a threshold, a weight or a default that we selected. | In prose, write "(Miracle <direction> rule)" after the rule, for example "(Miracle SEO rule)" or "(Miracle GEO rule)". |

Use the labels in this way:
- In a rule table, add a `Basis` column with one of the 4 labels.
- Do not add a label to procedural steps: API calls, file writes, cost checks and approval gates.
- A rule with 2 parts can have 2 labels, for example "google + miracle" (Google gives the metric, Miracle SEO selects the severity).
- In a client report, never show a `practice` or `miracle` rule as a Google rule. Do not write "Google says" or "Google requires" for these rules. Never show a `vendor` rule as a Google rule, or a rule of one platform as a rule of another platform.
- No skill promises a ranking. Google says that no one can guarantee a first place in its results.
- When a Google page changes, update the rule and the date in the list below.

### Official sources

Agents of this repository read these pages on 2026-12-07. Write a new Google fact into a skill only after you read its source page.

| Topic | Source |
|---|---|
| Spam policies: link spam, paid links, doorway, scaled content, site reputation abuse | `https://developers.google.com/search/docs/essentials/spam-policies` |
| Qualify outbound links (`sponsored`, `ugc`, `nofollow`) | `https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links` |
| Disavow links tool | `https://support.google.com/webmasters/answer/2648487` |
| Helpful, reliable, people-first content (no preferred word count, no fake fresh dates) | `https://developers.google.com/search/docs/fundamentals/creating-helpful-content` |
| Core updates ("deleting content is a last resort") | `https://developers.google.com/search/docs/appearance/core-updates` |
| Crawl errors: 404, 410, soft 404, redirects only to an equivalent page | `https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors` |
| Publication dates (visible, labelled date) | `https://developers.google.com/search/docs/appearance/publication-dates` |
| Core Web Vitals (field data, 75th percentile, lab is not a substitute) | `https://web.dev/articles/vitals` |
| Core Web Vitals in Search | `https://developers.google.com/search/docs/appearance/core-web-vitals` |
| Guide to generative AI features in Search (AI Overviews, AI Mode). Since 2026-12-02, it replaces the page `appearance/ai-features` | `https://developers.google.com/search/docs/fundamentals/ai-optimization-guide` |
| Attribution and factuality in generative AI features (read on 2026-12-31) | `https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality` |
| Search generative AI control in Search Console (read on 2026-12-31) | `https://support.google.com/webmasters/answer/16908024` |
| Agent-friendly websites (read on 2026-12-31) | `https://web.dev/articles/ai-agent-site-ux` |
| Structured data search gallery | `https://developers.google.com/search/docs/appearance/structured-data/search-gallery` |
| Do you need an SEO (no ranking guarantee) | `https://developers.google.com/search/docs/fundamentals/do-i-need-seo` |
| Business Profile guidelines | `https://support.google.com/business/answer/3038177` |
| How local ranking works | `https://support.google.com/business/answer/7091` |
| Search documentation updates | `https://developers.google.com/search/updates` |
| Largest Contentful Paint thresholds (good 2.5 s or less, poor more than 4.0 s, 75th percentile) | `https://web.dev/articles/lcp` |
| About Search Console (queries, clicks, indexing problems, alerts for spam and security issues) | `https://support.google.com/webmasters/answer/9128668` |
| Merchant Center free listings (products on Google at no cost, product data feed) | `https://support.google.com/merchants/answer/9199328` |
| Merchant listing structured data (`Product` with `Offer`; `shippingDetails` and `hasMerchantReturnPolicy` are recommended; Merchant Center settings come before the markup) | `https://developers.google.com/search/docs/appearance/structured-data/merchant-listing` |
| Generative AI controls (`nosnippet`, `max-snippet`, `data-nosnippet`, `noindex`, Search Console setting; `Google-Extended` does not control AI Overviews) | `https://developers.google.com/search/docs/fundamentals/gen-ai-controls` |
| `Google-Extended` token (training and grounding outside Search; no effect on Search) | `https://developers.google.com/crawling/docs/google-extended` |
| Generative AI performance report in Search Console (AI Overviews and AI Mode) | `https://support.google.com/webmasters/answer/16984139` |

These Google pages were read on 2026-12-31:

| Topic | Source |
|---|---|
| Spam policies, also for AI answers, and back button hijacking (enforced since 2026-06-15) | `https://developers.google.com/search/docs/essentials/spam-policies`, `https://developers.google.com/search/blog/2026/04/back-button-hijacking` |
| Use of AI-made content (check by a person, labels for AI product data) | `https://developers.google.com/search/docs/fundamentals/using-gen-ai-content` |
| Review snippets (fake, paid and own reviews) | `https://developers.google.com/search/docs/appearance/structured-data/review-snippet` |
| Sitemaps (no index inside an index, `lastmod`) | `https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap` |
| Links and anchor text | `https://developers.google.com/search/docs/crawling-indexing/links-crawlable` |
| URL structure (no `#` pages) | `https://developers.google.com/search/docs/crawling-indexing/url-structure` |
| Site moves | `https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes` |
| Title links | `https://developers.google.com/search/docs/appearance/title-link` |
| Preferred image of a page | `https://developers.google.com/search/docs/appearance/google-images` |
| Google Discover | `https://developers.google.com/search/docs/appearance/google-discover` |
| Videos (watch pages) | `https://developers.google.com/search/docs/appearance/video` |
| Favorites (before: preferred sources) | `https://developers.google.com/search/docs/appearance/favorites` |
| Ranking updates and how to compare data | `https://developers.google.com/search/docs/ranking/stay-informed`, `https://developers.google.com/search/docs/appearance/core-updates` |
| AI clicks, impression share and social channels in Search Console | `https://developers.google.com/search/blog/2026/12/search-generative-ai-insights` |
| Sites that browser agents can use | `https://web.dev/articles/ai-agent-site-ux` |

Official pages of other platforms (label `vendor`), read on 2026-12-31. The facts are in `geo/platform-rules.md`.

| Platform | Source |
|---|---|
| OpenAI crawlers (`OAI-SearchBot`, `GPTBot`, `ChatGPT-User`) | `https://developers.openai.com/api/docs/bots` |
| ChatGPT search (how sites can appear) | `https://help.openai.com/en/articles/9237897-chatgpt-search` |
| ChatGPT shopping and product feeds | `https://help.openai.com/en/articles/11128490-shopping-with-chatgpt-search`, `https://chatgpt.com/merchants`, `https://developers.openai.com/commerce` |
| Bing Webmaster Guidelines (Bing, Copilot, grounding) | `https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a` |
| Microsoft Advertising: content for AI search answers | `https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers` |
| Anthropic crawlers (`ClaudeBot`, `Claude-User`, `Claude-SearchBot`) | `https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler` |
| Perplexity crawlers (`PerplexityBot`, `Perplexity-User`) | `https://docs.perplexity.ai/guides/bots` |
| Bing Webmaster Tools AI Performance report | `https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview` |
| Bing AI training and grounding preferences | `https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/` |

## Estimated search value

All skills use one value model for keywords, clusters, gaps and plan items. Do not repeat the formula in a skill. Refer to this section.

Each value is `volume × click rate × value of one visit`, in USD for each month. There are 3 values (Miracle SEO rule):

| Value | Click rate | Use it for |
|---|---|---|
| `current_value` | the rank now; 0 when the site does not rank in the top 20 | what the page brings now: protection, decay, the severity of an issue, main-problem sign 7 |
| `est_value` | the target position | what the page can bring after the work: the size of a topic, main-problem sign 6, the primary keyword |
| `added_value` | `est_value − current_value`, never below 0 | what the work can add: the sequence of clusters, gaps and plan items, the keyword limit |

Sort work by `added_value`. A keyword at rank 1 can have a high `est_value`, but its `added_value` is 0: the site already has these visits. Ranks 2 and 3 also have the `added_value` 0. A move to rank 1 can add many visits, but it is not likely, and nobody can plan it. So the model does not count it. A report can name 3 or fewer such clusters: "Rank 1 is possible, but not likely."

A file from before contract 1.20.0 has no `added_value` column, and its `est_value` has older click rates. Then calculate all 3 values again. Never subtract a new value from an old value. Never read a missing column as 0, and never show the old `est_value` in its place.
- `keyword-map.csv`: run `cluster.mjs` again. It writes the columns and keeps the cluster IDs and the decisions.
- `gaps.csv` without `cpc`: get the `cpc` with recipe L10, or run `seo-competitors` again.

**Two or more markets.** Each market has its own volumes, ranks, results and values. Compare and count keywords only in one market. This includes duplicates, medians, gaps against the map, and the main problem. The main problem of the report is the main problem of the primary market. If another market has a different main problem, say it in one sentence.

The value model is a Miracle SEO rule. The value is an estimate for sorting. It is not income and not a forecast. In each report, call it "estimated search value" in the user's language. Never call it income, revenue or profit. Add this sentence in the user's language:

> Estimated search value = monthly searches × expected share of clicks × value of one visit.

For `added_value`, use the name "estimated added search value" and this sentence:

> Estimated added search value = monthly searches × added share of clicks at the better position × value of one visit.

Then say what the value of one visit is: the advertisers' cost per click, or (publisher) the page RPM and the affiliate RPM ÷ 1,000.

### Volume

- Use `search_volume` from `keywords.csv`.
- A `local` business uses only local volume, from recipe K1 in `labs.md` for the town of each location. This is true for all its keywords, also the keywords with a town name and the "near me" keywords. Never use the national volume. "madison dentist" had 5,400 searches in the United States, but 10 in Madison, Maine, and 20 in its county (tested in round 4 on 2026-12-05).
- `seo-keywords` writes the local values to `search_volume` and `cpc` (see "Local businesses" in its seeds and filters). For 2 or more locations, `search_volume` is the sum of the towns.
- A town can be too small for K1 data. Look only at the head terms: the 10 keywords with the highest national volume. The town is too small when more than half of them have 10 or fewer searches (or `null`) in the town. Then use the county or the nearest city as the K1 location. Long-tail keywords have 10 or fewer local searches also in a large city, so they are not a sign. Tested in round 8 (2026-12-07): Spokane has approximately 230,000 people. It had 10 or fewer searches for 265 of 285 keywords, but its head terms had data ("electrician spokane" 590, "electrician" 260). So the fallback does not fire for it. A suburb of a city uses the city. Example: Prospect is a suburb 4 km from the centre of Adelaide. For 71 keywords, it had 560 searches and Adelaide had 12,670 (tested in round 4 on 2026-12-04).
- A keyword of a local business without local data has an empty `search_volume`. Its value is 0. Do not use the national value.

### Click rate

The click rate is the share of searches that click the result at a position. The numbers are rounded estimates (Miracle SEO rule).

| Position | Click rate |
|---|---|
| 1 | 0.12 |
| 2 | 0.045 |
| 3 | 0.035 |
| 4 to 10 | 0.015 |
| 11 to 20 | 0.003 |

Source for positions 1 to 3: a study of SE Ranking with Search Console data (`https://seranking.com/blog/google-organic-ctr-benchmarks/`). It is from 2026-11-30, and we read it on 2026-12-27. It used 33,553 sites in 5 countries and searches without a brand name.
- The median click rates from May to August 2026 were 9.0%, 4.0% and 3.0%. From January to April 2025, they were 15.9%, 5.6% and 4.6%.
- Search Console counts each link in an AI Overview as position 1. This makes the median of position 1 lower. So our rate for position 1 is between the 2 periods. The rates for positions 2 and 3 are also between the 2 periods, near the newer one.
- Phones and desktops are very different. For position 1, the median was 2.1% on desktops and 15.2% on phones. Our table is for all devices together.
- The 5 countries were the United States, France, Germany, Spain and the Netherlands. In other countries, the rates can be different.
- This study gives no rates for positions 4 to 20.
- Click rates change. Check this table one time each year.

A second study agrees with the table: the DataForSEO study of 2026 (more than 2,000 sites in the United States; `search-benchmarks.md` of Miracle SEO). From May to August 2026, position 1 had 21.8% on phones and 8.6% on desktops. Positions 4 to 10 had 2.2% and 0.6%. Our rates are between these values. The rate for positions 11 to 20 is still our own estimate.

**AI Overview.** An AI Overview takes clicks from all organic positions. The DataForSEO study estimates that an organic result keeps approximately 60% of its share of the clicks. The table is an average of searches with and without an AI Overview. So multiply the click rate of a keyword by one factor (Miracle SEO rule):

| `serp_features` of the keyword | Factor |
|---|---|
| has `ai_overview` | 0.8 |
| has `ai_overview_none`: a SERP task with `load_async_ai_overview` showed none | 1.3 |
| all other cases, also a list without `ai_overview` | 1 |

- Use the same factor for the rank now and for the target position. `cluster.mjs` does this.
- 0.8 ÷ 1.3 is approximately 0.6, the number of the study.
- A list without `ai_overview` is not a proof. We tested keywords whose Labs list had none on 2026-12-31, with `load_async_ai_overview`. Google showed one for 10 of 12 US keywords and 4 of 12 Polish keywords. The normal SERP task (S3) is better: it showed 26 of the 29 AI Overviews of a test. It does not wait for an AI Overview that loads late.
- Do not use the factor to forecast visits. It only sorts the work. Studies do not agree about the size of the effect.
- A keyword with an AI Overview can still be a good target. The page can also become a source in the AI Overview, but nobody can plan this. Do not add a value for it.

Ads and a local pack also take clicks, and a brand search of the user gets a much higher rate. Do not correct the rate for these cases.

**The site's own click rates.** Use them in place of the table when Search Console is connected. All these conditions must be true (Miracle SEO rule):
1. The data has the last 3 months, the country of the market and no brand queries.
2. Each of the 5 position groups has 1,000 impressions or more. Put each query in the group of its rounded average position.
3. The rate of each group is the sum of the clicks ÷ the sum of the impressions. A lower position never has a higher rate than a better position.

Give the 5 rates to `cluster.mjs` with `--click-rates`. Write them to `value_model` in `preferences.md` with the date, so that all skills use the same rates. Say in the report which rates you used.

Find the target position of each keyword (Miracle SEO rule):

| Situation | Target position |
|---|---|
| The site ranks 1 to 3 | the rank now (`added_value` is 0) |
| The site ranks 4 to 10, and no page-type sign (see below) | 3 |
| The site ranks 4 to 10, and a page-type sign | 4 to 10 (`added_value` is 0) |
| The site ranks 11 to 20, and no page-type sign | 4 to 10 |
| The site ranks 11 to 20, and a page-type sign | 11 to 20 (`added_value` is 0) |
| The site ranks lower than 20, or a page exists that does not rank | 11 to 20 |
| No page, `keyword_difficulty` 0 to 30, and no sign of a hard keyword (see below) | 4 to 10 |
| No page, and a sign of a hard keyword | 11 to 20 |
| No page, `keyword_difficulty` 31 or more, or empty | 11 to 20 |

Examples for 1,000 searches and a value of USD 2 for one visit:

| Rank now | `current_value` | `est_value` | `added_value` |
|---|---|---|---|
| 1 | 240 | 240 | 0 |
| 8 | 30 | 70 | 40 |
| 15 | 6 | 30 | 24 |
| No page, difficulty 20 | 0 | 30 | 30 |

These examples have the factor 1. With an AI Overview, rank 8 gives 24, 56 and 32.

A low `keyword_difficulty` alone does not show that a new page can get to the top 10. German head terms had a difficulty of 7 to 14, and the top 10 were Wikipedia and recipe portals (tested in round 6 on 2026-12-05). A keyword is hard when one of these signs is true (Miracle SEO rule):
- Page type: 6 or more of the top 10 results in `serp-queue.csv` are a page type that does not match the page of the site. For an existing page, compare with the type of that page. For a new page, compare with the page types that the site has. Examples:
  - lists of products, software lists, "best" lists and directories for a product, tool or landing page;
  - informational, how-to or student pages (for example sample questions or school tasks) for a product or tool page, and product pages for a guide;
  - shops and product pages for a blog, and guides and recipes for a shop;
  - directories and national chains for a local business;
  - specialist sellers or specialist brands for a topic that is a small part of the offers. Example: a soap shop has 3 products in a category, and 6 of the top 10 sell only that category;
  - dictionaries, encyclopedias and definition pages for a product, tool or landing page.
- Head term: `search_volume` is more than 10 times the median `search_volume` of the site's own ranking keywords (`current_rank` not empty in `keywords.csv`). Use this sign only when the site ranks for 5 or more keywords. Exception: the site ranks 1 to 10 for a keyword of the same cluster. Do not use this sign for a `local` business. Its K1 volumes are small (the median is often 10), so almost all service keywords would be head terms. Round 10 evidence (2026-12-07): an HVAC contractor in Denver had a median of 10 and 26 clusters with the sign. For a local business, the page-type sign (directories, national chains) shows the hard keywords.

The page-type sign also stops the better target position of an update (see the table). Better text alone does not move the page up for such a keyword. Examples from round 8 (2026-12-07):
- "online survey platforms" (CPC USD 76) for the survey landing page of a form builder. The top 10 were software lists and large brands.
- "culotte menstruelle" for a small category of a soap shop. The top 10 were specialist brands.

`cluster.mjs` applies the head-term sign (not with `--local`). It applies the page-type sign when you give the domains of the other page type with `--other-type-domains`. A domain list cannot find all page types. Specialist sellers, tool lists on vendor blogs and definition pages are on many different domains. So `seo-content-plan` checks the top 10 of each plan item by hand ("Page type of the top 10" in its candidates file).

### Primary keyword

A cluster or a plan item has one primary keyword. It is the keyword that the page targets in the title, the H1 and the brief. Select it in this sequence (Miracle SEO rule):
1. Use only keywords of the cluster that match the page type of the item: no page-type sign for that page.
2. Of these, use the keyword with the highest `est_value`. The value uses the target position above, so a keyword where the site ranks, or can rank, comes first.
3. If all keywords of the cluster have a page-type sign, use the keyword with the best own rank. Say in the plan report that the cluster is hard for this page type.

The keyword with the most volume is not always the primary keyword. Tested in round 8 (2026-12-07): "free forms" (40,500 searches) had a top 10 of other form tools and legal form sites. The landing page ranked 8 for "online form builder" (9,900 searches) in the same cluster. "online form builder" is the correct primary keyword.

Use the newest rank: `site_rank` in `serp-queue.csv`, else `current_rank` in `keywords.csv`, else `own_rank` in `gaps.csv`. The live SERP is newer than the Labs data. If the Labs rank is 1 to 10 and the clean SERP of the keyword does not show the site, the Labs rank is old. Ignore it. A Labs rank 11 to 20 is outside the SERP top 10, so it stays. `cluster.mjs` uses this rule. The chance table in `seo-content-plan` uses the same positions.

### Value of one visit

- Most businesses: `cpc`. It shows how much advertisers pay for one click. It is a sign of commercial value.
- A `local` business: if K1 gives no local `cpc` for a keyword, use the national `cpc` of the keyword (Labs or K1 for the country). The CPC is a price for one click and does not change much by town. The volume stays local.
- A high `cpc` does not make a keyword valuable when the site cannot match its top 10. The target position (page-type sign) sets the click rate. Do not raise it because of the `cpc`.
- An informational keyword (`intent: informational`): use the lower of its `cpc` and the median `cpc` of the site's offer keywords (Miracle SEO rule). Offer keywords are the active rows of `keywords.csv` about an offer (filter 6). Their intent is `commercial` or `transactional`, and their `cpc` is above 0. If fewer than 5 such rows exist, keep the `cpc`. Advertisers often pay for an informational term because of another meaning or for brand reach, not for a sale. Round 10 evidence (2026-12-07): a testimonial software site had "appreciate your business" (CPC USD 181) and "testimonial" (CPC USD 13, a dictionary top 10). They put note-writing and definition posts above the offer pages. This rule is for all business types except `publisher`, which does not use `cpc`.
- If `cpc` is still 0 or empty, use 0.05 for informational keywords and 0.5 for other keywords.
- A `publisher` earns from page views and affiliate links, not from ad clicks. It never uses `cpc`. All its values use one scale:
  - Keywords with `intent: informational` or `navigational`: `rpm ÷ 1,000`. `rpm` is the page RPM from `business.md` (earnings for 1,000 page views, not for 1,000 sessions), converted to USD.
  - Keywords with `intent: commercial` or `transactional`, when `conversion_goals` has `affiliate_click`: `(rpm + affiliate_rpm) ÷ 1,000`. `affiliate_rpm` is the affiliate earnings for 1,000 page views. If it is empty, use the value of `rpm` and say in the report that this is a default.
  - If `rpm` is empty, use USD 10 for the United States, Canada, the United Kingdom, Ireland, Australia, New Zealand and western and northern Europe. Use USD 3 for other markets. These are Miracle SEO defaults, not market data. Say in the report that you used a default.

  Example (round 6 test data of 2026-12-05): with the CPC scale, one update of a review publisher showed USD 7,194. This was 18 times the site's search value from page views. With `rpm` 30 and the default `affiliate_rpm`, it shows USD 164.
- A keyword can have 2 meanings, and the CPC can come from the other meaning (for example a finance term with the same word). Look at the top 10 titles. If most results are about a different meaning, remove the keyword.
- If `business.md` has `average_order_value`, do not change the formula. The report can show it next to the value.

### Cluster and item values

- A cluster: the sum of the values of its keywords, for each of the 3 values.
- A joined plan item: the source with the highest `added_value`. Do not add the values. Exception: sources of different markets for the same page. Their searches are different, so add the values of the markets.
- A page that loses traffic (decay): the lost visits × the value of one visit of the page. This is the `added_value` of the update, because the work can bring these visits back. Without Search Console, the lost visits are `metrics.organic.etv × loss` of L8. The value of one visit is the same as for keywords: `estimated_paid_traffic_cost ÷ etv` of the page for most businesses; for a `publisher`, the rule above. A review, comparison, "best" list or deals page counts as commercial. Other pages count as informational. So decay items and keyword items use one scale.

### Value cap

No cluster, gap or plan item can show more than the current search value of the full site:
1. Use `metrics.organic.estimated_paid_traffic_cost` of the site in the primary market (recipe L2, or the primary row of L1).
2. For a `publisher`, use the scale of its keyword values: `metrics.organic.etv × (rpm + affiliate_rpm × share) ÷ 1,000`. `share` is the commercial share of the site's search visits. Use the ranking keywords (`current_rank` 1 to 20 in `keywords.csv`). Divide the sum of `search_volume × click rate` (the rate of the rank now) of the commercial and transactional keywords by the same sum of all these keywords. Without `affiliate_click`, `share` is 0. If `keywords.csv` does not exist yet, use `share` 1 and say so. Example: etv 13,192, `rpm` 30, `affiliate_rpm` 30, `share` 0.6 give USD 633.
3. If the value is 0 or missing, use 10 × the sum of `current_value` of the site's ranking keywords (`current_rank` not empty).

Each market has its own cap. For an item of 2 markets, add the caps.

Keep the calculated value in the CSV files. Use the lower of `added_value` and the cap in the score. Reports show only this value, or "more than <cap>" for a higher value. Do not show the value multiplied by the chance or by other parts of the score. Add one note: "This value is more than the estimated value of all search visits of the site now. It is a large but uncertain opportunity."

Example (round 4 tests): an update of one blog list had a value of USD 1,139,151 with the old flat click rate. The site had USD 105,932 for all its search visits. The report now shows "more than USD 105,932".

### Currency

Labs and Google Ads give `cpc` in USD (DataForSEO documentation, checked on 2026-12-04). Keep USD in all CSV files. Reports show the user's currency next to USD (rule 5 of the workspace contract). Never guess a rate. Get it in this sequence:
1. The rate that the user gave.
2. A rate with a date of the last 7 days from a web search.
3. The reference rate of a named central bank (for example the European Central Bank, the Bank of England or the US Federal Reserve). Write the name of the bank and the date of the search.
4. If you find no rate, show USD only and say why.

## Main problem

The severity of an issue does not show what stops the business. First find the main problem. It is the main reason why the site does not get the result that the owner wants. The result is in `conversion_goals` of `business.md`, for example calls, sales or sign-ups. `seo-report` puts it first in the 5 actions, and the cycle report of `seo` starts with it.

Check the signs in this sequence. The first sign that is true is the main problem. The sequence and the thresholds are Miracle SEO rules.

| # | Sign (data) | Main problem | Actions from | Basis |
|---|---|---|---|---|
| 1 | A `blocker` issue with `category: indexation` or `crawl`, or `brand_serp_missing-site` | Google cannot crawl, index or show the site | these issues | google + miracle |
| 2 | Local business: of the keywords with `local_pack` in `serp_features` for which the site ranks 1 to 10 in the organic results, the site is in the local pack (`pack_rank` not empty) for fewer than 1 in 4. Or the site is in the top 3 at fewer than 1 in 4 grid points for the main keyword (`local-grid.csv`). | The business is visible in the organic results but not in the map results | the review and profile issues of `seo-local` (review count and speed, categories, address, NAP) | practice + miracle |
| 3 | Speed: the field LCP on phones is more than 4.0 s (poor) for the home page or a main template, or a lab LCP is more than 10 s on the home page or a template of product, category, service or (publisher) article pages. And the slow pages are important for search (see "Share of the slow pages" below) | Pages load too slowly, mostly on phones | the `performance` issues | google + miracle |
| 4 | Traffic loss: `etv` of L2 is 30% or more below the newest earlier report, or the plan has 3 or more decay items | The site loses search visits | the decay items, and the cause if an issue shows it | miracle |
| 5 | Wrong visitors: of the estimated visits of the site's ranking keywords, less than 1 in 3 come from keywords about the offers (relevance 1). Count the visits as in "Wrong visitors" below | The site gets visits that do not become customers (for example students, readers in other countries, other meanings, searches for other companies) | the plan items for offer keywords. If half or more of the wrong visits land in one folder (for example user pages), first the issue of that folder (`page_group_quality-<folder-slug>` of `seo-audit`) | miracle |
| 6 | Offers without a page: clusters that name an offer have `page_status: missing`, and they have 15% or more of the `est_value` in `keyword-map.csv` | The site has no page for searches that lead to a sale | the `new` items of the plan | miracle |
| 7 | Page 2: keywords with the newest rank 4 to 20 ("Primary keyword" below) have 50% or more of the `current_value` of the site's ranking keywords | Pages rank, but just below the positions that get most clicks | the quick-win updates of the plan | miracle |
| 8 | Links: the `seo-links` result (less than 30 days old) gives the site a `rank` less than half of the competitor average, and the plan has updates of pages that rank 11 to 30 | Other sites link much more to the competitors | the link prospects of `seo-links` | practice + miracle |

Rules:
- Give the main problem 1 or 2 actions. They come first in the 5 actions, also when their issues are `medium` or `low`.
- Say in one or two sentences why it is first, with the numbers of the sign. Example: "Your site is in the first 3 organic results for 43 of 100 searches, but in the map results for 0 of 78. Google says that the number of reviews and the rating are part of local ranking, so reviews and the profile come first."
- If no sign is true, say that no single problem stops the site. Then sort the actions by severity.
- If the data of a sign is missing (for example no SERP run, no speed test), skip the sign. Say which signs you could not check.
- Say the share or the count of the sign in the report, also for sign 3 and sign 5.
- Before you use sign 4, read "Clicks fall, but the rank does not" and "Google updates" below.

### Clicks fall, but the rank does not

Clicks can fall because Google shows more AI Overviews and other blocks. The page did not get worse. In the DataForSEO study, position 1 on desktops lost more than half of its click rate in one year. Check this when Search Console is connected (Miracle SEO rule):
1. Compare the clicks, the impressions and the average position of the same 2 periods. Do it for phones and desktops apart.
2. It is a click loss, not a rank loss, when both are true:
   - The average position is less than 1 position worse.
   - The impressions fell by less than 10%.
3. Then do not call it a traffic loss of the page (sign 4), and do not make a decay item.
4. Tell the user in plain words: "Your pages keep their positions, but fewer searchers click." Give the share of the keywords with an AI Overview.
5. Useful work for such pages: a clear title and description, facts and examples that only the business has, and keywords near the sale. Do not rewrite a good page only because the clicks fell.

### Google updates

A Google core update or spam update can change the ranks. Google asks you to wait before you compare (Google):
1. Read the dates of the updates on the Google Search Status Dashboard: `https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history`.
2. If an update runs now, or ended less than 1 full week ago, do not explain a change of ranks or clicks yet. Write the changes, and say that the data are not stable.
3. Else compare a week after the end of the update with a week before its start.
4. A small drop (for example from position 2 to 4) needs no large change. For a large drop (for example from 4 to 29), check the site against Google's questions about helpful content.
5. A sudden drop on the days of a spam update: look at the spam policies and at the Manual actions report first (common practice).
6. Do not make fast changes only because an update ran. Google says that better results can take months.

### Share of the slow pages (sign 3)

A slow template is the main problem only when its pages bring a noticeable part of the search visits or offers (Miracle SEO rule). Find the page type of each slow page (home page, product, category, service, post). Then calculate 2 shares of that page type:
1. Visits: the `metrics.organic.etv` of its pages in L8 (pages with the most organic traffic), divided by the `etv` of all L8 pages. With Search Console, use the clicks of the last 3 months.
2. Offers: use the clusters in `keyword-map.csv` that name an offer. Divide the `est_value` of those with a `target_url` of this page type by the `est_value` of all of them.

Sign 3 is true when one share is 25% or more. Else the slow pages are an action of `high` severity, not the main problem. Say both shares in the report. Round 10 evidence (2026-12-07): a hamper shop had a lab LCP of 22 to 24 s on product pages. The product pages had approximately 10% of the search visits, and the category pages had 73%. Speed hurt the sales, but it did not stop the search visibility.

### Wrong visitors (sign 5)

Count the visits in this sequence (Miracle SEO rule):
1. Take all keywords for which the site ranks 1 to 20. Use all rows of the cached L4 responses of the site (`ranked_keywords`, before the filters). Or use the Search Console queries of the last 3 months. A `local` business uses the rows of `keywords.csv` with a local volume. Do not drop a keyword because the filters or the keyword limit removed it. `rejected` and `not_processed` rows are real visits too.
2. Count each search one time. Join the forms of one search as in filter 1 ("Google Ads group" below).
3. Remove the brand terms of the user's own business. Brand searchers already know the business.
4. For each keyword, the estimated visits are `search_volume` × the click rate of its rank (see "Click rate"). With Search Console, use the clicks.
5. The offer share is the visits of the keywords about an offer (relevance 1), divided by the visits of all keywords.

Sign 5 is true when the offer share is less than 1 in 3. Say in the report the share and the 3 keywords with the most wrong visits, with their pages. Round 10 evidence (2026-12-07): a testimonial software site had an offer share of 78% with the active keywords only. With all ranking keywords without the brand, it was 12%. The wrong visits came from customer pages on the main host. They ranked for the names of other companies ("fiveable", 18,100 searches, rank 6).

## Season

Some keywords have a peak month, for example gifts before Christmas, garden products in spring or tax software before the tax date. The season rules are Miracle SEO rules.

- Data: `monthly_searches` of the keyword: `keyword_info` (L10), `keyword_data.keyword_info` (L4, L5) or the K1 response. A response can have more than 12 months (see "Monthly searches" in `labs.md`). Sort the entries by year and month, and use the newest 12 only.
- Months without data: a month with 0 is "no data", not a value, when the keyword has searches in other months. A keyword without `search_volume` has no data in all months. Leave these months out of the median and the peak test. If 3 or more of the newest 12 months have no data, write no `peak_months`. Tested on 2026-12-18 with Labs (L10) in the United Kingdom: "private dentist" had 5,400 searches but 0 in each month from 2024-01 to 2025-10.
- Peak month: a month of these 12 with 2 times or more their median, and 30% or more of their highest month. A keyword can have more than one peak month. The main peak is the highest month. Round 10 evidence (2026-12-07): "easter hamper" had 320 searches in December and a median of approximately 115, but 22,200 in March. Without the 30% part, December was a peak, and the plan put the Easter update in December.
- No season: a keyword with more than 4 peak months has no season. Write no `peak_months`.
- Falling trend: when 24 or more months exist, compare each of the newest 3 months with the same month one year before. If all 3 are lower by half or more, the keyword falls. A month without data in one of the 2 years gives no comparison. Then say "no data for the trend". This is a trend, not a season: write no `peak_months`, and say "falling" in the report. With fewer than 24 months, say "no data for the trend". Round 10 evidence (2026-12-07): "facebook reviews widget" had peaks in November to March only because the searches fell from 210 to 50. The plan put a false season item first.
- `seo-keywords` writes the peak months of each kept keyword to `peak_months` in `keywords.csv` (workspace contract). Then the other skills need no cache and no new call.

A month is a season of the site when one of these is true:
1. The keywords with this month in `peak_months` have 20% or more of the `search_volume` of the active keywords.
2. It is the peak month of the primary keyword of a cluster that names an offer or a product category of the site.
3. An online shop: gift keywords on topic for the shop have this peak month. Gift keywords contain "gift", "gift set", "gift box" or the same words in the market language. Round 8 evidence (2026-12-07): a soap shop had a gift category and 22 "coffret savon" keywords. Its plan of 7 December had no gift item.

The season is near when its month is one of the next 2 months. Then:
- `seo-content-plan` puts one season item first in the current month (see "Season" in its scoring file). The item must have an `est_value` above 0 and relevance 1.
- Before the item becomes first, check that the business offers it: a page, a product, a service or a feature on the site. If you do not find it, ask the user. Round 10 evidence (2026-12-07): a season item asked for a Facebook reviews widget page, but the import page of the product did not name Facebook.
- `seo-content-plan` and `seo-report` say it in the first lines of the report: the month, the number of keywords and their searches in that month.

The season is late when its month is the current month. Page work is then mostly too late for this peak (practice + Miracle SEO rule). Google must crawl the changed page again, and the searchers buy now. Then:
- Say in the report that the peak is now and that page work is late for it.
- Recommend only quick changes for this month. Examples: titles and descriptions of the season pages, last order dates, the product feed (Merchant Center), and home page links to the season pages. These go to `seo-fix` or to the local tasks, not to the plan.
- Plan the page work for the next peak of that season, normally in the next year. Use the normal rule: 1 to 2 months before the peak, else the backlog with the peak month.
- Check the next seasons of the site in the next 3 months. A near season gets the first item of the current month.

If no keyword has `peak_months` and no cache has `monthly_searches`, `seo-content-plan` sends L10 (see its scoring file). If there is still no data, say in the report that the season was not checked.

## Filters

Remove a keyword when one of these is true. The filters are Miracle SEO rules for a clean keyword list, not Google rules.

1. It is a duplicate. Compare in lower case. Keep one row of each group of duplicates (sequence below). These are also duplicates:
   - The same words in a different order, or with or without a hyphen or a space. Examples: "slip on shoes" and "slip-on shoes", "da hun pao" and "dahunpao".
   - Other forms of the same word: singular and plural, or grammatical cases in languages with word endings (Ukrainian "матча", "матчу", "матче"; German "Zeiterfassung", "Zeiterfassungen").
   - The same words with and without accents or other diacritics ("almería" and "almeria", "łańcuch" and "lancuch").
   - Two official names of one place in two languages of the country ("alicante" and "alacant", "san sebastián" and "donostia", "castellón" and "castelló").
   - A Google Ads group: rows that are forms of one search. Google Ads gives such forms the same `search_volume` and `cpc`. But the same numbers alone never make a group: Labs also gives the same numbers to different searches. Round 10 evidence (2026-12-07): "letterbox gifts" (an offer of the shop) and "cheese hamper" both had 9,900 searches and CPC 1.57. The old rule removed "letterbox gifts". Rows are one group only when both conditions are true:
     1. The same numbers: the same `search_volume` and the same `cpc` (not empty). When the rows have monthly data, also the same value in each month of `monthly_searches`.
     2. Forms of one search: one of the 2 cases below is true.
     - The words are the same when you ignore these: the word order, singular and plural and other word forms, and a town or region name. Also stop words ("for", "the", "in", "with", "to" and the same words in the market language), and "near me" and its forms ("nearest ... to me"). Short forms and spellings of the same word count as the same word ("xmas" and "christmas", "vet" and "veterinarian"). Different words with the same meaning are not the same word ("gift" and "hamper"). Examples: "cast iron skillet" and "skillet cast iron"; "vet near me" and "nearest veterinarian to me".
     - The rows have the same `keyword_properties.core_keyword` from Labs, or one keyword is the `core_keyword` of the other. `core_keyword` is the main keyword of a group from the synonym clustering of DataForSEO. It is `null` when Labs found no synonym (documentation of `keyword_suggestions`, checked on 2026-12-07). L5 and L10 give it for many keywords. L4 rows often have none, and AI mode leaves out an empty value. So a missing `core_keyword` does not show that 2 rows differ. You can send L10 for rows with the same numbers and other words to read it. The value `keyword_metrics` in `synonym_clustering_algorithm` (tested in L5 and L10 on 2026-12-07) means that Labs grouped them by the numbers. Such a link counts when condition 1 is true with the monthly values. Without monthly data, the 2 keywords must also have one main word in common. Tested on 2026-12-07 (L10, United States): "heating and cooling near me" has the `core_keyword` "hvac near me" with `keyword_metrics`, and the same 12 monthly values. It is one group.
   Rows with different words and the same numbers stay separate rows. `cluster.mjs` counts the rows of one group in one cluster one time. The full rule and the test evidence are in "Google Ads groups" of the seeds and filters file of `seo-keywords`. A `local` business: do this filter again after K1, with the local values and the same 2 conditions. K1 has no `core_keyword`. Read it with L10 for the national market, or let the words decide. Tested in round 6 on 2026-12-05: 4 near-me forms of "vet near me" had 140 searches and CPC 4.47 in one county.
   For each group of duplicates, keep one form in this sequence:
   1. The form with the highest volume.
   2. If the volume is the same (always true in a Google Ads group): the form for which the site ranks best. Use the newest rank: `site_rank` in `serp-queue.csv`, else `current_rank` (Labs or Search Console). It is the form that Google connects with the site.
   3. The form that is a seed term or an offer name.
   4. The form from the most sources (site, competitors, suggestions).
   5. The shortest form. Example: "project management software", not "project tracking software" (same volume 201,000).

   Always copy the best `current_rank` of the group and its `current_url` to the kept row. Then the quick-win rules see it. Write the other rows of the group to `keywords.csv` with `status: rejected`. The `note` is `same Google Ads group` for a Google Ads group, else `duplicate of <kept keyword>` (workspace contract). Then `seo-competitors` and a later run do not add them again as gaps or items. Round 8 evidence (2026-12-07): the old sequence kept "electrician spokane" (no rank). It removed "electricians spokane washington" (rank 4) and "spokane electrician" (rank 8) of the same group. The quick-win group lost them.
2. It is in a language that people in the market do not use for this search. See "Language" below.
3. It contains the brand name of a competitor or of a different company, for any intent. Check the brand in the Latin script and in the local script ("lovare" and "ловаре"). These exceptions stay in the list:
   - Comparison terms ("alternative", "vs", "versus", "compare", or the same words in the market language) when the business can make a comparison page. Mark them `intent: commercial`. A comparison term names a competitor, a product of another company or the user's own brand. Two common words ("rota vs roster", "lease vs buy") are not a comparison term.
   - Integration terms (`<partner> <offer>`, for example "personio zeiterfassung") when the site has an integration page for that partner. These are not competitor brand terms. A product name of the partner itself is not an integration term ("quickbooks workforce time tracking app").
   - Platform terms: the name of a search engine, marketplace or platform with the user's product type ("google maps api", "amazon product api"). Keep them when the site has a page for that platform.
   - Brands in `partner_brands` of `business.md`: the brands that a shop sells. For a publisher, the brands that it writes about or its affiliate partners. Keep their brand, product and model keywords ("sram gx eagle" for a bike shop that sells SRAM). If `partner_brands` is empty, read the list from the brand pages of the shop (for example a brand sitemap). Confirm the list with the user.
   - For a `publisher` (also affiliate and deal sites): brands of shops, products and services that the site writes about ("farmfoods vouchers", "is swagbucks legit"). Remove such a keyword only when all of these are true:
     - The intent is navigational.
     - The site does not rank in the top 20.
     - The site has no page about the brand. Check the sitemap slugs.

     Always remove the brand names of rival publishers in `competitors`. Exception: keep "<product or topic> <rival publisher>" ("blue diamond cookware consumer reports") when the site ranks 1 to 10 for it. Readers use the name of a known review source as a quality word.
   - A shop with more than 20 brands: keep a brand keyword outside `partner_brands` when the site has a product or brand page of that brand. Signs: `current_url`, a sitemap slug with the brand, or a Shopify brand page `/collections/vendors?q=<brand>`.
   - If a brand is a common word (for example "On"), remove only the phrases with the brand and its product lines ("on cloud", "on running"). Do not remove all keywords that contain the word.

   Filter 3 removes only competitor brands and companies that are not related to the business. A brand that is not in `business.md` can also be a company brand. Sign: the first organic result in `serp-queue.csv` is the home page of a domain whose name contains the keyword. Remove such a keyword when no exception above applies.
4. It is for a product or service that the business does not sell. Compare with `offers` in `business.md`. For a publisher, compare with its topics and the main sections of its menu. A broad business has many products, for example an API platform, a marketplace or a multi-brand shop. For it, compare also with the product categories of the site (the product folders of the sitemap, or the menu). Do not remove keywords for adjacent products at once. Ask the user one time if the business sells them.
5. `search_volume` is less than 10, and the source is not `gsc`. In a small market or a local niche, this can remove most keywords. Then the skill tells you how to get more rows.
6. It does not name an offer, a use case of an offer, or a problem that an offer solves (`offers` in `business.md`). If you are not sure, ask the user. Crossword and puzzle searches are never on topic. Signs in English: "crossword", "clue", "letters". German: "kreuzworträtsel", "rätsel", "buchstaben". French: "mots croisés", "mots fléchés". Spanish: "crucigrama". Use the same words in the market language.
7. The keyword names a town or region where the business has no location and no service area. This is true for `local` businesses and for online shops: a town keyword asks for a shop in that town. Examples: "physio wokingham" for a clinic in Kendal, "części rowerowe łódź" for an online shop in Katowice. Keep a town keyword only when the business serves that town. A place that is part of a product name or a protected origin is not a town keyword (Rioja, Parma, Mallorca, Champagne, Jerez). Keep it.

Keep brand terms of the user's own business. Mark them with `intent: navigational`.

### Keywords that always stay

The keyword limit of `seo-keywords` (150 by default) sorts by `added_value`. Some keywords stay first, also below the value cut, because the value does not show their importance. Each group has a quota, a maximum share of the limit. The groups and the quotas are Miracle SEO rules.

| Sequence | Group | Quota for a limit of 150 | Share of the limit |
|---|---|---|---|
| 1 | Quick wins: keywords for which the site ranks 4 to 20 | 50 | 1/3 |
| 2 | Brand + topic terms of the user's own business ("<brand> pricing", "<brand> login") | 10 | 1/15 |
| 3 | Comparison terms (filter 3) that have volume | 20 | 2/15 |
| 4 | Integration and platform terms (filter 3) | 15 | 1/10 |
| 5 | A `local` business: local keywords (a town, a region, a postal code or "near me") with a local volume | 60 | 2/5 |
| 6 | Brand and product terms of `partner_brands`, and of brands that a publisher writes about | 30 | 1/5 |
| 7 | Core terms: rows with `source: labs_core` that are not brand terms (from the customer words of the Miracle Core files) | 10 | 1/15 |
| 8 | Won keywords: the site ranks 1 to 3. They show the pages to protect, and the live check can find a lower rank | 15 | 1/10 |

1. Fill the groups in the sequence of the table. Inside a group, sort by `est_value`, and in group 8 by `current_value`. In group 6, take the term with the highest volume of each brand first. In group 7, take the best row of each Core seed term first. Then take the second best of each term, up to 3 rows of each term. Then take the other Core rows by value.
2. A keyword in 2 groups counts once, in the first group.
3. Stop a group at its quota. The keywords above the quota join the value sort of step 4.
4. Fill the rest of the limit with all other keywords, by `added_value`. Unused quota goes to this step.
5. The brand name of the user and its spellings always stay. They do not count toward a quota.
6. A local keyword with an empty local volume is not in group 5. It joins the value sort with value 0.
7. Tell the user how many keywords of each group did not get a place.

For another limit, multiply the share by the limit and round down. Example: for 100, the quotas are 33, 6, 13, 10, 40, 20, 6 and 10.

### Rejected keywords

When the user says that a keyword is not about the business, set `status: rejected` in `keywords.csv`. Do not delete the row. Each later skill skips rejected keywords and their word forms: competitor gaps, the content plan and monitoring. A new run of `seo-keywords` keeps the status.

### Language

Do not use the flag `keyword_properties.is_another_language` alone. It is often wrong for brand names, short terms and technical terms. Examples: "google map api" was flagged as Spanish in a US market; Ukrainian "чай" was flagged as Russian. English product and technical terms are normal in many markets, for example "running shoes" in Germany. Keep them.

Use the letters of the keyword. Some letters exist in only one language of a pair. Examples:

| Pair | Only in the first language | Only in the second language |
|---|---|---|
| Ukrainian, Russian | `і ї є ґ` | `ы э ъ ё` |
| German, English | `ä ö ü ß` | — |
| Polish; Czech or Slovak | `ą ć ę ł ń ś ź ż` | `á é í ú ý č š ž ď ť ň ě ř ů ľ ĺ ŕ ô ä` |
| Spanish; Catalan | `ñ` | `à è ò ç l·l` |

A keyword without such letters can be in both languages. Keep it in the primary market. `ó` is in Polish, Czech, Slovak, Spanish and Catalan. Do not use it as a sign.

Place names and proper names in a co-official language of the country are normal searches in the primary market. Examples: Catalan, Galician and Basque names in Spain ("glòries", "vilanova i la geltrú"). Keep them. The same is true for each country with more than one official language.

Many people type keywords without diacritics ("siodelko" for "siodełko", "cordoba" for "córdoba"). Join these forms with filter 1. Do not remove them as a different language.

Bilingual markets: the Labs data of each language has keywords of the other language. Examples: Ukraine (uk, ru), Belgium (nl, fr), Switzerland (de, fr), Canada (en, fr).
1. Give each keyword the language of its letters.
2. If `markets` in `business.md` has the other language for the same `location_code`, write the keyword with that `language_code`.
3. If no such market is in `business.md`, ask the user: "Do you want pages for the <language> searches too?" If not, remove the keywords. List their count in the report.

If you are not sure, keep the keyword. Filter 6 removes the keywords that are not on topic.
