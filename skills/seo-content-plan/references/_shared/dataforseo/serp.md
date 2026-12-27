<!-- Generated from shared/dataforseo/serp.md of the Miracle project. Do not edit this copy. -->

# DataForSEO SERP recipes (Google organic)

All paths start with `/v3/serp/google/organic/`. Read `basics.md` first.

Tested on 2026-12-03. Parameters checked against the documentation on 2026-12-03.

| ID | Recipe | Use it for |
|---|---|---|
| S1 | Post a batch of SERP tasks | Keyword clustering, rank checks |
| S2 | Find the completed tasks | Check that the tasks are ready before you get the results; find lost task IDs |
| S3 | Get the top 10 results of one task | After S1 |
| S4 | Get the top 10 results of one keyword now | Single checks, briefs |
| S5 | Get the local pack and all SERP features of one task | Local businesses: local pack rank |

## Size of a SERP result and sub-agents

All SERP responses of these recipes can come inline into the agent context. Do not expect a file. Measured on 2026-12-05 and 2026-12-06 (see the size table in `basics.md`):
- S3: approximately 5 KB in AI mode, 4 to 35 KB in full mode (8 KB for a SERP without refinement chips). Full mode came inline in all tests.
- S5: 12 to 14 KB in AI mode, 27 to 77 KB in full mode. 33 of 36 full-mode responses came inline.
- S1 with 25 tasks: 25 to 30 KB, inline. S1 with 100 tasks: approximately 101 KB, saved to a file in Claude Code.

Agent tokens: 6,000 to 16,000 for each keyword (measured on 2026-12-05 in 4 full cycles). S3 used 4,800 to 10,200 for each keyword. S5 for a local business used 12,000 to 17,000. 150 keywords use 0.9 to 2.4 million tokens. Tell the user the range before the SERP step. If the user wants to use fewer tokens, offer a limit of 100 keywords.

Rules for SERP sub-agents (write them into the task text of each sub-agent):
1. Give each sub-agent a group of 10 keywords. Give it the `keyword_id`, the keyword and the task `id` of each row.
2. Use only the DataForSEO MCP tools. Do not call the API with `curl` or a script. Do not read environment variables, credential files or configuration files.
3. Get one result for each call. Write the row of this result before you get the next result.
4. Copy each URL only from the text of this response. Do not type a URL from memory, and do not change it. If your tool saved the response to a file, read the URLs with `jq`.
5. Check each row. It has the same number of organic URLs as the response (normally 9 or 10). Compare each URL of the row with the response, in the same order, not only the first and the last URL. A copy by hand can change one URL in the middle (round 10, 2026-12-07: sub-agents copied inline values into helper files by hand). In full mode, `data.tag` must have the `keyword_id` of the row.
6. If a check fails, get the result again (`task_get` has no cost) and write the row again.
7. Write the rows to the work file of the sub-agent (`cache/serp/<run_id>-<batch>.csv`). Return only the file path and the row count.
8. A task that is not ready (status `40601` or `40602`, see "Task readiness") is not an error. Follow "Task readiness": get the other tasks first, then try again. At the end, return the list of rows that have no result, with the `keyword_id`, the `task_id` and the last status code. A sub-agent never ends with missing rows without this list.

## S1. Post a batch of SERP tasks

`task_post` with `noAiMode: true`. Up to 100 tasks in one call. The charge is for each task: 2 times the base price, because of the default spam check.

```json
[
  { "keyword": "trail running shoes", "location_code": 2840, "language_code": "en",
    "tag": "<run_id>|<keyword_id>", "remove_from_url": ["srsltid", "gclid", "fbclid", "msclkid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] },
  { "keyword": "best trail running shoes", "location_code": 2840, "language_code": "en",
    "tag": "<run_id>|<keyword_id>", "remove_from_url": ["srsltid", "gclid", "fbclid", "msclkid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] }
]
```

- The default of `resolve_poisoned_results` is `true` (documentation page of 2026-12-26). A task without the field costs 2 times the base price. Tested on 2026-12-27: the same price as with `true`, and 2 times the price with `false`.
- Do not send `"resolve_poisoned_results": false`. `true` costs more, but it removes spam results. With `false`, a test gave 7 results with look-alike shops for a brand keyword in the US. 100 of 100 UK results were not usable.
- The full-mode response has each task `id` with its `tag` in `data.tag`, and the real `cost`. One task is approximately 0.8 to 1.1 KB. Write the `id` and `tag` pairs to the work list at once. Then you do not need S2. If your tool saves the response to a file, read it with `jq '.tasks[] | [.id, .data.tag]'`.
- Some agent tools save the response in a wrapper: the file starts with `[{"type":"text","text":"`. Then use `jq '.[0].text | fromjson | .tasks[] | [.id, .data.tag]'` (tested on 2026-12-04).
- Send 25 tasks or fewer in each call (approximately 25 to 30 KB). The response comes inline. Copy each `id` with its `data.tag` from the response text into the work list. Do not type an ID from memory. The price is for each task, so more calls do not cost more.
- A response of 100 tasks (approximately 101 KB) went to a file in Claude Code (tested on 2026-12-05). Send 100 tasks in one call only when your tool saved such a response to a file before and you have `jq`. A response of 50 tasks (40 to 56 KB) comes inline and is difficult to read.
- After the calls of 100 tasks, send the rest in calls of 25 tasks or fewer. Example: 150 keywords are one call of 100 and 2 calls of 25. Tested on 2026-12-07: after a file response of 100 tasks, a call of 50 tasks came inline (approximately 45 KB).
- If a response comes inline and is too long to copy safely, do not copy the IDs by hand. Get the `id` and `tag` pairs of the call from S2 (`tasks_ready`) when the tasks are ready: keep the items with your `run_id` in `tag`. Tested on 2026-12-07 with an inline S1 response of 50 tasks. S2 gave the IDs of the 37 ready tasks by tag, and the other IDs at the next check. A task that you got already with S3 is not in S2: count it as done. Check that each tag of the call has one `id`.
- A wrong ID does not give an error when it is the ID of another task of the account. S3 in full mode shows `data.tag`. Compare it with the row before you write the URLs (see "Size of a SERP result and sub-agents", rule 5).
- After you copy the pairs, check the work list: one pair for each task of the call, and each tag one time.
- Never send S1 in AI mode. AI mode shows only the first task ID.

- Put the run ID and the keyword ID in `tag` (maximum 255 characters). The result of S3 does not include the keyword. The tag is the only link between a task and its keyword.
- The `run_id` must be unique for the DataForSEO account. Other projects and agents on the same account post tasks too, and `tasks_ready` shows the tasks of all of them. Use the form of the workspace contract: `<kind>-<domain-slug>-<YYYYMMDDTHHMM>`, optional `-<4 letters>`. `<kind>` is `kw` for keywords, `mon` for monitoring and `grid` for the local grid. Example: `kw-teahouse-ua-20261204T1710`. Add 4 random letters only if two runs can start in the same minute. Tested on 2026-12-04: a run ID with only the date (`kw-2026-12-04`) had tasks of 4 different runs.
- `remove_from_url` removes up to 10 parameters from the result URLs. Use it for tracking parameters, as in the example. Then the same page has the same URL in different results.
- For a local business, the skill can send `location_name` of a city (for example `"Fort Wayne,Indiana,United States"`) instead of `location_code`. Find the name in `GET /v3/serp/google/locations/<country>` (no cost). The list is large: read it with `jq` and a `select` on the town name. Many town names repeat in other regions. Examples: Hudson (New York, Ohio, New Hampshire), Greenport (2 counties of New York). Select the row whose region is the region of the postal address. If the list has no row for the town in that region, use a larger place of the same region. Examples: the county or the nearest city. Never use a row of another region. Tell the user the location that you used.
- The same town check is necessary for K1 (`labs.md`). The Google Ads list and the SERP list are different lists. Use `location_name`, not `location_coordinate`: the documentation gives the radius of `location_coordinate` in millimetres (199 to 199,999), so a wrong unit gives a very small area. Tested on 2026-12-04: the site was in the local results of its city, but in no result at country level. The skill tells you when.
- The default `depth` is 10. Do not change it. A larger depth costs more.
- Do not use search operators such as `site:` in `keyword`. They cost 5 times more.

## S2. Find the completed tasks and map them to keywords

`GET tasks_ready` with `noAiMode: true`. No cost. AI mode does not show the list. Use it to check that the tasks of a batch are ready (see "Task readiness"). Also use it to find the IDs when you lost the S1 response. The list has the completed tasks of all runs of the account. It can be large and come inline (70 tasks, approximately 50 KB, measured on 2026-12-05).

Keep for each item in `result`: `id`, `tag`.

- Normal priority tasks are ready after approximately 5 minutes. If the list does not have all your tags, wait 2 minutes. Then try again.
- You can call this endpoint up to 20 times in one minute. One call gives up to 1,000 tasks (documentation, checked on 2026-12-07).
- The documentation says that the list is updated "with a small delay". A task that is not in the list can be ready already. S3 gives the final answer for one task.
- The list has each task only until you get its result with S3, and for a maximum of 3 days. A task that you got before (for example in an earlier session) is not in the list. Count it as ready.
- The list can have tasks of other runs and other projects. Use only the items with your `run_id` in `tag`. Each item also has `date_posted`.
- If two items have the same tag, the run ID was not unique. Keep the item whose `date_posted` is the time of your S1 call. Make the next run ID unique.

## S3. Get the top 10 results of one task

`GET task_get/regular/<id>` with `noAiMode: true`. No cost. The documentation says that you pay only for the task_post. You can get the result for free for 30 days (checked on 2026-12-06). The full response has a `cost` field. It repeats the cost of the task_post. It is not a second charge. Do not add it to the cost of the run.

Keep for each item with `type: organic`: `rank_group`, `domain`, `url`, `title`. Also keep `data.tag` and `result[0].item_types`. `seo-write` also keeps `description`, the text of the result (a field of the organic item, documentation, checked on 2026-12-07).

- Use full mode. The AI-mode response has only the items. It has no `keyword`, no `tag` and no `item_types` (tested on 2026-12-06). Then you can check only that its `id` is the `task_id` of the row, not the keyword. The full response is 4 to 35 KB. It comes inline in most tools.

- Status `40601` (task handed) and `40602` (task in queue) mean that the task is not ready. Follow "Task readiness".
- Status `40403` means that the task is older than one month. Post it again.
- `task_get/regular` returns only `organic`, `paid` and `featured_snippet` items (documentation, checked on 2026-12-05). The field `item_types` of the result lists all SERP features of the page, also `local_pack` and `ai_overview`. Write `item_types` to `serp_features` when the cell is empty. For the local pack, use S5.
- If your tool saved the response to a file, get the URLs with `jq '.tasks[0].result[0].items[] | select(.type=="organic") | .url'`. If the response is inline, follow the rules in "Size of a SERP result and sub-agents".

## Task readiness

This section is for all tasks of `task_post` with a later `task_get`. These are SERP (S1 to S3, S5), Google Maps (M1, M2 in `local.md`) and reviews (R1, R2). A task that is not ready gives no result. If a fetch step ends at that point, the rows are lost without a sign. Tested on 2026-12-07 in 2 runs: sub-agents started 1 to 2 minutes after S1. They got `40601` or `40602` for all or most of their tasks. 6 sub-agents wrote 0 to 4 rows of 10, and 0.3 to 0.4 million agent tokens gave no data.

Status codes of a task (`appendix/errors` documentation, checked on 2026-12-07):

| Code | Meaning | Action |
|---|---|---|
| `40601` | Task handed: the API has the task, but it is not in the queue yet | Not ready. Try again later. |
| `40602` | Task in queue: the task waits for processing | Not ready. Try again later. |
| `40103` | Task execution failed | Post the task again (new charge). |
| `40401` | Task not found | Check the `id`. A wrong `id` is the usual cause. |
| `40403` | Results expired: the task is older than one month | Post the task again. |
| `40102` | No search results | Ready, with no data. Write the row with the status of the recipe (M2: `no_results`). |

Rules:
1. After `task_post`, wait approximately 5 minutes. Do other work in this time. Most tasks are ready after 5 minutes. Some take up to 15 minutes (tested on 2026-12-04: 3 of 82 tasks).
2. Before you start the agents that get the results, check that the tasks are ready. Send the `tasks_ready` endpoint of the API (no cost, `noAiMode: true`; documentation, checked on 2026-12-07). SERP: S2. Maps: `GET /v3/serp/google/maps/tasks_ready`. Reviews: `GET /v3/business_data/google/reviews/tasks_ready`. Count the items with your `run_id` in `tag`. If the response went to a file, count them with `jq '[.tasks[0].result[] | select((.tag // "") | startswith("<run_id>|"))] | length'` (with the wrapper of S1: start with `.[0].text | fromjson | `). If it came inline and is long, do not count by hand. Send `task_get` (no cost) for the first and the last task of each group instead. Status `20000` for both means that the group is probably ready.
3. Start a fetch agent only for a group whose tasks are ready. If a group is not ready, wait 2 minutes and check again.
4. The fetch agent gets the other tasks first when a task is not ready. Then it tries each task that is not ready again. Between the tries it waits 1 to 2 minutes, if its tool allows a wait (for example a background wait, or `sleep 60` in a shell). It tries for a maximum of 15 minutes. If its tool blocks a wait, it does not send the same request many times in a row: it goes to step 5.
5. At the end, the fetch agent returns the list of tasks that are not ready. Each line has the `keyword_id` (or the grid point), the `task_id` and the last status code. It never ends with missing rows without this list.
6. The coordinator agent keeps these rows as `posted`. It gets them itself (or with a new fetch agent) after all fetch agents finish, before the next step (for example before `cluster.mjs`).
7. Maximum wait: 30 minutes after `task_post` (Miracle SEO rule; the documentation gives no maximum time for normal priority). A task that is still not ready after 30 minutes gets `status: failed` with the note `not ready after 30 minutes`. Tell the user the number of such rows. Post them again only with the approval of the plan (`costs.md`): a new task is a new charge.

## S4. Get the top 10 results of one keyword now

`POST live/regular`. One task in each call. A live task costs more than an S1 task. The default spam check doubles the base price (measured on 2026-12-04). Use S4 only for a few keywords.

```json
[{ "keyword": "trail running shoes for women", "location_code": 2840, "language_code": "en", "remove_from_url": ["srsltid", "gclid", "fbclid"] }]
```

Keep the same fields as in S3. Use S4 only for a small number of keywords. For more than 10 keywords, use S1 to S3. The cost is less.

- If the MCP tool stops the call with a timeout, do not send S4 again at once. The first call can be charged. Post the keyword with S1 and get it with S3. In 2 tests on 2026-12-05, one S4 call timed out each time. The charge of that call is not known.
- Before you send S4, look in `serp-queue.csv`. If the keyword has a `done` row of the last 7 days, use it.

## S5. Get the local pack and all SERP features of one task

`GET task_get/advanced/<id>` in AI mode. No cost. Use it instead of S3 for the keywords of a local business. The task is the same task of S1: you do not post it again.

Keep for each item with `type: organic`: `rank_group`, `domain`, `url`, `title` (the same as S3). Keep for each item with `type: local_pack`: `rank_group`, `title`, `domain`, `cid`, `rating.value`, `rating.votes_count`.

- Tested on 2026-12-05 on a task for "dentist augusta" with a city `location_name`. The result had 3 `local_pack` items with `domain`, `phone`, `cid` and `rating`. It also had 10 organic items, an AI Overview, images and People Also Ask. The response was approximately 12 to 14 KB in AI mode. S3 for the same task had only the organic items.
- Send S5 in AI mode. With `noAiMode: true`, one response is 27 to 77 KB and comes inline (measured on 2026-12-05). In AI mode, check the row with the organic URLs (rule 5 of "Size of a SERP result and sub-agents"). AI mode removed the tag from S3 (tested on 2026-12-06).
- The local pack rank of the site is the `rank_group` of the `local_pack` item whose `domain` is the site host (with or without `www.`). If no item has the domain, compare the `title` with the business name (see the AI mode fact below). If the site is not in the local pack, the rank is empty.
- `rank_group` of an organic item counts only organic items. `rank_absolute` counts all items on the page. Use `rank_group` for `site_rank`, as in S3.
- The response has more items than S3, so it uses more agent tokens. Use S5 only for local businesses, or for keywords that need the SERP features. An example is People Also Ask for the public voice of Miracle Core.
- A result with an AI Overview text was 25 to 35 KB in AI mode. A result with a `popular_products` item was 61 KB and went to a file (tested on 2026-12-16). Product SERPs with an AI Overview were 30 to 80 KB in AI mode (tested on 2026-12-18). Give more than 2 S5 results to a sub-agent.
- AI mode has no `data.tag` in S5. Keep the task `id` next to the keyword.
- In AI mode, `local_pack` items can have `domain: www.google.com`, a Google `url` and no `cid`. Tested on 2026-12-18 with a country `location_code` in Poland: all 3 items. Then find the site's place by `title`, not by `domain`.

## Check a batch for poisoned results

Spam pages can replace the real results of a keyword. The default spam check (`resolve_poisoned_results`) restores most of them. Do this check after each batch, before you cluster the keywords. It uses only the signals of each row:

1. Count the organic URLs of each keyword. Normal results have 9 or 10.
2. Look at 3 results by hand. These are signs of poisoned results:
   - The `title` is the same as the URL, or it is empty.
   - Page 2 or sort URLs, for example `?page=2` or `?PAGEN_1=21`.
   - Feed URLs (`/feed/`), unknown look-alike domains of a brand, or many social posts for a shop keyword.
3. If more than half of the keywords have fewer than 8 organic URLs, or 2 of the 3 checked results have these signs, stop. Do not cluster the batch.
4. Make sure that the S1 request did not have `"resolve_poisoned_results": false`. Post the batch again with a new `run_id`. Tell the user the cost.
5. Post again only the rows that have the signs. A few rows with fewer than 8 URLs are normal, for example when a local pack or a video block takes space.

Do not use the number of clusters with one keyword as a sign. Tests on 2026-12-04 had clean results with 10 URLs on all rows. On sites with many places, products or entities, 67% to 94% of the clusters had one keyword. Different entities have different results. That is correct.

Tested on 2026-12-04: with `"resolve_poisoned_results": false`, a UK batch and a Ukrainian batch had 8 organic URLs on average and the signs above. With the default, the results had 10 URLs and normal titles.

## Normalize a URL

Do these steps before you compare URLs from different results. The script `cluster.mjs` in `seo-keywords` does the same steps.

1. Decode percent codes, for example `%D0%BA` to `к` and `%C3%BC` to `ü`. Use the Unicode form NFC. The SERP gives the encoded form, but Labs, the crawl and Search Console can give the decoded form.
2. Remove the protocol (`https://`) and `www.`. Change `youtu.be/<id>` to `youtube.com/watch?v=<id>`.
3. Remove the fragment (`#...`). Remove the query string, except in these cases. Else different pages become one URL.
   - `youtube.com/watch`: keep only the `v` parameter.
   - `play.google.com/store/apps/details`: keep only the `id` parameter.
   - `google.com/maps`: keep only the `cid` parameter.
   - A Shopify brand or type page (`/collections/vendors`, `/collections/types`): keep only the `q` parameter. These pages exist only with `q` (for example `/collections/vendors?q=carmencita`).
   - A search page or a script page: keep the query string. A search page has a path that ends with `/search`, for example `yelp.com/search`. A script page has a path that ends with `.php`, `.asp`, `.aspx`, `.jsp` or `.cfm`. Remove the tracking parameters (`utm_*`, `gclid`, `fbclid`, `msclkid`, `srsltid`). Sort the other parameters by name.
4. Remove the slash at the end. `/path` and `/path/` are one page.
5. Change the URL to lower case, except the value of the YouTube `v` parameter. YouTube video IDs are case-sensitive.

Write the URL as the SERP gives it into `top_urls`, or write the normalized form. Copy it from the response. Do not type it from memory.
