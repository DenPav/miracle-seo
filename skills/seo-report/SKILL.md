---
name: seo-report
description: Use to make the unified SEO report (one-file HTML in the client's site style, Markdown and CSV) from the audit, keywords, competitor gaps and content plan. The main problem of the business comes first, then severity. Also use for scheduled monitoring - weekly rank checks of the top keywords and a check that approved fixes are live. Run seo-setup first, then any of seo-audit, seo-keywords, seo-competitors, seo-content-plan.
metadata:
  version: 0.5.0
  suite: miracle
---

# SEO report

## Purpose

This skill joins the results of all SEO skills into one report for a client or a manager. It also runs the weekly monitoring: rank changes of the top keywords, and a check that approved changes are live on the site.

## Before you start

1. Read `.marketing/context/business.md`, `context/brand-voice.md` and `preferences.md`.
2. Read the files that exist in `.marketing/seo/`: `issues.csv`, `keywords.csv`, `keyword-map.csv`, `gaps.csv`, `content-plan.csv`, `serp-queue.csv`, `local-grid.csv`, `rank-history.csv`, `backlinks.csv`. Read `changes/log.jsonl`. Read the newest audit, local and links reports in `reports/`.
3. If no file exists except `business.md`, tell the user to run `seo-audit` or `seo-keywords` first.
4. Find the mode from the request:
   - "report", "summary", "send to the client": **report mode**.
   - "monitor", "weekly check", "rank changes", or a scheduled run: **monitoring mode**.

## Report mode

1. Get the visibility numbers with recipe L2 for the primary market, and for each other market in `keyword-map.csv`. Show each market in its own row. Do not add the numbers of the markets. Use a cached L2 result if it is less than 7 days old. This is shorter than the 30 days of the workspace contract, because the report shows the current visibility. The L1 cache of `seo-setup` does not replace L2: it keeps only 5 fields and no `pos_*` fields.
2. Find the site style with [site style](references/site-style.md).
3. Select the content with [report content](references/report-content.md):
   - The main problem of the site and, when it is near, the season. Both come first in the summary.
   - The 5 most important actions. The actions of the main problem come first.
   - The "Also check" advice: Search Console, Merchant Center (free listings, or the product data of 2 product pages), data that do not agree.
   - The issue count for each severity.
   - Visibility and rank changes.
   - The local results, for a local business.
   - AI Overviews and other sites in the results.
   - The 3-month content plan.
   - All open issues, sorted by severity, then by value.
   - The method and the limits, and a warning if the search data look wrong. Say if speed values are field data or a lab test only.
4. Fill [the HTML template](templates/report.html):
   1. Replace each `{{...}}` field.
   2. Escape each text value that comes from data files, web pages or APIs. Change `&` to `&amp;`, `<` to `&lt;`, `>` to `&gt;`, `"` to `&quot;` and `'` to `&#39;`. Titles, URLs and evidence can contain HTML. Unescaped, they can break the report or run a script.
   3. If a section has no data, remove its full `<section>` element. If the "Also check" list is empty, remove its `<div id="also-check">` element.
   4. Check that no `{{` is left in the file.
5. Write all report text in the brand voice and in the language of the user, also the `<title>`, the labels and the fix texts. The method section stays short and factual.
6. Write these files:
   - `reports/YYYY-MM-DD-seo-report.html`
   - `reports/YYYY-MM-DD-seo-report.md` with the same content
   - `reports/YYYY-MM-DD-issues.csv` and `reports/YYYY-MM-DD-plan.csv`, copies of the open rows. The data can have characters outside ASCII, for example "é", "—" or "™". Then start these 2 files with a UTF-8 byte order mark, so that Excel shows them correctly. Do not add it to the files in `seo/`.
7. If `reports.formats` in `preferences.md` has `xlsx` and your agent tool can make XLSX files, also write one XLSX file with a sheet for each CSV.
8. Tell the user where the files are. Give the main problem and the 5 actions in the chat.

## Monitoring mode

Follow [monitoring](references/monitoring.md):

1. Check the ranks of the top 100 keywords with SERP batches.
2. Compare them with the last check. Find the keywords that moved 3 positions or more (Miracle SEO rule). A rank is from one location and one device.
3. If `own_data` has `gsc`, read Search Console: clicks, impressions and position, and the Manual actions and Security issues reports.
4. Check that each change with `status: published` in `changes/log.jsonl` is live on the site. Set `verified` or tell the user.
5. Write `reports/YYYY-MM-DD-monitoring.md`. Show the user only the important changes.

To run it every week, use the scheduled tasks of your agent tool, if it has them. Ask the user before you make a schedule.

## Data recipes

| Need | Recipe |
|---|---|
| Visibility in one market | L2 in `labs.md` |
| Ranks of the top keywords | S1, S2, S3 in `serp.md` |
| Exchange rate for the user's currency | web search (no DataForSEO cost) |
| Check that a change is live | O6 in `onpage.md` |

## Output

| File | Content |
|---|---|
| `.marketing/reports/YYYY-MM-DD-seo-report.html` | One-file report in the site style |
| `.marketing/reports/YYYY-MM-DD-seo-report.md` | The same report in Markdown |
| `.marketing/reports/YYYY-MM-DD-issues.csv`, `-plan.csv` | Open issues and the plan |
| `.marketing/reports/YYYY-MM-DD-monitoring.md` | Monitoring result |
| `.marketing/seo/rank-history.csv` | Rank of each tracked keyword at each check |

## Rules

- Use only numbers from the workspace files and API responses. If data is missing, write that it is missing.
- Call each money value from search data "estimated search value", never income or revenue. Show a value above the value cap as "more than <cap>". The rules are in [keyword methods](references/_shared/methods.md). Mark each speed value as field data (Search Console) or "lab test only". TBT is a lab signal, not a Core Web Vital.
- Do not show a Miracle SEO rule (score, severity, threshold) or a common practice as a Google rule. Do not promise rankings.
- The HTML file must work alone. Do not load scripts or files from other servers. The logo can be a link to the site.
- Do not write secrets, tokens or personal data of customers into a report.
- Do not change the site.

## Related skills

- `seo-audit`, `seo-keywords`, `seo-competitors`, `seo-content-plan`: give the data.
- `seo-fix`: makes the fixes that the report recommends.
- `seo`: runs the full cycle and calls this skill at the end.
