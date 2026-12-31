---
name: seo-content-plan
description: Use to decide which pages to create, update, merge or remove in the next 3 months. Combines the keyword map, competitor gaps, audit issues and pages that lose traffic over months into one ranked plan for the team's capacity. Run seo-keywords first; seo-competitors and seo-audit make the plan better. To write a page from the plan, see seo-write. To build new page layouts, see seo-pages.
metadata:
  version: 0.5.0
  suite: miracle
---

# SEO content plan

## Purpose

This skill makes one ranked list of content work for the next 3 months. Each item is a new page, an update, a merge, a redirect or a removal. The list fits the capacity of the team and the size of the site. The other items go to a backlog.

## Before you start

1. Read `.marketing/context/business.md`, `context/brand-voice.md` and `preferences.md`.
2. Read the profile for each business type in `business_types`: [profiles](references/_shared/profiles/).
3. Read the input files that exist:
   - `seo/keyword-map.csv` (from `seo-keywords`). It is necessary. If it does not exist, tell the user to run `seo-keywords` first.
   - `seo/keywords.csv`, for the keywords of each cluster, their ranks and `peak_months`.
   - `seo/gaps.csv` (from `seo-competitors`). Optional.
   - `seo/issues.csv` (from `seo-audit` and `seo-keywords`). Optional.
   - `seo/serp-queue.csv`, for the top 10 of each keyword. Optional.
   - The crawl results of `seo-audit` and the XML sitemap, for the page check. Optional.
   - `seo/content-plan.csv` from an earlier run. Keep the items with a status after `planned`, and the IDs of all items.
4. If `content.items_per_month` in `preferences.md` is `ask`, ask the user: "How many pages can your team write or update in one month?" Save the answer.

## Procedure

### Step 1. Make the candidate items

Follow [candidates](references/candidates.md). Make one candidate for each:

1. Cluster with `action: create`, `optimize`, `merge` or `redirect`, or with `page_status: wrong_intent`. Also a cluster with `action: keep` and an `added_value` above 0: another keyword of the cluster ranks 4 to 20. Use that keyword as the primary keyword of the update.
2. Open gap with `gap_type: keyword`, `page_type` or `quick_win`. Also a `serp_feature` gap: an update when the site ranks for the keyword (`own_url` not empty), else the same as a `keyword` gap.
3. Open issue with `category: content` or `keywords` on a page that brings traffic, and open `local` issues of location pages.
4. Group of pages about the same topic (merge), or old page without traffic (prune).
5. Page that loses traffic. See step 2.

Skip keywords with `status: rejected` in `keywords.csv`. Keywords with `status: not_processed` are real keywords: you can use them (see [candidates](references/candidates.md)). Before each `new` item, do the page check in [candidates](references/candidates.md). Check that each target URL is live. If the page check changes an item, calculate its value again ("Recalculate after the page check" in [scoring](references/scoring.md)). Then select the primary keyword of each item ("Primary keyword of the item" in [candidates](references/candidates.md)). It matches the page type of the item. It is not always the keyword with the most volume. Then join near-duplicate candidates with the join rules. With 2 or more markets, use "Two or more markets" in [candidates](references/candidates.md).

After the first sort (Step 3), check each item of the 3-month plan and each reserved candidate by hand. Read the domains and titles of the top 10 of its primary keyword ("Page type of the top 10" and "Category target" in [candidates](references/candidates.md)). Then calculate the value and the score again.

### Step 2. Find pages that lose traffic

Follow [decay](references/decay.md).

- If `own_data` has `gsc`, compare the clicks of each page in the last 3 months with the 3 months before.
- Else, use `is_down`, `is_lost`, `is_up` and `is_new` of each page from recipe L8.
- Skip pages that were updated recently, pages that change by design and seasonal pages.

### Step 3. Score and sort

Follow [scoring](references/scoring.md). The score uses the added search value (what the work can add), the relevance, the chance to rank and the effort. All values use one scale in USD, with the value cap of [keyword methods](references/_shared/methods.md). Apply the site strength rule and the rules of the business-type profile. Then keep the candidates for the reserved monthly slots. Then apply the plan size limits to the other candidates.

### Step 4. Make the 3-month plan

1. Sort the items by score.
2. Put the reserved items in each month first ("Reserved monthly slots" in [scoring](references/scoring.md)).
3. Fill the other `items_per_month` slots of the current month by score, then the next month, then the month after. Set `due_month` and `status: planned`. If fewer than 7 days of the current month are left, start with the next month (Miracle SEO rule).
4. Move seasonal items to the month before their peak ("Season" in [scoring](references/scoring.md)). When the season of the site is near, the season item is the first item of the current month. First check that the business offers it. When the peak is the current month, page work is late: write the quick changes and plan the item for the next peak.
5. Put all other items in `status: backlog` with an empty `due_month`.
6. Keep the items of an earlier plan that have a status after `planned` (`briefed`, `drafted`, `approved`, `published`), with their status and month. If such an item has no month, use the current month. If a new check speaks against the item, keep it and tell the user.
7. Set the linked gaps and issues to `status: planned`.

Write `seo/content-plan.csv`. Write `est_value` and `added_value` in USD.

### Step 5. Show the plan and ask for approval

1. Look for clusters with `action: review` in the first 10 rows of the map. Name them first. They are not in the plan, because the user must first decide which page to keep.
   Then show the plan for the current month as a table. The columns are: action, page or topic, primary keyword, monthly searches, rank now, estimated added search value, effort. Effort comes from the action: `update` and `redirect` are low, `merge` is medium, `new` is high.
2. Show values in the user's `currency` with "approximately" and the USD value. Use the rules in the [workspace contract](references/_shared/workspace-contract.md), rule 5. Show a value above the value cap as "more than <cap>". Show a value below 1 unit of the currency as "less than 1", for example "less than £1". For a comparison item, add "near the decision; low search volume". Add the sentence about the value from "Estimated search value" in [keyword methods](references/_shared/methods.md). Under the table, say that the item values do not add up to an income. The site will not get all these positions at the same time. Never call the value income.
3. Show prune items as a separate list. For each item, show the first action that fits: improve, merge or remove.
4. Ask the user to approve, remove or move items.
5. Set `status: rejected` for removed items. Do not delete them. If the user says that the keyword is not about the business, also set `status: rejected` for it in `keywords.csv`.
6. Write `reports/YYYY-MM-DD-content-plan.md`. Start with the season when it is near (month, keywords, searches). When it is late (the peak is now), give the quick changes and the month when the work for the next peak starts. If there is no monthly data, say that the season was not checked. Then the 3 months, the local tasks of this month (local business), the size of the backlog and the number of dropped candidates. In Markdown tables, write joined sources with " + ", not with `|`.
7. Recommend `seo-write` for the first new page or update, and `seo-fix` for merges and redirects. `seo-fix` recommends each redirect with source and target, and the user makes it. If the plan has no `new` item in the 3 months, say that `seo-pages` has no work now.

## Data recipes

| Need | Recipe |
|---|---|
| Pages and their traffic changes | L8 in `labs.md` |
| Metrics for keywords without data, and `monthly_searches` for the season rule when `keywords.csv` has no `peak_months` | L10 in `labs.md` |
| Search value of the full site, for the value cap | L2 in `labs.md`; use the cache of `seo-report` or `seo-setup` (L1) if it is less than 30 days old |

## Output

| File | Content |
|---|---|
| `.marketing/seo/content-plan.csv` | All items with action, score, month and status |
| `.marketing/reports/YYYY-MM-DD-content-plan.md` | The plan for 3 months |

The file formats are in the [workspace contract](references/_shared/workspace-contract.md).

## Rules

- One cluster gets one page (common practice). Do not plan 2 pages for the same cluster or for near-duplicate keywords.
- Do not plan a new page when a page for the topic exists. Plan an update (common practice).
- Do not plan the removal of a page with traffic or backlinks. Plan an update or a merge (common practice).
- Removal is the last option: improve first, then merge, then remove. A removed page with no equivalent page returns 404 or 410. Never redirect it to the home page or to an unrelated page (Google).
- Do not plan service + town pages or other template pages that differ only by a town, product or keyword. Google calls this doorway abuse or scaled content abuse. Each page needs its own real content.
- Do not plan one page for each variation of a question. Google says that such pages, made mainly to change the ranking or the AI answers, are scaled content abuse. Answer the variations on one page.
- The scores, thresholds and multipliers are Miracle SEO rules. Do not show them as Google rules.
- The values are estimates for sorting, not income. Say this in the report.
- Do not change the site.

## Related skills

- `seo-keywords`: makes the keyword map. Necessary.
- `seo-competitors`: adds the gaps.
- `seo-audit`: adds the content issues.
- `seo-write`: writes the brief and the draft for each item.
- `seo-pages`: builds a new layout or template when a page type is missing.
- `seo-fix`: recommends merges and redirects with source and target. The user makes them.
