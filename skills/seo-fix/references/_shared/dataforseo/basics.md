<!-- Generated from shared/dataforseo/basics.md of the Miracle project. Do not edit this copy. -->

# DataForSEO: how to call the API

Use these rules for each DataForSEO call in each skill of the Miracle suite.

## Connection

1. Use the DataForSEO MCP server, version 3. Its main tools are `api_request` and `docs_search`.
2. The hosted server (`https://mcp.dataforseo.com/v3/mcp`) is the preferred option. A self-hosted server (package `dataforseo-mcp-server`, version 3) has the same tools and the same responses. All recipes work with both.
3. The agent tool can show the tool names with a prefix, for example `mcp__dataforseo__api_request`. Use the tool that ends with `api_request`.
4. To test the connection, send `GET /v3/appendix/user_data`. Status code `20000` tells you that the connection is good.
5. Some DataForSEO tools can have other names, for example names that start with `serp_` or `dataforseo_labs_`. If no tool ends with `api_request`, the user has the old version 2 server. It is deprecated. Tell the user to update to version 3. Show the steps in the `seo-setup` skill.
6. If no DataForSEO tools are available, stop. Tell the user to connect the DataForSEO MCP server. Show the setup steps from the `seo-setup` skill.
7. Do not ask the user for the DataForSEO password in chat. Do not write credentials into files in the project.
8. Send all DataForSEO calls through the MCP tools. Do not call the API with `curl`, a script or another HTTP tool. Do not read environment variables, credential files or MCP configuration files to find the login. These rules are also for each sub-agent. Write them into the task text of each sub-agent. Tested on 2026-12-05: a sub-agent tried to read the credentials to send `curl`, and the permission system stopped it.

## Request format

- Send `POST` with a JSON array of task objects: `[{ ... }]`.
- A `live` call accepts only one task. A `task_post` call accepts up to 100 tasks.
- Limits for each account: 10,000 calls in one minute and 30 calls at the same time.
- Keep the default AI mode. It gives a short response.
- Use `noAiMode: true` only when a recipe tells you to. Full responses can be very large.

## Response format (AI mode)

This section describes the MCP server output that we saw in tests on 2026-11-24 and 2026-11-25. The API documentation does not describe the AI mode.

```json
{ "status_code": 20000, "status_message": "Ok.", "total_count": 7713, "items": [ ... ] }
```

- `status_code` 20000 means success. Any other code is an error. Read `status_message`.
- `total_count` is the number of results in the database. `items` has only the page that you asked for.
- Exception: for `domain_rank_overview` without a location, `total_count` gives only the row count of this response.
- The AI-mode response has no `cost` field. Use the estimate from `costs.md`.
- The AI-mode response shows only the first task. For a call with many tasks, or for a list endpoint such as `tasks_ready`, use `noAiMode: true`. The recipe tells you when.
- AI mode can cut a list without an error. Tested on 2026-12-04: Google Ads search volume (recipe K1) returned 10 of 71 keywords in AI mode, at the full price. Labs gave all rows in AI mode (L10: 12 of 12, tested on 2026-12-05). Send K1 and the endpoints of the Keywords Data API with `noAiMode: true`. If an AI-mode list has exactly 10 items and you asked for more, send the call again with `noAiMode: true`.

### AI mode can hide `false`, `0` and `null` values

The AI mode removes many fields that have the value `false`, `0` or `null`. A missing field is not the same as "no problem". Tested on 2026-12-04:
- On-Page summary (O2): AI mode showed only the `true` site checks. The full response also had `test_canonicalization: false`, `test_www_redirect: false` and `start_page_deny_flag: false`. It also removed `pages_in_queue: 0` and all page checks with 0 pages.
- Labs: rows without `keyword_difficulty` and `is_another_language` in AI mode have the value 0 or `false` in the full response. Labs subdomain rows had no `pos_1` when the count was 0.
- Lighthouse: `cumulative-layout-shift` and `total-blocking-time` with the value 0 were not in the response.
- Coordinates: AI mode rounds `latitude` and `longitude` to 3 decimals (approximately 100 m). The full response has 7 decimals.

Rules:
1. When a recipe needs a `false` value, a 0 value or exact coordinates, send the call with `noAiMode: true`. The recipe tells you when.
2. In AI mode, read a missing boolean as `false` and a missing count as 0 only when the recipe says so.
3. Do not write 0 into a CSV cell for a missing metric such as `keyword_difficulty`. Write an empty cell. 0 often means "no data".

## Context size: the most important rule

Each response comes to the agent in one of 2 ways. Inline: the full text comes into your context. As a file: the tool saves it and gives you the path. The tool selects the way, not you. Every response can come inline. Plan for it.

Measured on 2026-12-05 in Claude Code: responses up to approximately 100,000 characters came inline. L8 with 100 rows (approximately 90 KB) and L1 with 76 rows (approximately 35 KB) came inline. L4 with 100 rows (approximately 425 KB) and S1 with 100 tasks (approximately 101 KB) went to a file. Other agent tools can have a different limit, or show all responses inline. A JSON response of 90 KB used approximately 45,000 tokens (measured).

Responses of 30 to 100 KB are the worst case. They come inline, fill the context, and you cannot read them with `jq`. Tested on 2026-12-04 and 2026-12-05: agents copied rows by hand from such responses.

Rules:
1. Select a `limit` whose response is below approximately 30 KB (the "inline limit" in the table). Get the next rows with `offset`. Each Labs and Backlinks call has a price for each request, so more calls cost more. Tell the user.
2. Use a large `limit` only when you have a shell with `jq`. Also, your tool must have saved a response of this recipe to a file in this run. The response must be clearly larger than 100 KB.
3. If a response comes inline, read only the fields of the recipe. Copy values only from the response text. Do not type them from memory. After you write the rows, compare the row count and 2 or 3 values with the response.
4. Give a large job to a sub-agent with a small task: the sub-agent reads the responses and writes only the rows to a file. Then the main context gets only the file.

"Measured" in the table is a test on 2026-12-05 in Claude Code. "Expected" is a calculation from the size, not a test.

| Recipe | Size (AI mode, unless the row says full mode) | Inline in Claude Code | Inline limit (below 30 KB) |
|---|---|---|---|
| L1 markets | 0.5 KB for each market | measured: 76 rows (35 KB) inline | all rows (`limit: 1000`); read only the fields of the recipe |
| L2 overview | one item, a few KB | expected inline | 1 call |
| L3 competitors | 2.3 to 3 KB for each row | measured: 20 rows (45 to 60 KB) inline | 10 |
| L4, L9, L11 keywords | 3 to 4.7 KB for each row | measured: 100 rows (approximately 425 KB) to a file | 7 |
| L5 suggestions, L10 overview | 1.3 to 1.6 KB for each row | measured: `limit: 50` (17 to 80 KB) inline | L5: `limit: 50` in a sub-agent (see L5 in `labs.md`); L10: 15 without a sub-agent |
| L6 intent, L7 difficulty | not measured; few fields for each keyword | expected inline for 100 keywords | 100 keywords |
| L8 pages | 0.9 KB for each row | measured: 100 rows (approximately 90 KB) inline | 30 |
| L12 SERP competitors (20 keywords) | 1.2 KB for each row | expected inline (20 rows, approximately 24 KB) | 20 |
| L13 subdomains | 0.8 KB for each row | expected inline | 20 |
| K1 Google Ads volume (full mode) | 1.8 KB for each keyword | expected to a file (145 keywords, approximately 260 KB) | none: each call has one charge for 1 to 1,000 keywords, so send all keywords in one call. If it comes inline, give the call to a sub-agent that writes `keyword`, `search_volume`, `cpc` and `competition_index` to a file |
| S1 SERP tasks (full mode) | 0.8 to 1.1 KB for each task | measured: 25 tasks (25 to 30 KB) inline; 100 tasks (approximately 101 KB) to a file | 25 tasks |
| S2 tasks ready (full mode) | approximately 0.7 KB for each task | measured: 70 tasks of all runs (approximately 50 KB) inline | not under your control: the list has the tasks of all runs of the account |
| S3 one SERP result | approximately 5 KB; full mode 4 to 35 KB | measured: inline, also in full mode | 1 result for each call |
| S4 one SERP result now | approximately 5 KB | expected inline | 1 keyword for each call |
| S5 one SERP result with all features | 12 to 14 KB; full mode 27 to 77 KB | measured: full mode inline for 33 of 36 results | 1 result for each call, AI mode |
| O2 crawl summary | 3 KB; full mode 5 KB | expected inline | 1 call |
| O3, O4, O8 pages | 6 to 12 KB for each page (23 to 25 KB with long hidden texts) | measured: 1 to 3 pages (7 to 20 KB) inline | 2 to 3 |
| O6 one page now | 6 to 12 KB | expected inline | 1 page |
| O7 Lighthouse, 3 audits | 8 KB | expected inline | 1 page for each call |
| M2 one Maps result | 20 to 35 KB | measured inline (grid sub-agents) | 1 result for each call |
| M3 Maps search now (`depth: 10`) | 20 to 35 KB | measured inline | 1 call |
| G1 profile | 4 KB | expected inline | 1 place |
| R2 reviews | 1.5 KB for each review | expected inline (50 reviews, approximately 75 KB) | not under your control: `depth` sets the count. Read 50 reviews in a sub-agent |
| B2 referring domains | 0.9 KB for each row | measured: 30 rows (approximately 25 KB) inline | 30 |
| B3 link gap | 1.7 to 3 KB for each row | expected inline for 10 rows | 10 |
| B4 and `bulk_spam_score` (full mode) | approximately 0.13 KB for each target | measured: 94 targets (approximately 12 KB) inline | 100 targets |
| `appendix/user_data` (full mode) | approximately 440 KB | expected to a file | do not read it inline; read `money.balance` with `jq` |

How to read a saved file:
- Use `jq`. Read only the fields of the recipe.
- Some agent tools save the response in a wrapper: the file starts with `[{"type":"text","text":"`. Then start the `jq` filter with `.[0].text | fromjson | `. Example: `jq '.[0].text | fromjson | .tasks[0].result[0].items[] | .keyword_data.keyword' <file>`.

Procedure for each list call:
1. Ask for 100 rows or fewer in each call (`limit`).
2. Use `filters` and `order_by` to get the most useful rows first.
3. After each call, write the rows that you need to the CSV file. Keep only the columns in the workspace contract.
4. Save the call in `research-log.jsonl`.
5. If the response is a file, read it with a JSON tool such as `jq`. Do not read the full file into your context.
6. Get the next page with `offset` only when the task needs more rows.
7. Ask for the rows that you need, not more.

## Filters

Labs endpoints accept up to 8 filter conditions. Join the conditions with `"and"` or `"or"`.

```json
"filters": [["keyword_data.keyword_info.search_volume", ">", 50], "and", ["ranked_serp_element.serp_item.rank_group", "<=", 20]]
```

All Labs endpoints accept these operators: `<`, `<=`, `>`, `>=`, `=`, `<>`, `in`, `not_in`, `regex`, `not_regex`. Keyword endpoints also accept `like`, `not_like`, `ilike`, `not_ilike`, `match`, `not_match`. Domain and page endpoints (`competitors_domain`, `relevant_pages`) do not accept them. Each recipe uses only the operators that its endpoint accepts.

Sorting: `"order_by": ["keyword_data.keyword_info.search_volume,desc"]`. You can use a maximum of 3 sorting rules. Each endpoint has its own default sorting rule. The recipes tell you when the default is important.

## Locations and languages

- Each market is a pair: `location_code` and `language_code`. Examples: `2840` + `en` (United States), `2276` + `de` (Germany), `2826` + `en` (United Kingdom).
- To find the markets of a domain, send Domain Rank Overview without a location. See `labs.md`, recipe L1.
- To find a code, send `GET /v3/dataforseo_labs/locations_and_languages` (no cost). It lists the countries that Labs supports and the languages for each country. Labs has data at country level only. The response is approximately 60 KB. Read it with `jq` for one country.
- Send domains in `target` without `https://` and without `www.`.
- Many town names repeat in other regions. Before a call for a town (K1, S1 with `location_name`, M3), do the town check in K1 (`labs.md`).

## Live or task mode

| Mode | Use it when | Note |
|---|---|---|
| `live` | You need the result now. Small jobs. | Labs has only live mode. |
| `task_post` + `task_get` | Big jobs, SERP batches, site crawls. | Less cost for SERP. On-Page crawls use only this mode. |

Task mode procedure:
1. Send `task_post`. Keep the task `id` from the response.
2. Wait. Check that the tasks are ready before you get the results. See "Task readiness" in `serp.md`.
3. Get the result with `task_get` or with the result endpoints of the module.

## Access errors

If the response tells you that the account has no access to a module, stop that step. Show the user the error message from the response. Continue with the other steps.

Do not use the fields `backlinks_subscription_expiry_date` and `llm_mentions_subscription_expiry_date` from `/v3/appendix/user_data`. The documentation marks them as deprecated, because these subscription formats were removed.

## Errors

Source: the `appendix/errors` documentation page. These are the codes that the recipes can get.

| Code | Meaning | Action |
|---|---|---|
| 20100 | Task created | Success for `task_post`. Keep the task `id`. |
| 40601 | Task handed: the task is not in the queue yet | The task is not ready. Wait and try again. Follow "Task readiness" in `serp.md`. |
| 40602 | Task in queue | The task is not ready. Wait and try again. Follow "Task readiness" in `serp.md`. |
| 40103 | Task execution failed | Post the task again. It is a new charge. |
| 40401 | Task not found | Check the task `id`. |
| 40403 | Results expired (the task is older than one month) | Post the task again. |
| 40000 | More than one task in a `live` call | Send one task in each call. |
| 40006 | More than 100 tasks in one call | Send 100 tasks or fewer. |
| 40102 | No search results | This is not an error in your request. Write that there is no data. |
| 40104 | The account is not verified | Tell the user to complete the verification in the DataForSEO dashboard. |
| 40200, 40210 | Payment required, or the balance is too low | Stop all calls. Tell the user to add funds. |
| 40202, 40209 | Too many calls in one minute, or more than 30 calls at the same time | Wait 60 seconds. Then send fewer calls at the same time. `appendix/user_data` has its own limit of 6 calls in one minute for the account (`rates.limits.minute.appendix.user_data`, read on 2026-12-16). Other sessions on the same account count too. |
| 40203 | The daily cost limit of the account is reached | Stop. Tell the user that they can change the limit in the DataForSEO dashboard. |
| 40501, 40503, 40506 | Invalid field, invalid body or unknown field | Read `status_message`. Correct the request. Do not send it again without a change. |
| 40504 | The two domains have more than 10 million common keywords | Use different domains. |
| 50301, 50303, 50401 | Third-party service problem, update in progress, or live timeout | Wait some minutes. Try one more time. Then stop and tell the user. For Lighthouse (O7), first compare `finalUrl` with `requestedUrl`: a redirect of the site also gives 50301. Then do not try again (`onpage.md`). |
| 50000, 50001, 50304 | Internal error | Stop that step. Tell the user to contact DataForSEO support. Exceptions: for one Lighthouse page, test the next page of the same type (O7). For L12, remove `order_by` (L12). |

## Log and cache

Before each call:
1. Make the `params_key`. Sort the request fields by name. Join them as `field=value` pairs with `;`. Do not include `tag`. For a list field, write `field=[N:<hash>]`. N is the number of items. `<hash>` is the first 8 hex characters of the SHA-1 hash of the items joined with `|`. Then two lists of the same size give different keys. An item that is itself a list (for example a filter condition) is its compact JSON text, without spaces: `["main_domain","<>","example.com"]`. The operators `and` and `or` are items too.
2. Look in `.marketing/research-log.jsonl` for the same `endpoint` and `params_key`.
3. If the data is not too old (see the workspace contract), use the cached file.

After each call:
1. Write the rows that you need to `.marketing/cache/<endpoint-slug>/<YYYY-MM-DD>-<params-key-slug>.json`. Make the slug with the rules in the workspace contract ("Cache file names"). Then two calls with a different `offset` do not write the same file. A sub-agent saves the response that it got. When the tool saved a file, save the full JSON without the fields of persons (`profile_name`, `profile_url`, `profile_image_url`, `user_profile`, `author` of reviews and of `responses`). Also remove the text of owner and developer answers. Else save a JSON list of the kept fields, with the field names of the recipe. Never use short or new key names. Never save names of persons. Replace the names of persons in review texts with `[name]` before you save (workspace contract, rule 11).
2. Add one line to `research-log.jsonl` with the estimated cost. Write `endpoint` as the full path with `/v3/`, as in the example of the workspace contract.

The AI-mode response has no `cost` field, so the log has estimates only. For a large run, read `money.balance` from `user_data` before and after the run. Use `noAiMode: true`. The response is approximately 440 KB, so read it with `jq`. The difference is the real cost only when no other run uses the account at the same time. Else add the `cost` values of full-mode responses.

## Cost control

1. Before you start a group of calls, calculate the estimate from the current prices. See "Estimate" in `costs.md`.
2. Before a large batch, follow "Spend approval" in `costs.md`: show the estimate and wait for approval.
3. At the end of the run, show the total estimated cost.
