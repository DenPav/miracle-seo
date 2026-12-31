# Scoring

`score = min(added_value, value cap) × relevance × chance ÷ effort`

The score is a Miracle SEO rule for sorting. All numbers in this file (values, relevance, chance, effort, profile multipliers, reserved slots and plan size) are Miracle SEO rules, not Google rules. See "Basis of rules" in [keyword methods](_shared/methods.md).

## Estimated value

All values use one scale: the estimated search value in USD for each month. The model, the click rates, the value of one visit and the value cap are in "Estimated search value" in [keyword methods](_shared/methods.md). The score uses `added_value`: what the work can add. Write `est_value` and `added_value` in USD in `content-plan.csv`. Keep a value above the cap in the file, but use the cap in the score.

For a `publisher`, a page value from L8 uses page views, not ad cost. In the table below, use `metrics.organic.etv × the value of one visit` in place of `estimated_paid_traffic_cost`. The value of one visit is the publisher rule in [keyword methods](_shared/methods.md).

| Item source | `added_value` |
|---|---|
| Cluster, `keyword` gap, `quick_win`, `serp_feature` | `added_value` of the source row. If the row has none, calculate it from the rank |
| Update of a page at rank 1 to 3 with an open issue, a merge, a SERP feature or a near season, when the `added_value` of the cluster is 0 | 0.1 × `current_value` of the cluster: the work protects the visits. Without such a reason, do not plan the update |
| Decay, with Search Console | clicks lost in 3 months ÷ 3 × the value of one visit of the page (`estimated_paid_traffic_cost ÷ etv` of the page from L8, as in "Cluster and item values" of methods.md; publisher: the publisher rule) |
| Decay, without Search Console | the decay value in [decay](decay.md) |
| Local issue (location page, profile, reviews) | 0.1 × the value of the location's clusters in `keyword-map.csv` |
| Issue only (no other source for the page) | 0.1 × `estimated_paid_traffic_cost` of the page from L8. Empty if the page is not in L8. A `local` business: 0.1 × the sum of `est_value` of the clusters in `keyword-map.csv` with this page as `target_url` (local volume). Empty if no cluster has the page. Never use L8 for a local business: L8 is national and can include other businesses with the same name. |
| `page_type` gap | 0.1 × the competitor value of the gap, but not more than the highest `added_value` in `keyword-map.csv` |
| `prune` | 0. Prune items are not scored. They are in a separate list. |

A `page_type` gap has the competitor's traffic value. It can be 1,000 times more than a cluster value. The rule above puts it on the same scale. Do not show the value of a `page_type` item in reports.

`est_value` of an item is the `est_value` of its source row. If the source has no `est_value` (decay, issue, local issue), write the `added_value` in both columns.

For a joined item, use the source with the highest `added_value`. Do not add the values, except for sources of different markets ("Two or more markets" in [candidates](candidates.md)).

If a value is empty, use the lowest value of the other items in the plan. Say this in the report.

## Recalculate after the page check

The page check of [candidates](candidates.md) can change a `new` item to `update`, or find that a target URL is dead. Then calculate `est_value` and `added_value` again with the rules of [keyword methods](_shared/methods.md):
- A page exists that does not rank: the keywords without a rank get the click rate of positions 11 to 20.
- A `new` item with a sign of a hard keyword (methods, "Click rate"): positions 11 to 20.
- An update for a keyword with a page-type sign: the page keeps its position group, so `added_value` is 0 for ranks 1 to 20. Look for another primary keyword of the cluster.
- The primary keyword changed ("Primary keyword of the item" in [candidates](candidates.md)): use the value of the new primary keyword and its cluster.
- Another page type in the top 10 ("Page type of the top 10" in [candidates](candidates.md)): positions 11 to 20 and the lower chance.
- The target changed to the category page ("Category target" in [candidates](candidates.md)): use the rank of the category page.
- An informational keyword: use the lower of its `cpc` and the median `cpc` of the offer keywords ("Value of one visit" in methods). Do this also when `keyword-map.csv` used the full `cpc`.

Do not keep the values of `keyword-map.csv` when the item changed. Write the new values to `content-plan.csv`. Tested in round 6 (2026-12-05): 7 clusters with a page found by the page check kept their `new` value, 4 times too high.

## Relevance

Multiply the score by the relevance:

| Situation | Relevance |
|---|---|
| The item is about an offer in `business.md`. For a publisher, `offers` are the main topics, and each main section of the site menu is also a topic. | 1 |
| The item is about a related topic | 0.5 |
| Local business: the keyword has no town, region or "near me" (in the market language), no `local_pack` in `serp_features`, and its volume is not a local K1 volume | 0.5 |
| The business does not sell it, or (publisher) it is outside its topics | 0 |

For a publisher, a keyword with the brand of a shop, product or service that the site writes about is relevant. Example: "supermarket vouchers" on a money-saving blog.

Show the items with relevance 0 to the user as rejected candidates. Do not put them in the plan.

## Site strength

A new or weak site has less chance with new pages. Find the site strength from data that you already have. Do not make a new call for it.

1. If a `seo-links` result is less than 30 days old, use the backlink `rank` of the site and the competitors from its cache (`cache/backlinks-summary/`). The site is weak when its `rank` is less than half of the competitor average.
2. Else, use `etv` of the site (L1 or L2) and `full_domain_metrics.organic.etv` of the competitors (L3) from the cache. The site is weak when its `etv` is less than 10% of the competitor median.
3. If no data exists, the site is not weak. Say this in the report.

If the site is weak, multiply the chance of `new` items and of updates of pages that rank below 20 by 0.5. A weak site wins first with updates of pages that rank 4 to 20.

## Chance

The target position gives the click rate of `est_value` (see [keyword methods](_shared/methods.md)). The chance is the probability that the page gets to that position.

| Situation | Target position | Chance |
|---|---|---|
| Update, the page ranks 1 to 3 | the rank now | 0.6 (the update protects the visits; the value is 0.1 × `current_value`) |
| Update, the page ranks 4 to 6 | 3 | 0.5 |
| Update, the page ranks 7 to 10 | 3 | 0.3 |
| Update, the page ranks 11 to 15 | 4 to 10 | 0.5 |
| Update, the page ranks 16 to 20 | 4 to 10 | 0.3 |
| Update, the page ranks 4 to 20, and a page-type sign (methods, "Click rate") | the group of the rank now | 0.1 |
| Update, the page ranks 21 or lower, or does not rank | 11 to 20 | 0.3 |
| Update, the page ranks 21 or lower, or does not rank, and a sign of a hard keyword (methods, "Click rate") | 11 to 20 | 0.1 |
| Update from a content issue | the rank of the page | 0.6 |
| Update for a SERP feature, the page is in the top 10 | the rank of the page | 0.5 |
| Decay update | — (the value is from the page) | 0.6 |
| New page, `keyword_difficulty` 0 to 30, no sign of a hard keyword | 4 to 10 | 0.5 |
| New page with a sign of a hard keyword (methods, "Click rate") | 11 to 20 | 0.2 |
| New page, difficulty 31 to 60 | 11 to 20 | 0.3 |
| New page, difficulty more than 60 | 11 to 20 | 0.1 |
| New page, difficulty empty | 11 to 20 | 0.3 |
| New page type from a `page_type` gap | — | 0.3 |
| Merge or redirect | the best rank of the pages | 0.7 |

A page near its target position has a higher chance than a page far from it.

**New pages against another page type.** Count the page types in the top 10 of each `new` item. If 6 or more are another page type, do not put the item in the 3-month plan (Miracle SEO rule). A very high volume can hide the low chance in the score. Look for a longer keyword of the cluster without this sign, and use it as the primary keyword. If there is none, put the item in the backlog and write the reason. Then take the next candidate and do the same check, until the slots are full.

The same rule applies to an `update` when the page ranks 21 or lower, or does not rank. Better text alone does not bring such a page into these results. A page that ranks 4 to 20 stays: Google already shows this page type.

Evidence of the live test on 2026-12-31: a small review site got new pages for "microwave" and "refrigerator". Shops had 9 and 8 of the top 10 results.

Use the rank of the primary keyword. If an item matches 2 rows, use the lower chance when one row has a sign of a hard keyword. Else use the higher chance.

Tested in round 8 (2026-12-07): the first item of a soap shop plan was "culotte menstruelle" (49,500 searches). Its top 10 were 10 specialist brands, and the shop had 3 products in the category. With chance 0.3, it came before updates of pages that ranked 5 and 6 for the core products.

## Effort

| Action | Effort |
|---|---|
| `update` | 1 |
| `redirect` | 1 |
| `merge` | 2 |
| `new`, with an existing layout | 3 |
| `new`, page type without a layout (for `seo-pages`) | 5 |
| `prune` | 1 |

## Profile rules

After the score, apply the rules of each business-type profile. The multipliers are Miracle SEO rules:
- E-commerce: multiply the score of category and product items by 1.5.
- B2B and SaaS: multiply the score of comparison, alternative, integration and feature pages by 1.5. Comparison keywords have low volume but are near the decision. The value does not show this.
- Publisher: multiply the score of decay updates and merges by 1.5.
- Local: multiply the score of location pages and service + town pages by 1.5. Plan a service + town page only for a town with real local content (see `seo-pages`). Examples: the team or the office that serves the town, jobs done there, local reviews, local prices or local rules. Else plan one "areas we serve" page that lists the towns. Google calls many town pages that send users to one page doorway abuse. Do not plan bulk pages that differ only by the town name.
- App: multiply the score of feature, use-case and comparison pages by 1.5.

Write the final score in the report. Set `priority` 1 for the highest score. If 2 items have the same score, put the item with the higher `added_value` (without the cap) first.

## Reserved monthly slots

Some item types are important, but their value is low. Reserve a slot for them in each month of the 3-month plan before the plan size limits. Rules:
- All sites, current month only: one season item, when the season is near ("Season" below). It is the first item of the month. A late season (the peak is the current month) gets no slot.
- All sites: one quick win (an update of a page that ranks 4 to 20), when such candidates exist.
- B2B and SaaS (`b2b_saas`): one comparison or alternative item, when such candidates exist (from clusters or from gaps).
- Local (`local`): one item for a location page, when a location page has an open issue or a cluster.

Procedure:
1. After the score, find the best 3 candidates of each rule (one for each month). Keep them outside the plan size limits.
2. Put the reserved items in their months first. One item can fill 2 rules, for example a quick win of a comparison page.
3. Fill the other slots of each month by score.
4. A rule never moves out an item of another rule. If a month has fewer slots than rules, use the rules in turn. Example: month 1 gets the quick win, month 2 the next rule.

## Season

The season rules are in "Season" in [keyword methods](_shared/methods.md). Find the peak months of each candidate in this sequence:
1. `peak_months` of the primary keyword and of the cluster keywords in `keywords.csv`.
2. `monthly_searches` of the primary keyword in the cached responses: `keyword_info` (L10), `keyword_data.keyword_info` (L4, L5), or K1.
3. If neither has data, send recipe L10 for the primary keywords of the candidates, in one call. In full mode, `monthly_searches` is a list of `year`, `month` and `search_volume` (documentation, checked on 2026-12-06). In AI mode, it is a list of pairs such as `"2025-12": 201000` (tested on 2026-12-06). The list can have more than 12 months.

Find the peak months with "Season" in [keyword methods](_shared/methods.md). Use the newest 12 months only. A peak has 2 times the median or more, and 30% or more of the highest month. More than 4 peak months, or a falling trend, is no season. Write the next peak month of the item to `peak_month` in `content-plan.csv`. Use the main peak (the highest month) to place the item.
1. Put a seasonal item in the month 1 to 2 months before its peak, also when its score is lower. It takes the slot of the last item of that month that no reserved rule needs.
2. If the peak is in the next month, put the item in the current month.
3. If the peak is in the current month, the page work is late for this peak. Do not put the item first. Write the quick changes of "Season" in methods in the report. Plan the item 1 to 2 months before the next peak of the keyword, normally in the backlog with `peak_month`.
4. If the peak is more than 3 months away, look at the searches in the rest of the year:
   - The median month has 30% or more of the searches of the peak month: people search all year. The item keeps its place by score. Write the peak month in the report.
   - The median month has less than 30%: the keyword needs its season. Put the item in the backlog with `peak_month`.
   Evidence of the live test on 2026-12-31: a kitchen review site had a November peak for most product keywords. The old rule moved 18 of the 40 best items to the backlog, also an update of a page at rank 10.

When the season of the site is near (methods, "Season"), the season item is the first item of the current month. Select the item with the highest score of the season keywords. Use an update of the page for the season (for example a gift category), else a `new` item after the page check. Add it also when the value cut or the plan size limits would drop it. Its `est_value` must be above 0, and its relevance must be 1. Before it becomes first, check on the site that the business offers it. Look for a page, a product, a service or a feature (for example in the import list of a software tool). If you do not find it, ask the user in the plan question. Write the season in the first lines of the plan report: the month, the number of keywords and their searches in that month.

When the season of the site is late (the peak is the current month), say it in the first lines of the plan report. Say that page work is late for this peak. Give the quick changes for this week and the month when the work for the next peak starts. Round 10 evidence (2026-12-07): on 7 December, a hamper shop plan put a "cheese hamper" update first. The last order date was 22 December, so the update came too late. The next peaks of the shop (Valentine's Day, Mother's Day, Easter) got no early item.

Tested on 2026-12-06 (L10, AI mode): "panettone" in Germany had 201,000 searches in December and a median of approximately 18,000.

## Plan size

A long list does not help a small team or a small site. Keep only the best candidates. The reserved candidates of "Reserved monthly slots" stay outside these limits:
- Backlog: keep the best candidates by score. The number is 3 × the indexable pages in the crawl, minimum 15, maximum 100.
- New items: on a site with fewer than 30 pages, at most half of the items in the 3-month plan are `new`. Use more `new` items only when there are not enough other items.

Write the number of dropped candidates in the report. They come back in the next run if they are still good.
