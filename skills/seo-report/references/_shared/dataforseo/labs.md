<!-- Generated from shared/dataforseo/labs.md of the Miracle project. Do not edit this copy. -->

# DataForSEO Labs recipes (Google)

All paths start with `/v3/dataforseo_labs/google/`. All recipes use `live` mode and `POST` with one task. Read `basics.md` first.

Tested on 2026-11-24. Parameters and fields checked against the documentation on 2026-11-25.

| ID | Recipe | Use it for |
|---|---|---|
| L1 | Find the markets of a domain | Setup: language and location |
| L2 | Domain overview in one market | Setup, report: size and trend |
| L3 | Find organic competitors | Setup, competitors |
| L4 | Keywords that a domain ranks for | Keywords, competitors, report |
| L5 | New keywords from seed terms | Keywords |
| L6 | Search intent | Keywords |
| L7 | Keyword difficulty | Keywords |
| L8 | Pages with the most organic traffic | Keywords, audit, content plan |
| L9 | Keyword gap with a competitor | Competitors, content plan |
| L10 | Metrics for a list of keywords | Keywords, content plan |
| L11 | Keywords with an AI Overview citation or featured snippet | Competitors |
| L12 | Domains that rank for a list of keywords | Setup, competitors: when L3 fails |
| L13 | Subdomains of a domain | Setup: subdomain list |
| K1 | Google Ads search volume in a city or region (Keywords Data API, not Labs) | Keywords: local volume |

## L1. Find the markets of a domain

`domain_rank_overview/live`. Do not send a location or a language. The response has one item for each market.

```json
[{ "target": "example.com", "limit": 1000 }]
```

The response is sorted by `location_code`, not by traffic. Always get all rows (`limit: 1000`). With the default limit of 100, a site with more than 100 markets can lose its main market (tested on 2026-12-04). One row is approximately 0.5 KB, so 114 rows are approximately 58 KB (tested on 2026-12-04). The response often comes inline (76 rows, approximately 35 KB, inline in Claude Code on 2026-12-05). Read only the 5 fields below. If your tool saved the response to a file, read the rows with `jq`.

Keep: `location_code`, `language_code`, `metrics.organic.etv`, `metrics.organic.count`, `metrics.organic.estimated_paid_traffic_cost`.

Procedure:
1. Sort the items by `metrics.organic.etv`, highest first.
2. Select the first item as the primary market. Check it with one L4 call for that market: `limit: 3` and `order_by: ["ranked_serp_element.serp_item.etv,desc"]`. One keyword can have more than half of the market `etv`. One page can have it too: add the rows with the same `relative_url`. Then show the keyword and its page to the user. Show the markets also by `metrics.organic.count` and `estimated_paid_traffic_cost`. Ask the user to confirm the primary market (Miracle SEO rule). Tested on 2026-12-18: for a French software site, one blog post on "whatsapp web" had 285,712 of the 347,389 `etv` in Italy (82%). Italy came first in L1, but France was the home market.
3. A market passes when it has 10% or more of the primary `etv` and 300 or more ranked keywords (`metrics.organic.count`). Show 5 markets or fewer. Show `estimated_paid_traffic_cost` next to `etv`: a market with much traffic but a low paid-traffic value can be less important than a market with less traffic.
4. Add a passing market in a different language only if the site has pages in that language. Signs: an `hreflang` link, a language folder or subdomain, or `<html lang>` of that language. A language without pages is not a market. Tell the user its share of `etv`. Tested on 2026-12-04: a US cookware shop without Spanish pages had 40% of its US `etv` in US Spanish. The cause was brand and product names that are the same in both languages. Also check a language with a large `etv` share but few keywords: send L4 for it with `limit: 5`, ordered by `etv`. The top keywords can be the brand name as a common word of that language. Then it is not a market, also when the site has pages in that language. Tested on 2026-12-17: an app named "Planta" had 6,084 `etv` from 77 keywords in US Spanish. "Planta" is the Spanish word for "plant".
5. A market in another country with the primary language uses the same pages. Examples: the US and India for a UK site in English, Mexico for a site in Spain. Show these markets in a separate list, also when they are below the limits of step 3. Show the share of the primary `etv`, `metrics.organic.count` and `estimated_paid_traffic_cost` of each. Show up to 3, with the most `etv` first. Do not hide them. Add one only if the user asks. Tested on 2026-12-05: a UK site had 2,043 keywords in US English and 1,497 in the UK. The US had only 8.8% of the UK `etv`. The spelling or the words can be different (es-ES and es-MX, pt-PT and pt-BR, en-GB and en-US). Then tell the user that the pages use the `spelling` of `brand-voice.md`. Offer a separate keyword run for that market only on request.
6. Keep each market that the user named in the questionnaire, also when it is below these limits. Mark it `primary: false` and tell the user its share of `etv`. Only the primary market gets keyword and SERP work in a cycle.
7. If the primary market has fewer than 300 keywords, the site is small. Then show each market with 30% or more of the primary `etv` and 20 or more ranked keywords to the user, and ask. Use the language rule of step 4.
8. If no item comes back, the domain is new or very small. Ask the user for the main country and language.

Cost: a fixed part for the call and a part for each market (row).

## L2. Domain overview in one market

`domain_rank_overview/live`

```json
[{ "target": "example.com", "location_code": 2840, "language_code": "en" }]
```

Keep from `metrics.organic`: `etv` (estimated monthly visits), `count` (ranked keywords), `pos_1`, `pos_2_3`, `pos_4_10`, `pos_11_20`, `is_new`, `is_up`, `is_down`, `is_lost`, `estimated_paid_traffic_cost`.

For paid search, keep `metrics.paid.count` (paid keywords) and `metrics.paid.etv`. AI mode can hide the `paid` block when it is 0; full mode returned `count: 0` (tested on 2026-12-15).

## L3. Find organic competitors

`competitors_domain/live`

```json
[{
  "target": "example.com",
  "location_code": 2840,
  "language_code": "en",
  "exclude_top_domains": true,
  "exclude_domains": ["example.com", "<items from platform-domains.md>"],
  "max_rank_group": 20,
  "filters": [["intersections", ">", 10]],
  "order_by": ["intersections,desc"],
  "limit": 20
}]
```

Keep: `domain`, `intersections`, `avg_position`, `metrics.organic.etv`, `full_domain_metrics.organic.etv`.

20 rows are approximately 45 to 60 KB in AI mode (tested on 2026-12-04). They came inline in Claude Code (2026-12-05). Use `limit: 10`. Get rows 11 to 20 with `offset: 10` when you need them. Use `limit: 20` only if your tool saved an L3 response to a file in this run.

`exclude_domains` compares the full host. A domain in the list does not remove its `www.` host. Tested on 2026-12-05: with `gov.uk` in `exclude_domains`, the result had `www.gov.uk`. Put both forms of each domain in the list (`gov.uk` and `www.gov.uk`). The field accepts up to 1,000 domains.

L3 counts the keywords of all subdomains of `target`. If a subdomain that is not part of the project has most of the keywords (L13), the list can show the competitors of that subdomain. Tested on 2026-12-04: on a site whose `llm.` subdomain had most of the keywords, the real competitors of the main product were not in L3. Then also use recipe L12 with the keywords of the main offers.

`intersections` is the number of keywords that the domain shares with the target. `metrics.organic` has the data of these shared keywords only. Neither value is the size of the competitor. Use `full_domain_metrics` for the size. The documentation lists `intersections` as a filter field (tested on 2026-12-04).

Procedure:
1. Use the filter `["intersections", ">", 10]` for a site with 200 or more ranked keywords (L1 or L2 `count`). For a smaller site, use `["intersections", ">=", 2]`. With `> 10`, a site with 22 keywords got no rows (tested on 2026-12-04).
2. Remove the target domain if it is still in the list.
3. Remove domains that are not business competitors. Use `platform-domains.md`. These are marketplaces, social networks, directories, government and law-text sites, unions and chambers, law firms and the user's integration partners. Remove media too, except for a `publisher`. A user can keep a domain that is on the list.
4. Look at the remaining domains. L3 does not give good competitors in these cases:
   - No rows, or only directories, media or sites of other brands with the same name. This is normal for a small site.
   - Most domains are shops that sell the user's brand, or other sites of the user (for example country domains). The overlap then comes from brand keywords.
   - A local business: most domains are directories or national chains. Or they are businesses in other towns with the same name or the same town word. Tested on 2026-12-05 for a vet clinic in Hudson, New York. 6 of the first 7 rows were vet clinics in other places with the name Hudson. Open the home page or the contact page of each domain and read the address. Keep only the businesses with an address in the service area. Remove the others, also when they have the same name and the same offers.
5. In these cases, send recipe L12 with 10 to 20 non-brand keywords of the offers. For a local business, also show the first 3 other places of recipe M3 (`local.md`) for the main service in the town. Mark them `source: maps`.
6. Show the first 5 to 10 domains to the user. Ask the user to remove or add domains. If the data gives no useful domain, ask the user for the product competitors.
7. Write the result to `context/business.md`, field `competitors`.

## L4. Keywords that a domain ranks for

`ranked_keywords/live`

```json
[{
  "target": "example.com",
  "location_code": 2840,
  "language_code": "en",
  "ignore_synonyms": true,
  "filters": [["keyword_data.keyword_info.search_volume", ">", 10]],
  "order_by": ["ranked_serp_element.serp_item.etv,desc"],
  "limit": 100
}]
```

To get the keywords of one page, use the page URL in `target` with `https://`. Without `https://` or `www.`, the endpoint returns the data for the full domain.

A competitor can be a section of a large domain, for example Wirecutter (`nytimes.com/wirecutter/`). Then `competitors` in `business.md` has the domain and `path`. Send the domain in `target` and add a path filter. It keeps only the rows whose URL is in the section:

```json
["ranked_serp_element.serp_item.relative_url", "like", "/wirecutter/%"]
```

Tested on 2026-12-05: L4 for nytimes.com with this filter returned only Wirecutter rows. Without it, 3 of 100 rows were on the topic of a kitchen review site.

The result includes all subdomains of `target`, for example `docs.` or `app.`. On some sites, most rows are on subdomains, and you pay for each row. For the user's site, always add the main-host filter. It keeps the main host, the `www.` host and the subdomains in `subdomains` of `business.md`:

```json
["ranked_serp_element.serp_item.domain", "in", ["example.com", "www.example.com"]]
```

Join it to the other filters with `"and"`. `serp_item.domain` is the host of the ranking URL. Tested on 2026-12-04: dataforseo.com had 662 main-host rows instead of 4,427. For a competitor, the filter is optional.

Brand filter. The keywords of a well-known brand fill the first rows: its brand name, its product lines and its other products. The intent filter does not remove them, because Labs often marks them as informational or transactional. Remove them with `not_like` conditions on `keyword_data.keyword`:

```json
["keyword_data.keyword", "not_like", "%cloud%"], "and", ["keyword_data.keyword", "not_like", "%on running%"]
```

- Add one condition for each brand name and each main product-line name. The total limit is 8 conditions, so keep the other filters short.
- Ask the user for the product-line names of well-known competitors (for example On: "cloud").
- If a brand name is a common word (for example "On", "Push", "Next"), do not filter the single word. Filter the brand phrases, for example `%on running%`, `%on cloud%`.
- Write the brand in each script that the market uses, for example `%lovare%` and `%ловаре%`.
- Add the common misspelling of a brand (for example `%carway%` for Caraway). For a brand of two words, also add the brand with deal words: `%<brand> coupon%`, `%<brand> discount%`, or the words of the market language.
- The first word of a two-word brand can be a common word (for example "Centrum" of "Centrum Rowerowe"). The phrase filter does not remove this single word. Remove the keyword that is only this word with `["keyword_data.keyword", "<>", "centrum"]`, or remove it after the call.
- After the call, remove the navigational rows of the competitor. Their `ranked_serp_element.serp_item.url` is its home page, its support or status subdomain, or its app (for example "is teamwork down", "teamwork login"). The text filter misses these rows.
- For the user's own site, use the filter only for pages 2 and 3. Use it when more than half of the first page are brand keywords.

Tested on 2026-12-04: L4 for on.com with `not_like` "%cloud%" gave 30,320 rows instead of 37,407, and the first rows were "running shoes" and "hoodies". The `not_like` operator works in L4, L9 and L11.

One row is approximately 3.8 KB in AI mode.

Fields with the value 0 or `false` can be missing in AI mode (see `basics.md`). A row without `keyword_difficulty` has the value 0, which means "no data". Write an empty cell.

Map the fields to `keywords.csv`:

| CSV column | Response field |
|---|---|
| keyword | `keyword_data.keyword` |
| search_volume | `keyword_data.keyword_info.search_volume` |
| cpc | `keyword_data.keyword_info.cpc` |
| competition | `keyword_data.keyword_info.competition` |
| keyword_difficulty | `keyword_data.keyword_properties.keyword_difficulty` |
| intent | `keyword_data.search_intent_info.main_intent` |
| serp_features | `ranked_serp_element.serp_item_types` |
| current_rank | `ranked_serp_element.serp_item.rank_group` |
| current_url | `ranked_serp_element.serp_item.url` |

`current_rank` and `current_url` are the values of the `target`. Write them to `keywords.csv` only when the target is the user's site. For a competitor target, leave them empty.

Monthly searches (season). `keyword_data.keyword_info.monthly_searches` has the searches of each month. The documentation says "as available for the past twelve months" (checked on 2026-12-07). But a response can have many more months. Tested on 2026-12-07: L10 in full mode gave 92 months (March 2019 to October 2026) for "testimonial widget", newest first. In round 10, it gave 96 months (November 2018 to October 2026) for 50 of 50 keywords. The newest month was October 2026, not November. L4 (AI mode) and L5 (full mode) gave exactly 12 months (tested on 2026-12-07). So only L10 gives the 24 months for the trend check. In full mode it is a list of `year`, `month` and `search_volume`. In AI mode it is an object with pairs such as `"2026-01": 450000` (measured on 2026-12-04 in L4 and L5 responses). Do these steps:
1. Sort the entries by year and month. Do not trust the order of the response.
1a. Find the months without data. The history can have gaps: a month with 0 when the keyword has searches in other months. Tested on 2026-12-18 (L10, United Kingdom, full history): "private dentist" had 5,400 searches but 0 in each month from 2024-01 to 2025-10. "dental implants" and "teeth whitening" had no gap. A keyword without `search_volume` can have 0 in all months. Read these months as "no data", not as 0 ("Season" in `methods.md`).
2. Use the newest 12 entries for the peak months. Keep the newest 24 entries for the trend check.
3. Apply the peak, "no season" and "falling trend" rules of "Season" in `methods.md`.
4. For each kept keyword, write `peak_months` to `keywords.csv` (workspace contract): the peak months (1 to 12), separated by `|`. Leave it empty when no month is a peak, when the keyword has no season, or when it falls.

The season rule of `seo-content-plan` needs it, also when no cache keeps the response. L5, L10 (`keyword_info.monthly_searches`) and K1 (`monthly_searches`) have the same data (documentation, checked on 2026-12-07). Read it with the same script or `jq` that reads the other fields. Example for a full-mode L10 file: `jq '.tasks[0].result[0].items[] | [.keyword, ([.keyword_info.monthly_searches[] | [.year, .month, .search_volume]] | sort | .[-24:])]'`.

Useful extra fields:
- `ranked_serp_element.serp_item.etv`: estimated visits from this keyword.
- `ranked_serp_element.serp_item.rank_changes`: `is_new`, `is_up`, `is_down`, `previous_rank_absolute`.
- `keyword_data.keyword_properties.is_another_language`: `true` means the keyword is in a different language. The flag can be wrong for brand names and short technical terms. Use the filter rule in `seo-keywords`, not the flag alone.

Variants:
- Lost keywords: add `"historical_serp_mode": "lost"`.
- Positions 4 to 20 (quick wins): add `["ranked_serp_element.serp_item.rank_group", ">=", 4], "and", ["ranked_serp_element.serp_item.rank_group", "<=", 20]` to the filters.

## L5. New keywords from seed terms

Use `keyword_suggestions/live` first. It returns keywords that contain the seed term, so the results stay on topic. One seed in each call. The default sort is by search volume.

```json
[{
  "keyword": "trail running shoes",
  "location_code": 2840,
  "language_code": "en",
  "ignore_synonyms": true,
  "filters": [["keyword_info.search_volume", ">", 10]],
  "limit": 50
}]
```

Use a short generic term, not a brand name or a model name. A long or rare seed returns few rows. In a small niche, `limit: 50` returns 3 to 25 rows (17 to 40 KB), and the response comes inline. Tested on 2026-12-05 in a UK B2B niche.

`keyword_ideas/live` is the second option. It uses the product and service categories of the seed keywords, so it can find keywords without the seed words. It can also return a different topic: in a test, the seeds "serp api" and "backlinks api" returned only JavaScript terms. Check the first 20 rows before you keep them.

```json
[{
  "keywords": ["seed one", "seed two"],
  "location_code": 2840,
  "language_code": "en",
  "filters": [["keyword_info.search_volume", ">", 20]],
  "limit": 100
}]
```

Keep the default sort. It sorts by relevance. If you sort by search volume, broad terms that are not on topic come first.

Map: `keyword`, `keyword_info.search_volume`, `keyword_info.cpc`, `keyword_info.competition`, `keyword_properties.keyword_difficulty`, `search_intent_info.main_intent`, and `peak_months` from `keyword_info.monthly_searches` (see "Monthly searches" in L4).

Size and rows. Use `limit: 50` for `keyword_suggestions`: a seed needs enough rows for good clusters. One row is approximately 1.4 to 1.6 KB in AI mode (tested on 2026-12-04). A response with `limit: 50` is 17 to 80 KB, and it came inline in Claude Code (2026-12-05). So give the L5 calls to a sub-agent when your tool can start sub-agents. The main context then gets only the file. Rules for the agent that reads L5 rows:
1. If the tool saved the response to a file, read the fields with `jq` or a script, and write the rows from its output.
2. If the response came inline, copy each value from the text of this response. Never type a value from memory, never complete a row by estimate, and never write a row that is not in the response.
3. After each response, compare the row count with the response. For a copied inline response, also compare each row with the response: the keyword and each value. A copy by hand makes slips (round 10, 2026-12-07: 2 slips in one L5 file). Correct each difference before the next call.
4. Write only the fields of "Map" to a TSV file in `cache/`. Return the file path and the row count.

Tested on 2026-12-07: a sub-agent that copied 5 inline responses wrote the rows by hand. The rules above make the copy checkable. Use `limit: 100` (approximately 150 KB) only when your tool saved an L5 response to a file in this run and you have `jq`.

`ignore_synonyms: true` does not remove all variants. Tested on 2026-12-04: "how do i make money online" and "how t o make money online" both came back with the same volume and CPC. Rows with the same `search_volume`, `cpc` and intent are one Google Ads group only when 2 more things are true. They have the same monthly values. And they are forms of one search: the same words, or the same `core_keyword`. See filter 1 in `methods.md`. The same `search_volume` and `cpc` alone never make a group. Labs gives the same numbers to different keywords (round 10, 2026-12-07: "letterbox gifts" and "cheese hamper", both 9,900 and CPC 1.57). Select the row to keep with filter 1: the form for which the site ranks has priority over the shortest form. Write the other rows of the group to `keywords.csv` with `status: rejected` and the note `same Google Ads group`.

`keyword_properties.core_keyword` is "the main keyword in a group" of the synonym algorithm of DataForSEO. Source: the documentation of L5 and L10, checked on 2026-12-07. It is `null` when the database has no synonym for the keyword. `keyword_properties.synonym_clustering_algorithm` names the algorithm: `keyword_metrics` (based on the `keyword_info` values) or `text_processing` (based on the text). L4 and L9 have the same object in `keyword_data.keyword_properties`. But their rows often have no `core_keyword` (0 of 100 L4 rows, tested on 2026-12-07). L10 gives it for more keywords (tested on 2026-12-07: "cheese hamper" gave "cheese hampers"). The main keyword of a group has no `core_keyword`. K1 has no such field. Tested on 2026-12-07: L10 gave `core_keyword: null` and `synonym_clustering_algorithm: "keyword_metrics"` for "testimonial widget". The value `keyword_metrics` means that Labs grouped the keywords by the numbers. Such a link counts when the numbers and the monthly values are the same (filter 1). Without monthly data, the 2 keywords must also have one main word in common.

Related endpoint with the same item format:
- `related_keywords/live`: keywords from "related searches". Use one seed in `keyword`. `depth` is 0 to 4. The maximum number of keywords is 8 at depth 1, 72 at depth 2, 584 at depth 3 and 4,680 at depth 4.

Keyword Ideas accepts up to 200 seeds. Its default `limit` is 700, so always send `limit`.

Do not set `include_clickstream_data` to `true`. It doubles the price of the call.

Always check the result against the business. Remove keywords for products or services that the business does not sell.

## L6. Search intent

`search_intent/live`. Up to 1,000 keywords in one call. The endpoint has no location or language field. Send only `keywords`.

```json
[{ "keywords": ["buy running shoes", "how to clean running shoes"] }]
```

Keep: `keyword`, `keyword_intent.label`, `keyword_intent.probability`.

Use this only for keywords that have no `search_intent_info` from other recipes.

## L7. Keyword difficulty

`bulk_keyword_difficulty/live`. Up to 1,000 keywords in one call.

```json
[{ "keywords": ["buy running shoes"], "location_code": 2840, "language_code": "en" }]
```

Keep: `keyword`, `keyword_difficulty` (0 to 100).

A value of 0 can mean "no data". Do not use 0 to score a new page. Use 50.

L7 rarely fills a gap. Tests on 2026-12-04 sent keywords without `keyword_difficulty` in L4 or L5 to L7. L7 also gave 0: 85 of 86 (US), 80 of 80 (Germany), 122 of 122 (Ukraine), 20 of 20 (UK). A test with 5 keywords gave 47 for "running shoes" and 0 for the 4 other keywords. Procedure:
1. Send L7 only for keywords from Search Console, L10, or a source without a difficulty field.
2. Send 5 of them first. If all 5 return 0, do not send the others. Labs has no difficulty for these keywords. Leave the cells empty.
3. Else send the others in groups of up to 1,000.

## L8. Pages with the most organic traffic

`relevant_pages/live`

```json
[{
  "target": "example.com",
  "location_code": 2840,
  "language_code": "en",
  "order_by": ["metrics.organic.etv,desc"],
  "limit": 100
}]
```

Keep: `page_address`, `metrics.organic.etv`, `metrics.organic.count`, `metrics.organic.estimated_paid_traffic_cost`, `metrics.organic.pos_1`, `pos_2_3`, `pos_4_10`, `is_down`. The audit needs `estimated_paid_traffic_cost` for the value of a page.

One row is approximately 0.9 KB. 100 rows are approximately 90 KB. They came inline in Claude Code (2026-12-05, approximately 45,000 tokens). Use `limit: 30` and get the next rows with `offset` when you need them.

Use it to find the most valuable pages. The audit and the fixes check these pages first.

- The result includes all subdomains of `target`, as in L4. For the user's site, add the main-host filter: `"filters": [["page_address", "regex", "^https?://(www\\.)?example\\.com/"]]`. Escape each dot in the domain. To add a subdomain from `business.md`, use a group, for example `(www\\.|docs\\.)?`. Tested on 2026-12-04: 228 rows instead of 4,891.
- The main-host filter hides all other subdomains. To list the subdomains of the site, use recipe L13.
- For a competitor, also use the main-host filter of its domain (`^https?://(www\\.)?competitor\\.com/`). Log-in, app, status, help and job subdomains are not page types. Tested on 2026-12-05: without the filter, `once.deputy.com/my/login` had 66% of the competitor `etv`, and `id.planday.com` had 52%.
- For a competitor that is a section of a large domain (`path` in `business.md`), add the path to the filter: `"filters": [["page_address", "regex", "^https?://(www\\.)?nytimes\\.com/wirecutter/"]]`. Tested on 2026-12-06: only Wirecutter pages came back.
- `is_lost` has a value only with `"historical_serp_mode": "lost"` or `"all"`. The default `live` mode does not count lost keywords. Use `"all"` to find pages that lose traffic.

## L9. Keyword gap with a competitor

`domain_intersection/live`. With `"intersections": false`, the result has the keywords for which `target1` ranks and `target2` does not rank.

```json
[{
  "target1": "competitor.com",
  "target2": "example.com",
  "location_code": 2840,
  "language_code": "en",
  "intersections": false,
  "filters": [
    ["first_domain_serp_element.rank_group", "<=", 20], "and",
    ["keyword_data.search_intent_info.main_intent", "<>", "navigational"], "and",
    ["keyword_data.keyword_info.search_volume", ">", 20]
  ],
  "order_by": ["first_domain_serp_element.etv,desc"],
  "limit": 100
}]
```

Keep: `keyword_data.keyword`, `keyword_data.keyword_info.search_volume`, `keyword_data.keyword_info.cpc`, `keyword_data.keyword_properties.keyword_difficulty`, `keyword_data.search_intent_info.main_intent`, `first_domain_serp_element.url`, `first_domain_serp_element.rank_group`.

- Add `"ignore_synonyms": true`. The documentation of this endpoint does not list the field, but the API uses it. Tested on 2026-12-04: on.com against allbirds.com gave 30,421 rows instead of 69,312.
- Add the brand filter of L4 for the competitor (`keyword_data.keyword` with `not_like`). The intent filter does not remove brand terms such as "on cloud shoes". The recipe already has 3 conditions, so you can add up to 5 brand conditions.
- For a competitor that is a section of a large domain (`path` in `business.md`), add `["first_domain_serp_element.relative_url", "like", "/wirecutter/%"]`. Tested on 2026-12-06: nytimes.com against a review site returned only `/wirecutter/` URLs. `total_count` was the count without this filter (954,083), so do not use it as the size of the gap.
- If two rows have the same words in a different order and the same volume, keep one. `keyword_data.keyword_properties.core_keyword` can help: rows with the same `core_keyword` are variants (see the `core_keyword` note in L5). L4 and L9 rows often have no `core_keyword`; L10 gives it for more keywords.

One row is approximately 3 to 4.7 KB in AI mode.

With `"intersections": true`, the result has the keywords for which both domains rank. Use it to compare positions.

## L10. Metrics for a list of keywords

`keyword_overview/live`. The endpoint accepts up to 700 keywords. Send a maximum of 100 keywords in one call, because one row is approximately 1.3 KB in AI mode.

```json
[{ "keywords": ["trail running shoes", "how to clean trail running shoes"], "location_code": 2840, "language_code": "en" }]
```

Keep: `keyword`, `keyword_info.search_volume`, `keyword_info.cpc`, `keyword_info.competition`, `keyword_properties.keyword_difficulty`, `search_intent_info.main_intent`, and `peak_months` from `keyword_info.monthly_searches` (see "Monthly searches" in L4).

- A field without data is not in the response. Example: a keyword without ad data has no `cpc`. Write an empty cell.
- If the database does not have a keyword, the response does not include it. You do not pay for it.
- Do not set `include_clickstream_data` to `true`. It doubles the price.

Tested on 2026-12-03.

## L11. Keywords where a domain is cited in the AI Overview

`ranked_keywords/live` with `item_types`.

```json
[{ "target": "competitor.com", "location_code": 2840, "language_code": "en",
   "item_types": ["ai_overview_reference"], "ignore_synonyms": true,
   "order_by": ["keyword_data.keyword_info.search_volume,desc"], "limit": 100 }]
```

Keep: `keyword_data.keyword`, `keyword_data.keyword_info.search_volume`, `keyword_data.keyword_info.cpc`, `keyword_data.search_intent_info.main_intent`, `ranked_serp_element.serp_item.url`, `ranked_serp_element.serp_item.rank_group`.

- Add the brand filter of L4 for the competitor in `filters`.

- For featured snippets, use `"item_types": ["featured_snippet"]`. A test domain with 38,287 AI Overview rows had 0 featured snippet rows. An empty result can be correct.
- Labs supports only these item types: `organic`, `paid`, `featured_snippet`, `local_pack`, `ai_overview_reference`. It does not show who wins People Also Ask, video or image results.
- One row is approximately 3.5 KB.

Tested on 2026-12-03.

## L12. Domains that rank for a list of keywords

`serp_competitors/live`. Use it when L3 does not give business competitors (see L3, step 4).

```json
[{ "keywords": ["<10 to 20 non-brand keywords of the offers>"], "location_code": 2840, "language_code": "en",
   "item_types": ["organic"],
   "filters": [["domain", "not_in", ["example.com", "www.example.com", "amazon.com", "www.amazon.com"]]],
   "limit": 20 }]
```

Keep: `domain`, `keywords_count`, `avg_position`, `etv`, `visibility`.

- Rows can repeat with and without `www.` (for example `example.net` and `www.example.net`, tested on 2026-12-05). Join them into one domain. Keep the row with the higher `keywords_count`.
- Do not send `order_by`. Tested on 2026-12-04: `"order_by": ["etv,desc"]` returned status 50000 two times, also with `noAiMode: true`. Without `order_by`, the result is sorted by `rating`, highest first. That order is good: `rating` grows with good positions on many of the keywords. Sort the rows by `etv` yourself if you need it.
- `domain` is the host as Google shows it, often with `www.` (for example `www.amazon.com`). `not_in` compares the full host. Put both forms of each domain in the list. Tested on 2026-12-05: the body above with `limit: 5` and 5 cookware keywords returned status 20000 and no amazon or walmart row.
- The list in `not_in` counts as one filter condition. You can also use `["domain", "not_like", "%amazon.%"]` for all country domains of one site.
- `keywords_positions` lists the positions of the domain for each keyword. One row is approximately 1.2 KB with 20 keywords, so 20 rows are approximately 24 KB. The positions can be lower than 20.

- `keywords` accepts up to 200 keywords. Use keywords without a brand name. Else the shops that sell the brand come first.
- The endpoint has no `exclude_domains`. Remove the domains of `platform-domains.md` from the result yourself, or put up to 8 short lists in `filters`.
- For a local business, do not rely on `"local_pack"` in `item_types`: the local pack rows came back as one row `www.google.com` (tested on 2026-12-16). Use M3 (`local.md`) for the local businesses.
- Show `keywords_count` (the number of the keywords that the domain ranks for), not `intersections`.
- Cost: a fixed part for the call and a part for each row. Tested on 2026-12-04: 12 category keywords of a shoe brand gave product competitors (on.com, llbean.com, dsw.com), when L3 gave resellers.

## L13. Subdomains of a domain

`subdomains/live`. Use it in setup to list the subdomains of the site.

```json
[{ "target": "example.com", "location_code": 2840, "language_code": "en", "limit": 20 }]
```

Keep: `subdomain`, `metrics.organic.count`, `metrics.organic.etv`.

- The result has the `www.` host and each subdomain with ranked keywords in this market. It is sorted by `metrics.organic.count`.
- One row is approximately 0.8 KB. Cost: a fixed part for the call and a part for each row.
- Tested on 2026-12-04: clockin.de gave `www.`, `support.`, `gitbook.`, `office.` and `jobs.` with their keyword counts.
- Ask the user which subdomains belong to the project. Write them to `subdomains` in `business.md`.

## K1. Google Ads search volume in a city or region

This recipe is not a Labs recipe. Labs has data at country level only. The Google Ads data of the Keywords Data API has data for cities and regions.

`POST /v3/keywords_data/google_ads/search_volume/live` with `noAiMode: true`. One charge for each call, for 1 to 1,000 keywords. Send many keywords in one call.

```json
[{ "keywords": ["plumber", "plumber fort wayne"], "location_name": "Fort Wayne,Indiana,United States", "language_code": "en" }]
```

Keep: `keyword`, `search_volume`, `cpc`, `competition_index`, and `peak_months` from `monthly_searches` (a list of `year`, `month`, `search_volume` in full mode; documentation, checked on 2026-12-07). The local months give the local season.

- `competition` in K1 is text: `LOW`, `MEDIUM` or `HIGH` (documentation, checked on 2026-12-06; tested on 2026-12-05). `competition_index` is a number from 0 to 100. Write `competition_index ÷ 100` to `competition` in `keywords.csv`. Labs gives `competition` as a number from 0 to 1, so it needs no change.
- `cpc` is often empty in a small location (tested on 2026-12-05: 125 of 145 keywords in a county). The CPC does not depend on the town. If K1 has no `cpc` for a keyword, keep the national Labs `cpc` of the keyword. Change only the volume to the local value.
- Google Ads gives one combined volume for a group of similar keywords (documentation). After K1, rows are one group only when 2 things are true. They have the same `search_volume`, `cpc` and monthly values. And they are word forms of one search (filter 1 in `methods.md`). Tested on 2026-12-05: 4 forms of "vet near me" all had 140 and CPC 4.47. Different words with the same numbers stay separate rows. Do filter 1 of `methods.md` again with the local values. Keep the form for which the site ranks, and copy the best rank of the group to it. Write the other rows with `status: rejected` and the note `same Google Ads group`.
- Always send K1 with `noAiMode: true`. Tested on 2026-12-04: AI mode returned 10 of 71 keywords, without an error, at the full price. The full response has the rows in `tasks[0].result[]`. One keyword is approximately 1.8 KB (with `monthly_searches`), so 71 keywords are approximately 127 KB. Read the file with `jq '.tasks[0].result[] | [.keyword, .search_volume, .cpc]'`. If the file starts with `[{"type":"text"`, use `jq '.[0].text | fromjson | .tasks[0].result[] | [.keyword, .search_volume, .cpc]'`.
- Up to 1,000 keywords in one call. A keyword has a maximum of 80 characters and 10 words.
- Find the exact `location_name` with `GET /v3/keywords_data/google_ads/locations/<country>` (no cost), for example `/locations/us`. The US list is approximately 4 MB (19,654 rows, tested on 2026-12-04). Read it with `jq` and a `select` on the town name. Do not read it into your context.
- Always send the full name: `<town>,<region>,<country>`. Many town names repeat in other regions. Examples: Prospect (3 Australian states), Madison (Maine and Wisconsin), Hudson (New York, Ohio and more).
- Before the call, compare the town with the postal address and the Google profile (`address_info.city` of M3, or `address` of G1). Do not take the town from page titles: a site can use the name of a municipality next to the town. Find the rows of the town in the list. Select the row whose region (state, county) is the region of the address. Tested on 2026-12-05: the US list had "Greenport" only in Suffolk County, New York. The business was in the other Greenport, in Columbia County. If the right region has no row for the town, use the county of the address or the nearest city in the region. Example: `"Columbia County,New York,United States"`. Never use a row of another region. Tell the user which location you used.
- Counties work. Tested on 2026-12-05: `"Somerset County,Maine,United States"` returned real data, although the AI-mode list showed only cities.
- Town too small (Miracle SEO rule). Judge the town only by its head terms. These are the main service with and without the town, "<main service> near me", and the 10 kept keywords with the highest national volume. If more than half of the head terms have `null` or 10 or less, the town is too small. Then send K1 again for the county of the address or the nearest city, and use those values. Do not judge it by all keywords: long-tail keywords have 10 or less also in a large city. Tested on 2026-12-07 in Spokane, Washington (approximately 230,000 people): 264 of 284 keywords had 10 or less (or `null`). But "electrician spokane" had 590, "electrician near me" 480 and "electrician" 260. Tested on 2026-12-05: Madison, Maine gave 10 or less (or `null`) for all 103 keywords, also for the head terms. Somerset County gave 20 for "madison dentist" and 170 for "dentist near me". The same rule is in "Local volume" of `seo-keywords` (seeds and filters).
- A suburb inside a city has very small numbers. Tested on 2026-12-04: Prospect (4 km from the center of Adelaide) gave a total of 560 for 71 keywords, and Adelaide gave 12,670. Use the city for a suburb.
- Do not use `location_coordinate` here. The documentation says that the data is then for the country of the coordinates.
- Google Ads allows only 12 calls in one minute for each account.
- `search_volume` can be `null`: Google Ads has no data for the keyword. Write an empty cell. Google Ads gives one combined volume for a group of similar keywords.
- `cpc` is in USD.
