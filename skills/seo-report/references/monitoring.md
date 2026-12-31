# Monitoring

## 1. Select the tracked keywords

1. If `seo/rank-history.csv` exists, use its keywords with their `location_code` and `language_code`.
2. Else, take the 100 keywords with the highest estimated value from `keywords.csv`. Calculate the value with "Estimated search value" in [keyword methods](_shared/methods.md). Skip keywords with `status: rejected`. Use one keyword for each cluster first, then the next best.
3. Use the market of each keyword row. If the site has 2 markets, a keyword can have 2 rows.

## 2. Check the ranks

Use the SERP recipes in `serp.md`:
1. Make a `run_id` that is unique for the DataForSEO account, for example `mon-example-com-20261204T0900`. Other projects on the same account can post tasks on the same day.
2. Post all keywords with recipe S1, in calls of 25 tasks. Send 100 tasks in one call only when your tool saved such a response to a file before (see S1 in `serp.md`). Put `<run_id>|<keyword_id>` in `tag`. Use the `keyword_id` of the keyword in `serp-queue.csv`. If the keyword has none, use `m` and 4 digits, for example `m0001`. Use the same location parameters as the keyword run of `seo-keywords`. Cost: 1 SERP task for each keyword, for example 100 tasks for 100 keywords. Estimate it with the current prices. Follow "Spend approval" in [costs](_shared/dataforseo/costs.md).
3. Copy the task `id` and its `data.tag` of each task from the S1 response text, as a pair. Never type an ID from memory. Check: one pair for each task, and each tag one time. Wait approximately 5 minutes. If you lost the S1 response, use S2 and only the items with your `run_id`.
4. Get the results with S3 in full mode. Check that `data.tag` is the tag of the row. Keep only `site_url` and `site_rank` for the user's domain and its `subdomains`.
5. If the results look wrong (most rows have fewer than 8 organic URLs), stop. Do not write the ranks. Tell the user.

Without sub-agents, do 50 keywords in one run. The next run continues with the other keywords.

Write one row for each keyword to `seo/rank-history.csv`:

| Column | Note |
|---|---|
| `date` | date of the check |
| `keyword` | |
| `location_code` | |
| `language_code` | |
| `site_url` | empty if the site is not in the top 10 |
| `site_rank` | empty if the site is not in the top 10 |

The SERP check covers only the top 10. A keyword outside the top 10 shows as empty.

The rank is from one location and one device. Real users can see different results, and local results change with the location of the searcher. Search Console gives the average position of all real searches.

## 3. Find the changes

Compare each keyword with its last check in the same market. The limit of 3 positions is a Miracle SEO rule:
- Moved into the top 10, or up 3 positions or more: good change.
- Left the top 10, or down 3 positions or more: bad change.
- Different `site_url` than last time: possible cannibalization (common practice). Tell `seo-keywords`.

## 3a. Check Search Console

Do this step only if `own_data` in `business.md` has `gsc` and your agent tool has a Search Console connection. Use only tool calls that you tested. Use complete days only: Search Console has no full data for the last days.

1. Compare the clicks, the impressions and the average position of the last 28 days with the 28 days before. Compare phones and desktops apart. Report the pages with the largest loss of clicks. First decide if it is a rank loss or only a click loss ("Clicks fall, but the rank does not" in [keyword methods](_shared/methods.md)).
2. Read the Manual actions and the Security issues reports, if the connection gives them. Each entry is a `blocker` issue. If the connection does not give them, tell the user to look at these 2 reports in Search Console.
3. If the connection gives data for AI features (AI Overviews and AI Mode), report the clicks, the impressions and the CTR. Else, tell the user to open the Generative AI performance report in Search Console.
4. Look at the Google Search Status Dashboard. If a core update or a spam update ran in the last 8 weeks, follow "Google updates" in [keyword methods](_shared/methods.md). Write the dates of the update in the report.

## 4. Check that changes are live

For each line in `changes/log.jsonl` with `status: published`:
1. Send recipe O6 for the URL. Cost: 1 call for each page.
2. Compare the field in the response with the `after` value. Example: `meta.title` for a `meta_title` change.
3. If they are the same, set the status of the change to `verified`. Set the status of the linked issue in `issues.csv` to `verified`.
4. If they are not the same, tell the user. The CMS cache or a plugin can hide the change.

## 5. Report

Write `reports/YYYY-MM-DD-monitoring.md` with the good changes, the bad changes, the Search Console results and the change checks. Show the user only the bad changes, the failed change checks and each manual action or security issue, in 5 lines or fewer.
