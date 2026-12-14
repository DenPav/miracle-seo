<!-- Generated from shared/dataforseo/backlinks.md of the Miracle project. Do not edit this copy. -->

# DataForSEO Backlinks recipes

All paths start with `/v3/backlinks/`. Read `basics.md` first.

Tested on 2026-12-03. Parameters checked against the documentation on 2026-12-03.

| ID | Recipe | Use it for |
|---|---|---|
| B1 | Backlink profile of a domain | Links summary |
| B2 | Referring domains with a filter | Risky links, top linking domains |
| B3 | Link gap: domains that link to competitors but not to the site | Prospects |
| B4 | Rank of many domains in one call | Prospect quality |
| B5 | Links of given domains to one target | Product-link check of prospects |
| B6 | Broken target pages of a domain | Link reclamation (redirects) |

## Common parameters

- `"rank_scale": "one_hundred"` shows `rank` from 0 to 100. The default is 0 to 1,000. Use 0 to 100 in all reports.
- `"internal_list_limit": 1` makes the lists in each row short. Use it in B2 and B3.
- `"exclude_internal_backlinks": true` removes links from the site's own subdomains.
- If a row has no `rank` field, the database has no rank for that domain. Write an empty cell, not 0. AI mode also removes fields with the value 0 (see `basics.md`). When a 0 matters, send the call with `noAiMode: true`.

Cost: a fixed part for each call and a part for each row. See [costs](costs.md).

## B1. Backlink profile of a domain

`summary/live`. Approximately 2 KB.

```json
[{ "target": "example.com", "include_subdomains": true, "rank_scale": "one_hundred" }]
```

Keep: `rank`, `backlinks`, `referring_domains`, `referring_main_domains`, `backlinks_spam_score`, `broken_backlinks`, `broken_pages`, `referring_domains_nofollow`.

## B2. Referring domains with a filter

`referring_domains/live`. Approximately 0.9 KB for each row in AI mode.

```json
[{ "target": "example.com", "rank_scale": "one_hundred", "internal_list_limit": 1,
   "exclude_internal_backlinks": true,
   "filters": [["backlinks_spam_score", ">=", 60]],
   "order_by": ["backlinks,desc"], "limit": 100 }]
```

Keep: `domain`, `rank`, `backlinks`, `backlinks_spam_score`, `first_seen`.

- For risky links, use the filter above. `backlinks_spam_score` is a DataForSEO metric, not a Google signal. The threshold 60 is a Miracle SEO rule. Google says that it can decide which links to trust without help, so most sites need no disavow file. The `seo-links` skill decides what to do with them.
- For the strongest linking domains, remove the filter and use `"order_by": ["rank,desc"]`.
- `total_count` gives all matching rows. If it is more than `limit`, get the next rows with `offset` only when the task needs them.

## B3. Link gap

`domain_intersection/live`. Approximately 1.7 to 3 KB for each row with 2 targets in AI mode (measured on 2026-12-04 and 2026-12-05). 40 rows can be 70 to 120 KB.

```json
[{ "targets": { "1": "competitor-a.com", "2": "competitor-b.com" },
   "exclude_targets": ["example.com"],
   "exclude_internal_backlinks": true, "internal_list_limit": 1, "rank_scale": "one_hundred",
   "filters": [["1.backlinks_spam_score", "<", 30]],
   "order_by": ["1.rank,desc"], "limit": 40 }]
```

- The result has the domains that link to all `targets` and do not link to `exclude_targets`.
- `targets` accepts up to 20 domains. `exclude_targets` accepts up to 10.
- Keep from each row: `domain_intersection.1.target` (the linking domain), `domain_intersection.1.backlinks`, `domain_intersection.2.backlinks`, and `domain_intersection.1.backlinks_spam_score`.
- Rows without `backlinks_spam_score` pass the spam filter. Most rows have no spam score. Get the spam score of the final list with `bulk_spam_score/live`. Its response field is `spam_score`, not `backlinks_spam_score`.
- `1.rank` is the rank that the linking domain passes to target 1 (documentation, checked on 2026-12-04). It is not the rank of the linking domain. Get the domain rank with B4.
- For more rows, send B3 again with `offset` (for example `offset: 40`).
- The site itself can be in the result as a linking domain, also when it is in `exclude_targets`. Tested on 2026-12-04: the site linked to both competitors. Remove the site and the other domains of the user.
- 40 rows often come inline (responses up to approximately 100 KB, see `basics.md`). Use `limit: 10` (below 30 KB) and get more rows with `offset`, unless your tool saved a B3 response to a file in this run.

## B4. Rank of many domains

`bulk_ranks/live`. Up to 1,000 domains in one call. Approximately 0.05 KB for each row in AI mode. `bulk_spam_score/live` is also small: approximately 0.13 KB for each target in full mode (measured on 2026-12-05). AI mode returned 12 of 12 targets (tested on 2026-12-06), so AI mode is enough.

```json
[{ "targets": ["site-a.com", "site-b.com"], "rank_scale": "one_hundred" }]
```

Keep: `target`, `rank`.

## B5. Links of given domains to one target

`backlinks/live` (path `/v3/backlinks/backlinks/live`). One target in each call. Use it to read the links of known domains (for example link prospects) to one competitor.

```json
[{ "target": "competitor-a.com", "rank_scale": "one_hundred",
   "custom_mode": { "field": "domain_from", "value": 10 },
   "filters": [["domain_from", "in", ["prospect-1.com", "prospect-2.com"]]], "limit": 100 }]
```

Keep: `domain_from`, `url_from`, `url_to`, `anchor`, `text_pre`, `text_post`, `semantic_location`, `dofollow`, `group_count`.

- `"mode": "one_per_domain"` gives one link of each domain. `group_count` is the number of all links of that domain (documentation, checked on 2026-12-07). One link does not show if the domain also has a different link, for example an editorial link next to a "powered by" link. `custom_mode` with `field: domain_from` gives up to `value` links of each domain, and the documentation says that `mode` is then ignored. Use `custom_mode` when you must judge all links of a domain. If `group_count` is more than the links in the response, write that the check is incomplete for that domain.
- Tested on 2026-12-07 with `one_per_domain` (target typeform.com, 4 domains): the `in` filter on `domain_from` worked. The response had one row for each domain with a live link (2 of 4). `url_to` showed customer subdomains of the product (`<customer>.typeform.com/...`).
- The default `backlinks_status_type` is `live`: only links that the crawler found at its last visit.
- Put all domains for one target in one call. The price has a part for each call and a part for each row (see `costs.md`).

## B6. Broken target pages of a domain

`domain_pages/live`. It lists the pages of the site that have backlinks. Use it to find the broken pages that other sites still link to.

```json
[{ "target": "example.com", "filters": ["page_summary.broken_backlinks", ">", 0],
   "order_by": ["page_summary.referring_main_domains,desc"], "internal_list_limit": 1, "limit": 100 }]
```

Keep: `page`, `status_code`, `page_summary.broken_backlinks`, `page_summary.referring_main_domains`, `page_summary.rank`.

- `page_summary.broken_backlinks` is the number of broken backlinks that point to the page. `page_summary.broken_pages` is the number of pages with a 4xx or 5xx status that the backlinks point to (documentation, checked on 2026-12-07).
- `internal_list_limit` limits the lists of each row (default 10, maximum 1,000). The value 1 makes the response small. `limit` is 100 by default, maximum 1,000 (documentation, checked on 2026-12-07).
- The documentation writes the status field as "status code". Tested on 2026-12-07 with one call (`limit: 2`, full mode) for a SaaS site. The rows had `page`, `status_code` (404 or 403) and `page_summary`. `total_count` was 154.
- A 403 can be a block of the crawler, not a broken page. Check such a page in a browser or with O6 before you recommend a redirect.
- Tested on 2026-12-07: a filter on `meta.status_code` together with `page_summary.backlinks` gave error 40501 ("Invalid Field: 'filters'"). Use the `broken_backlinks` filter.
- The price has a part for each call and a part for each row: `price.backlinks.domain_pages.live` in `user_data` (see `costs.md`).
