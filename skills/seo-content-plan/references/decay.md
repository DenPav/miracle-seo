# Decay

A page decays when it loses traffic over time. Updating it is often faster than writing a new page.

## Pages to skip

Do not mark these pages, with or without Search Console:
- A page that was updated in the last 90 days (Miracle SEO rule). Use the date on the page (`article:modified_time`) or `lastmod` in the sitemap.
- A page that changes its content by design: its title has "this week", "today", a day or a month in the market language. Examples: "4 December", "December offers". A year alone, for example "(2026)", is not a sign. Guides add the year when they are updated. Add a new year to a title only after a real update of the content. Google says that a new date without a significant change does not help.
- The home page, and category, tag and hub pages. They lose brand and head terms for other reasons. Decay items are articles, products and service pages.
- A seasonal page out of season, for example a Christmas, Black Friday or summer page. Mark it only in the 2 months before its season.

## With Search Console

1. Get the clicks of each page for the last 3 full months and for the 3 months before.
2. A page decays when both are true (Miracle SEO thresholds):
   - It lost 30% or more of its clicks.
   - It lost 50 clicks or more.
   Then check that it is not only a click loss: "Clicks fall, but the rank does not" in [keyword methods](_shared/methods.md). A page that keeps its position and its impressions does not decay. Do not mark it. Write these pages as a separate list in the report.
3. If a Google core update or spam update ran in the period, read "Google updates" in [keyword methods](_shared/methods.md) first. Compare only complete weeks before and after it.
   If the keywords of the page have a `monthly_searches` pattern with the same drop, the drop is seasonal. Do not mark the page.
4. Make an `update` item with `source: decay`. Write the two click numbers in the report.

## Without Search Console

First read "Google updates" in [keyword methods](_shared/methods.md). If an update runs now, or ended less than 1 full week ago, make no decay items. Write the pages in the report as "check again after the update". If an update ended in the last 8 weeks, make the items, but say that the update can be the reason (Miracle SEO rule).

1. Send recipe L8 for the site with the main-host filter, `"order_by": ["metrics.organic.etv,desc"]`, `"historical_serp_mode": "all"` and `limit: 30` (approximately 27 KB). The decay rule needs only the pages with the most traffic. Or use a cached result of L8 with the same filter and order that is less than 30 days old. 100 rows are approximately 90 KB and came inline in Claude Code (tested on 2026-12-05), so do not send `limit: 100`.
2. For each page, calculate from `metrics.organic`:
   - `loss = (is_down + is_lost) / (count + is_lost)`
   - `gain = (is_up + is_new) / (count + is_lost)`
   
   In `all` mode, `count` does not include the lost keywords. Tested on 2026-12-04: `count` was the sum of the `pos_*` fields.
3. A page is a decay candidate when all of these are true (Miracle SEO thresholds):
   - `loss` is 0.3 or more.
   - `loss` is more than `gain`.
   - `etv` is 50 or more. On a site with a total `etv` of less than 500, use 10.
4. Calculate the decay value: the lost visits × the value of one visit (see "Cluster and item values" in [keyword methods](_shared/methods.md)). It is in USD.
   - Most businesses: `metrics.organic.estimated_paid_traffic_cost × loss`.
   - A `publisher`: `metrics.organic.etv × loss × the value of one visit` of the publisher rule. Use `(rpm + affiliate_rpm) ÷ 1,000` for a review, comparison, "best" list or deals page when the site has `affiliate_click`. Use `rpm ÷ 1,000` for other pages.

   The decay value and the keyword values then use one scale.
5. Sort the candidates by the decay value, highest first. Keep the first 5, or `items_per_month` if it is more than 5 (Miracle SEO rule). On a site that changes much, the rule can mark most pages. A long list without an order does not help.
6. Make an `update` item with `source: decay`. Say in the report that this is a sign from ranking changes, not real click data.
