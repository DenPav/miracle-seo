# Report content

## The 5 most important actions

Make one list from the open issues, the local tasks and the content plan. The list always has 5 actions when 5 or more exist.

First find the main problem with "Main problem" in [keyword methods](_shared/methods.md). Then fill the list in this sequence:

1. The 1 or 2 actions of the main problem, also when their issues are `medium` or `low`. Write the reason in the summary (see "Summary" below).
2. All other `blocker` issues.
3. The season item, when the season is near ("Season" in [keyword methods](_shared/methods.md)) and the plan has an item for it. Say the peak month in the action, for example "before the December peak". When the season is late (the peak is the current month), the action is the quick changes for the season pages, not page work.
4. Severe site-wide problems with `high` severity. They come before page rows, because they affect many pages. Examples: a site-wide or `-all` row of `crawl` or `performance`. Broken product or category URLs. A largest contentful paint of more than 10 s on a template. A redirect to an error page by browser language.
5. For a local business (`business_types` has `local`): one local action, when the main problem has no local action. Take the local issue (`category: local`) with the highest severity of the location with the most reviews. If it has none, take the local issue with the highest severity of any location. Unanswered low ratings and wrong profile links are good local actions.
6. Then the other `high` issues, by `est_value`.
7. Then the plan items for the current month with status `planned`, `briefed`, `drafted` or `approved`, by `priority`. Then the plan items of the next month.
8. If the list has fewer than 5 actions, add `medium` issues by severity of the effect, then by `est_value`.
9. Stop at 5.

Severity of the effect: a problem that stops pages from loading, from indexing or from selling is more important than a missing text field. A missing meta description, a long title or missing alt text never comes before a severe problem. This is true also when its row is `high` because of a priority page.

Join issues of the same page and the same fix into one action. Skip an issue with the same `check` and the same fix as an action that is already in the list. Example: a slow template on 2 pages is one action.

Do not compare the `est_value` of an issue with the value of a plan item. They use different methods.

One issue has one owner. A plan item and an `seo-fix` change for the same page and the same field are one action. Do not show both.

Write each action as one sentence with a verb: "Redirect HTTP to HTTPS on all pages." Add the value if it exists. For a plan item, use the estimated added search value (`added_value`). If it is empty or missing, calculate it ("Estimated search value" in methods). Do not show `est_value` in its place. For an issue, use the estimated search value. Use the wording and the value cap in "Estimated search value" in [keyword methods](_shared/methods.md): show a value above the cap as "more than <cap>". Exceptions:
- Do not show the value of a plan item from a `page_type` gap. It is the competitor's traffic value, not a value for the site.
- Do not show the value of a site-wide or template issue on the home page, for example image alt text or render-blocking files. The home page value is the brand traffic, not the effect of the fix.
- If you do not show a value, show the monthly searches and the current rank, for example "201,000 searches a month, rank 11".

## Summary

Write 3 to 6 sentences in `{{summary_text}}`:
1. The main problem and why it is first, with the numbers of its sign. For speed, give the share of the search visits and of the offers of the slow page type. For wrong visitors, give the offer share. If no sign is true, say that no single problem stops the site.
2. The season, when it is near: the month, the number of keywords with this peak and their searches in that month. When the peak is the current month (late), say that page work is late for this peak. Give the quick changes for this week and the month when the work for the next peak starts ("Season" in [keyword methods](_shared/methods.md)). If the season was not checked (no `monthly_searches` data), say so in the method section.
3. The largest change since the last report, if an earlier report exists. When clicks fell but the positions did not, say it with "Clicks fall, but the rank does not" in [keyword methods](_shared/methods.md). When a Google update ran in the period, follow "Google updates" there.

## Advice that the data cannot show

Add a short list "Also check" after the 5 actions, with 4 items or fewer. Each item says what the owner gets and the first step. These items are not in the 5 actions.

| When | Advice | Basis |
|---|---|---|
| `own_data` has no `gsc` | Connect Google Search Console. Without it, the report has no real clicks and search queries, no indexing status of the pages and no messages from Google about spam or security issues. All visit numbers are estimates. First step: add the site in Search Console and verify it (the CMS guide or the domain host can help). Then run the cycle again with `gsc`. | google |
| `own_data` has `gsc` | Check that the site is included in the Search generative AI features in Search Console. A site that is not included cannot show in AI Overviews and AI Mode. The owner decides. If the business has a YouTube, Instagram, TikTok or X channel, it can be added to Search Console too. | google |
| `business_types` has `publisher`, and the site has the news type or regular readers | The Favorites button of Google: readers can mark the site as a favorite for Top Stories and AI features. It works only for a domain or a subdomain, not for a folder. | google |
| `business_types` has `ecommerce` | Google Merchant Center free listings: with a product data feed in Merchant Center, products can show at no cost on Google Search, in the Shopping tab and in Google Images. Use `merchant_center` in `business.md`. Add the advice only when it is `no` or `unknown`. If the field is empty, ask the user one time: "Do you send your products to Google Merchant Center?" Save the answer. Products in `popular_products` or other shopping blocks of `serp_features` show that Google shows products for the keywords: name the number of such keywords. | google |
| `business_types` has `ecommerce` and `merchant_center` is `yes` | Check the product data that Google can show. Fetch 2 product pages with many searches (from `keyword-map.csv` or L8), and read their `Product` structured data (JSON-LD or microdata). Check that `offers` has `price`, `priceCurrency` and `availability`. Google recommends `shippingDetails` and `hasMerchantReturnPolicy` in `offers` for merchant listings. Settings in Merchant Center or in Search Console come before the markup, and a store-wide policy can be in `Organization` markup. So when the 2 fields are missing, ask the owner: "Are your shipping costs and return policy set in Merchant Center?" If not, the first step is to add them there, or in the markup. Name the number of keywords with `popular_products`. Round 10 evidence (2026-12-07): a hamper shop with a feed had no shipping and return data in its markup, and 126 of 150 keywords showed product blocks. | google |
| An open `nap_citation_mismatch-<location-id>`, `hours_claim_conflict-<location-id>` or `conflicting_claims-<fact>` issue that is not in the 5 actions | Name the 2 values that differ and where each one is. Ask the owner which value is true. | practice |

Paid ads are not in this report. The SERP data can show ads or Local Services Ads for the main keywords. Then add one sentence: Miracle Paid Search (see the README of the suite) is the product for paid search. Do not give paid-ads advice.

## Health cards

One card for each severity with the number of open issues. One card with the number of pages in the last crawl.

Use the `real pages` line of the audit report (canonical pages with status 200) when it exists. Crawled copies (parameters, `/path` and `/path/`, product copies inside collections) are not pages.

If pages were not checked, the audit report gives `pages not checked`: the unique sitemap URLs that the crawl did not fetch. `seo-audit` counts them with the list comparison of "Pages not checked" in [On-Page recipes](_shared/dataforseo/onpage.md). It is never negative. Then write the card as "500 real pages of approximately 628". Take the total from the sitemap URL count in the audit report, not from `pages_in_queue`: it can be 0 after the crawl stops. Add one sentence to the method section: the pages that were not crawled were not checked. If the audit report names a proxy (`proxy: <name>, origin <host>`), say in the method section that a proxy serves the site.

## Visibility cards

From recipe L2: estimated monthly visits (`etv`), ranked keywords (`count`), keywords in the top 3 (`pos_1` + `pos_2_3`), keywords in positions 4 to 10. If an earlier report exists, show the change with an arrow and the classes `up` or `down`.

Add the rank changes from `seo/rank-history.csv` if monitoring ran.

L2 counts all subdomains of the domain. If the domain has subdomains that are not in `subdomains` of `business.md`, the numbers can be much higher than the main site. Then show the main-host keyword count next to them: `total_count` of the cached L4 call with the main-host filter from `seo-keywords`. Add one sentence: "Labs domain data include all subdomains."

## Local results

Add this section only when `business_types` has `local` and `seo/local-grid.csv` or a `reports/*-local.md` file exists.

1. One card for each location, 10 or fewer. Show the Google rating, the number of reviews and the number of open local issues. Also show the share of grid points in the top 3 for the main keyword.
2. For the location with the most reviews, show one grid for each grid keyword (3 or fewer), as a table with an `<h3>` title. Put them in `{{local_grids}}`, each as `<h3>keyword</h3><div class="scroll"><table class="grid"><tbody>rows</tbody></table></div>`. One cell for each grid point: the rank, "–" for `not_ranked`, and "∅" for `no_results`. Use the class `up` for ranks 1 to 3 and `down` for `not_ranked`.
3. Count the `no_results` points apart from the points without the business. Do not count them as lost ranks.
4. Add the profile and NAP findings (name, address, phone) from the newest local report in 3 sentences or fewer.
5. If `maps_spam_listings-<location-id>` is open, name the suspected listings in one sentence. Say that the competitor medians do not count them. The owner can report them with the "Business Redressal Complaint Form" of Google Business Profile.

## Content plan table

Columns: month, action, page or topic, primary keyword, monthly searches, rank now, estimated added search value (`added_value`), effort. Only the 3 months of the plan. With 2 or more markets, add a column "market" and show the value of each market. Write the backlog size in one sentence.

Add one sentence under the table, in the user's language: "The values of the items do not add up to an income. The site will not get all these positions at the same time."

`content-plan.csv` has no effort column. Take the effort from the action: `update` and `redirect` are low, `merge` is medium, `new` is high. For a comparison item with a low value, write "near the decision; low search volume" next to the value.

## Speed data

Core Web Vitals are field data: LCP, INP and CLS of real Chrome users, at the 75th percentile, for phones and desktops apart. Google uses field data. A Lighthouse test is lab data from one load. Lab data does not replace field data. Total blocking time (TBT) is a lab signal for INP. It is not a Core Web Vital.

- If an issue `evidence` starts with `field (Search Console)`, show the value as field data from the Search Console Core Web Vitals report.
- Else, write "lab test only" next to each speed value. Do not call a lab value a Core Web Vital result.
- Do not ask the user for a CrUX API key. Do not store keys.

## AI Overviews and other sites

Add this section when `serp_features` has data for 30 or more active keywords (Miracle SEO rule).

Template fields: `{{ai_head}}` and `{{ai_rows}}` (intent, keywords, share with an AI Overview, share in the study), `{{ai_text}}`, and `{{other_sites}}` (one `<li>` for each page). Remove the `<ul>` when no page is named.

1. Give the share of keywords with `ai_overview`, and the share for each intent. Divide by the active keywords with data in `serp_features`. Say "at least", because some AI Overviews load late.
2. Compare it with the row of the intent in [search benchmarks](_shared/search-benchmarks.md). Name the source and say that it is for the United States.
3. Say in one sentence what it means: an AI Overview takes clicks from all normal results, so the same position brings fewer visits. The estimated values include this effect.
4. With Search Console, use the Generative AI performance report: clicks, impressions and CTR of the pages in AI Overviews and AI Mode. Also use the impression share of the query groups in the Insights report, if it shows them. The report can be missing when the site has few impressions or is not included in the AI features.
5. Read "Other sites in the results" in the newest `reports/*-competitors.md`. Name up to 3 pages, for example on Reddit or YouTube, with their action. These are tasks for the owner outside the site.
6. Add one sentence: Google results and the answers of ChatGPT, Gemini, Claude or Perplexity are different. Miracle GEO measures the AI answers.

## AI Overview gaps

Do this when `gaps.csv` has open `serp_feature` gaps with `ai_overview` in the `gap_id`. Add these sentences in the user's language: Google says that AI Overviews and AI Mode use its normal Search systems. No special markup or AI text file (for example `llms.txt`) is necessary. The page must be indexed and must allow a snippet. The fix is a better page for the keyword.

## Issues table

Columns: severity (with the class of the severity), check, page, evidence, fix. Show the open issues. If there are more than 100, show the first 100 and refer to the CSV file.

Write the `fix` text and the explanation in `evidence` in the language of the user. Keep measured values, URLs and API field names as they are.

## Money values

DataForSEO values are in USD. If `currency` in `business.md` is USD or empty, show USD.

Else:
1. Get the exchange rate in the sequence of "Currency" in [keyword methods](_shared/methods.md). First the user's rate, then a dated rate of the last 7 days, then the rate of a named central bank. Do not guess a rate. Use one rate for the full report.
2. Show each value in the user's currency first, with "approximately" in the user's language. Add the USD value in brackets. Example: "approximately £790 (USD 1,000)".
3. Write the rate, its source and its date in the method section, with one sentence: "Search data give values in US dollars."
4. If you cannot find a rate, show USD only and say why.
5. Show a value below 1 unit of the currency as "less than 1", for example "less than £1". Do not show cents of an estimate.

The CSV files keep USD.

## Search data warning

Look at the newest run in `seo/serp-queue.csv`. Add a warning to the summary and to the method section when one of these is true:
- Rows have `status: failed` because the results looked like spam (poisoned results).
- More than half of the `done` rows have fewer than 8 URLs in `top_urls`.

The warning says: the Google results of this run look wrong, so ranks, page groups and targets can be wrong. Recommend a new SERP run in `seo-keywords`. Do not put actions that come only from these results in the 5 actions.

## Method and limits

Write 3 to 5 short sentences:
- The data sources: DataForSEO (with the date of the data) and Search Console, if connected.
- The estimated search value: the sentence from "Estimated search value" in [keyword methods](_shared/methods.md). It is an estimate for sorting, not income or a forecast. For a publisher, give the page RPM and the affiliate RPM, and say which one is a default.
- Speed: say which data type the report shows. See "Speed data" above.
- Ranks: a rank from a SERP check is from one location and one device. Real users can see different results.
- Basis: the scores, the severities and the thresholds are Miracle SEO rules for sorting (see "Basis of rules" in [keyword methods](_shared/methods.md)). Do not call them Google rules. No one can guarantee a ranking.
- The crawl page limit, if the crawl stopped at it.
- The checks that this version does not do. Read the limits in the audit report.

## Labels and fixed text

Write all text in the language of the user: labels, report title, logo alt text, table headers, units and card text. The template has no fixed English text, only field names.

Examples of labels in English: "Summary", "Site health", "Search visibility", "Local results", "Content plan", "Issues", "Method and limits".

Format numbers and dates for the language. Examples: English "1,234.5" and "4 December 2026"; German "1.234,5" and "04.12.2026"; Ukrainian "1 234,5" and "04.12.2026".

In Markdown tables, write a joined `source` with " + ", not with `|`.
