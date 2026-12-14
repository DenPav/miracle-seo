# Cycle

## Sequence

| # | Skill | Needs | Main cost driver | Estimated time |
|---|---|---|---|---|
| 1 | `seo-setup` | — | a small number of Labs calls, plus 1 call for each fallback (L12, M3) | 5 minutes and the questionnaire |
| 2 | `seo-audit` (start the crawl) | setup | the crawl pages (`max_crawl_pages`) and the speed tests; JavaScript costs much more for each page; less for a small site | 30 to 90 minutes for 1,000 pages (a site behind a firewall or with rate limits is slower) |
| 3 | `seo-keywords` | setup | the SERP batch (1 task for each keyword; each Google organic task costs 2 times the base `serp.task_post` price because of the default spam check, see [costs](_shared/dataforseo/costs.md)) and the Labs calls; local: 1 K1 call for each town (maximum 3), and 1 for each county or city fallback | 20 minutes, plus SERP batches |
| 4 | `seo-audit` (read the results) | the crawl is finished | included in step 2 | 10 to 30 minutes |
| 5 | `seo-competitors` | the page map of `seo-keywords` (Step 6) | approximately 14 Labs calls for 3 competitors; a small local business 8 calls, plus 1 K1 call for the local volume of new gap keywords | 5 to 10 minutes |
| 6 | `seo-local` (only for local businesses) | setup | the Maps grid: locations × keywords × 25 tasks (Maps tasks have no spam-check factor); plus profile and review tasks. Use the counts in `seo-local` Step 2. | 15 minutes, plus 10 minutes for each more location |
| 7 | `seo-links` (when needed) | setup | 10 to 14 Backlinks calls | 5 minutes |
| 8 | `seo-content-plan` | keywords; better with competitors and audit | a few Labs calls | 5 minutes |
| 9 | `seo-report` | any of the above | a few calls | 5 minutes |

Estimate each step with the current prices. See [costs](_shared/dataforseo/costs.md). These steps cost the most: the SERP batch and K1 local volume (`seo-keywords`), the crawl (`seo-audit`), the Maps grid and the Backlinks calls. JavaScript makes the crawl much more expensive. The SERP batch estimate is: keywords × 2 × base `serp.task_post` price. The factor 2 comes from the spam check, which is on by default. Measured on 2026-12-07: 100 tasks cost 0.12 USD at a base price of 0.0006. Monitoring tasks of `seo-report` use the same factor. A full run can make more calls than the estimate. Add a margin.

The full cycle is a large spend. Follow "Spend approval" in [costs](_shared/dataforseo/costs.md). The approval of the plan is the approval for its steps.

Small site (fewer than 100 pages): use the smaller counts of each skill. The crawl of a small site has 100 pages, not 1,000. A small local business uses the small competitor step (8 calls). Do not show the full-site total to the owner of a small site.

Local businesses: the cost grows with the number of locations. For more than 5 locations, ask the user to select up to 5 for this run.

A second language in the same country (for example Ukrainian and Russian in Ukraine): a second `seo-keywords` run costs the same again. It is a second SERP batch with its Labs calls. Ask the user first. Offer it only when the site has pages in that language, or the user asks. Another country with the same language uses the same pages: do not offer a second run for it.

## Agent tokens and time

Agent tokens are the work of the AI model: it reads each API response and writes the files. They come from the user's AI plan or API account, not from the DataForSEO balance. Most owners cannot judge a token number. Always say the time and the work in plain words next to the number.

Measured in tests on 2026-12-04 to 2026-12-07:

| Step | Agent tokens | Example |
|---|---|---|
| SERP step of `seo-keywords` (organic top 10) | approximately 4,800 to 16,000 for each keyword (2026-12-07: 11,400 and 16,100) | 150 keywords: 0.7 to 2.4 million |
| SERP step of a local business (top 10 with the local pack) | approximately 12,000 to 17,000 for each keyword | 150 keywords: 1.8 to 2.6 million (measured: 2.3 million for 142 keywords) |
| Maps grid of `seo-local` | approximately 4,000 to 15,000 for each grid point (one point with 10 places is 20 to 35 KB) | 3 keywords for 1 location (75 points): 0.3 to 1.1 million |
| Full cycle with 100 SERP keywords (setup to report, with the waits for the crawl and the SERP tasks) | 1.8 to 3.5 million in all | 3 tests on 2026-12-07: 2 to 3 hours; the keyword step 35 to 45 minutes |

Tell the user the token range and the time before the run, and again before each big batch. The full range for one SERP keyword is 6,000 to 16,000 tokens. Small sub-agent batches (10 keywords, see `serp-batches.md` of `seo-keywords`) keep the use at the low end. If the user wants to use fewer tokens, offer a limit of 100 SERP keywords: approximately one third fewer tokens.

Start `seo-competitors` only after `seo-keywords` has written `keyword-map.csv`. It needs the map to remove gaps that the site already covers.

## Work steps after the cycle

| Skill | Approval |
|---|---|
| `seo-fix` | each batch of up to 50 changes |
| `seo-write` | each draft |
| `seo-pages` | each new page |

## Weekly

`seo-report` in monitoring mode: 1 SERP task for each keyword (100 tasks for 100 keywords). The weekly period is a Miracle SEO rule.
