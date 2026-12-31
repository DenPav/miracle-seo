<!-- Generated from shared/dataforseo/costs.md of the Miracle project. Do not edit this copy. -->

# DataForSEO costs for the recipes of the Miracle suite

This file tells you how to estimate the DataForSEO cost of a run and when to ask the user. It gives no prices.

## No prices in the skills

DataForSEO can change its prices. A price in a skill file becomes wrong and gives the user a wrong estimate. Do not write a DataForSEO price in a skill file. Get the current prices when you need an estimate.

## Current prices

1. Send `GET /v3/appendix/user_data` with `noAiMode: true`. DataForSEO does not charge for this call (documentation, checked on 2026-12-07).
2. Read the price of each function that you need: `tasks[0].result[0].price.<api>.<function>[.<method>].priority_normal`. Examples: `price.serp.task_post`, `price.dataforseo_labs.ranked_keywords.live`, `price.on_page.task_post`, `price.on_page.lighthouse.live`, `price.backlinks.summary.live`, `price.keywords_data.google_ads.search_volume.live`. The value is a list of `{cost_type, cost}` items. `cost_type` is `per_request` or `per_result`. Labs and Backlinks have one item of each. `cost` is in USD. Tested on 2026-12-07. The documentation gives another order of levels and other `cost_type` values. Use the response. For a review recipe, the `per_request` value is the price of one charge unit of the recipe (for example 20 Trustpilot reviews). Multiply it by the number of units of the `depth` (tested on 2026-12-17 with T2).
   A live call has its own price, not the price of `task_post`. The path names the API function, not the search engine. Tested on 2026-12-07:
   - M3 (`serp/google/maps/live/advanced`): `price.serp.live.advanced`. The real `cost` of an M3 call was the value of this path. S4 (`serp/google/organic/live/regular`) uses `price.serp.live.regular`. The spam check doubles its base price (see "Base prices only" and S4 in `serp.md`).
   - G1 (`business_data/google/my_business_info/live`): `price.business_data.google.my_business_info.live`. In round 10, the real cost of G1 was the value of this path, not of `my_business_info.task_post`.
   - R1 (`business_data/google/reviews/task_post`): `price.business_data.google.reviews.task_post`. The charge is for each 10 reviews (see `local.md`).
   - B6 (`backlinks/domain_pages/live`): `price.backlinks.domain_pages.live`, with a part for each request and a part for each result.
   - M1 (`serp/google/maps/task_post`): `price.serp.task_post`, one time for each task. Maps tasks have no spam check. In round 10, 75 M1 tasks cost 75 times this value (2026-12-07).
   With a saved file, one command gives the main prices: `jq -c '.tasks[0].result[0] | {balance: .money.balance, serp: .price.serp.task_post.priority_normal, labs: .price.dataforseo_labs.ranked_keywords.live.priority_normal, onpage: .price.on_page.task_post.priority_normal, lighthouse: .price.on_page.lighthouse.live.priority_normal, backlinks: .price.backlinks.summary.live.priority_normal, google_ads: .price.keywords_data.google_ads.search_volume.live.priority_normal, serp_live: .price.serp.live.advanced.priority_normal, business_info_live: .price.business_data.google.my_business_info.live.priority_normal, reviews: .price.business_data.google.reviews.task_post.priority_normal}' <file>`
   The prices of the Miracle Core recipes (paths checked on 2026-12-18): `jq -c '.tasks[0].result[0].price | {labs_overview: .dataforseo_labs.domain_rank_overview.live.priority_normal, trustpilot: .business_data.trustpilot.reviews.task_post.priority_normal, tripadvisor: .business_data.tripadvisor.reviews.task_post.priority_normal, extended_reviews: .business_data.google.extended_reviews.task_post.priority_normal, app_reviews: .app_data.app_reviews.task_post.priority_normal, content_search: .content_analysis.search.live.priority_normal, content_summary: .content_analysis.summary.live.priority_normal, listings: .business_data.business_listings.search.live.priority_normal, trends_d5: .keywords_data.explore.live.priority_normal, bing_a1: .keywords_data.bing.audience_estimation.live.priority_normal}' <file>`
3. Read the balance: `tasks[0].result[0].money.balance`.
4. The response is large (approximately 440 KB). If your tool saves it to a file, read only the fields that you need, for example with `jq`. If it comes inline, give the call to a sub-agent. The sub-agent returns only the prices that you need and the balance.
5. Read `user_data` one time in each run, not more. Keep the prices that you used in `.marketing/cache/` for the run.

## Base prices only

The documentation says that `user_data` gives the basic cost of a call, without paid parameters. Paid parameters increase the cost:

- On-Page: JavaScript, browser rendering and resource loading.
- SERP: the spam check (`resolve_poisoned_results`). It is on by default, and it makes each Google organic task cost 2 times the base price of `serp.task_post` (tested on 2026-12-04 and 2026-12-07). Count it in each SERP estimate. See `serp.md`.
- SERP: an AI Mode task costs 2 times the base price of `serp.task_post`. `load_async_ai_overview` in a Google organic task adds 1 more time (tested on 2026-12-18). DataForSEO returns this part when the result has no AI Overview. Tested on 2026-12-31: 14 tasks with one cost 3 times the base price, and 10 without cost 2 times. `user_data` has no path for them. See "Common rules" in `ai.md`.
- SERP: search operators such as `site:` in the keyword.
- High priority (`priority: 2`). The recipes use normal priority.

To know the real cost of a call with paid parameters, read `cost` in the first response with `noAiMode: true`. S1, M1 and O1 `task_post` already use `noAiMode: true`.

## How DataForSEO charges

- Some functions have a charge for each request. Other functions have a charge for each returned row.
- Labs and Backlinks have a fixed part for each call and a part for each row. More rows and more calls cost more.
- One K1 call has one charge for 1 to 1,000 keywords. Send all keywords in one call.
- The On-Page crawl has a charge for the full `max_crawl_pages` when you post it (tested on 2026-12-04). Set `max_crawl_pages` near the real size of the site.
- `task_get` of SERP, Maps, reviews and On-Page has no new charge.
- The `cost` field in a full-mode `task_get` response repeats the cost of the `task_post` (seen for SERP on 2026-12-06 and for Maps on 2026-12-05). Do not count it 2 times.
- The AI-mode response has no `cost` field. Use your estimate for the log.

## Lighthouse errors

A Lighthouse call that returns 50301 or 50000 has no `cost` in AI mode. We could not measure if DataForSEO charges for it. Count it in the estimate as a full Lighthouse call.

## Estimate

1. Count the calls, tasks, rows and crawl pages of the batch or run.
2. Multiply each count by its current price.
3. Add a margin for paid parameters. Or use the real `cost` of the first call.

## Spend approval

The skills have no fixed spend limit. You decide when to ask. Use these rules:

1. Before a large spend, stop and ask the user. Show what the batch does, the number of calls or tasks, the estimate from current prices, and the current balance. Start the batch only after the user approves.
2. A spend is large when one of these is true:
   - It is a batch of many paid tasks. Examples: a SERP batch, a crawl, a Maps grid, a group of Labs or Backlinks calls.
   - It is a noticeable part of the balance.
   - You cannot estimate it well.
3. If you are not sure, ask.
4. One small call needs no question, for example one lookup or one page check.
5. If the estimate is more than the balance, stop and tell the user.
6. In `seo` (the orchestrator), the approval of the plan is the approval for the steps in the plan, with the estimates that you showed. A later batch that is much larger than the plan said needs a new approval.
7. After the first call of a large batch, compare the real `cost` with the estimate. If it is much higher, stop. Tell the user before you send the rest.
8. Scheduled monitoring: when the user approves a schedule, show the estimate for one run. That approval covers each later run with the same number of keywords and pages. If a run will have many more keywords or pages than the approved run, do not send it. Write the reason in the run report, and ask the user at the next session.
9. If the user set `spend.ask_above_usd` in `preferences.md`, ask before each run or batch with a larger estimate. The skills never set this value. Only the user sets it.

## Agent tokens

The API cost is not the only cost. The agent reads the responses, and that uses model tokens. Measured in 11 full-cycle tests on 2026-12-04 and 2026-12-05:

| Work | Agent tokens |
|---|---|
| SERP results, all sites | approximately 6,000 to 16,000 for each keyword (150 keywords: 0.9 to 2.4 million; 100 keywords: 0.6 to 1.6 million) |
| SERP results (S3), read by sub-agents | approximately 4,800 to 10,200 for each keyword |
| SERP results with the local pack (S5), local business | approximately 12,000 to 17,000 for each keyword (142 keywords: 2.3 million) |
| Maps grid (M2), read by sub-agents in batches of 25 points | approximately 4,000 to 15,000 for each point (75 points: 0.3 to 1.1 million) |

- Before a SERP batch or a grid, tell the user the number of keywords or points and the token range. Ask before a run of more than 1 million tokens. If the user wants to use fewer tokens, offer a keyword limit of 100.
- More places with full opening hours in a Maps result, and more SERP features in a result, use more tokens.
