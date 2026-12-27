---
name: seo
description: Use when the user wants SEO done end to end, asks "what should I do next for SEO", or wants the status of their SEO work. Checks what is done in the .marketing workspace, runs the Miracle SEO skills in the correct sequence (setup, keywords, audit, competitors, content plan, report), then the approved writing and fixes, with one spend approval for the full cycle. For one task only, use the specific seo-* skill.
metadata:
  version: 0.3.1
  suite: miracle
---

# SEO

## Purpose

This skill runs the full SEO cycle. It reads the workspace, finds what is missing or old, and starts the other Miracle SEO skills in the correct sequence. It gives the user one plan, one spend question and one report.

## Before you start

1. Look for `.marketing/` in the project folder. If it does not exist, start with `seo-setup`.
2. Read `context/business.md`, `preferences.md`, `research-log.jsonl` and the files in `seo/`.
3. Make the status table in [status](references/status.md). It shows each step, the date of its last run and if it is old.
4. Find which skills are installed. If a skill is not installed, tell the user the install command in [status](references/status.md).

## Procedure

### Step 1. Show the status and the plan

1. Show the status table. If `.marketing/core/` exists, add one line under the table: the Core files and the count of draft main items. See [read Core files](references/_shared/core/read-core.md). Do not do the confirmation step here. The first selected skill that uses Core items does it for the main items of all selected skills.
2. Select the steps that are missing or old. Use the sequence in [cycle](references/cycle.md).
3. Add `seo-local` if `business_types` has `local`. If `locations` has entries but `business_types` has no `local` (an online-first shop), offer `seo-local` as an option for up to 5 locations. Do not offer it for locations that have their own website (`own_other_sites` in `business.md` with `kind: location_site`). Their local work belongs to the project of that website.
4. Add `seo-links` if the user asks for links, or one time each quarter (Miracle SEO rule). In the first cycle, offer it as an option.
5. `markets` can have a second language for the same country. If the site has pages in that language, offer a second `seo-keywords` run for it. Show the other countries with the same language from the market list of `seo-setup` (keywords and value) in one line. Add one only if the user asks.
6. Calculate the total estimated cost of the selected steps. Count the calls, tasks and crawl pages of each step (see [cycle](references/cycle.md)). Multiply them by the current prices in [costs](references/_shared/dataforseo/costs.md). The cost of `seo-local` and of local keywords changes with the number of locations.
7. Tell the user the agent work in plain words, not only as a token number. See "Agent tokens and time" in [cycle](references/cycle.md). Say 3 things. First, what the tokens are: the work of the AI model that reads the search results. They come from the user's AI plan or API account, not from the DataForSEO balance. Second, the approximate time of the full run. Third, the token range: approximately 6,000 to 16,000 tokens for each SERP keyword, and 4,000 to 15,000 for each Maps grid point. Example: "The keyword step reads the Google results of 150 searches. This is approximately 0.9 to 2.4 million tokens of AI model work and approximately 50 to 70 minutes."
   - If the user wants to use fewer tokens, offer a limit of 100 SERP keywords instead of 150. Do not offer a smaller limit on your own initiative to save tokens: more keywords give a better map.

### Step 2. Get one approval

Show the plan as a list: what it gives, estimated cost, estimated time. Show the current balance. Use plain words for each step, for example "Check the site for technical problems". Put the skill name in brackets after it. Show the cost in USD. Ask: "Run all, select steps, or stop?"

Follow "Spend approval" in [costs](references/_shared/dataforseo/costs.md). The approval of the plan is the spend approval for these steps in this run, with the estimates shown. A later batch that is much larger than the plan said needs a new approval.

### Step 3. Run the analysis steps

Run the approved steps in the sequence of [cycle](references/cycle.md). For each step:
1. Follow the instructions of that skill.
2. Do not ask the questions of that skill again when `preferences.md` has the answer.
3. After the step, write one line of result to the user.
4. If a step stops (for example the crawl is still running, or SERP batches need a new session), save the state. Tell the user how to continue: "Write 'continue seo'."

`seo-audit` starts a crawl that takes time. Start it early. Run `seo-keywords` and `seo-competitors` while the crawl runs. Run `seo-competitors` after the keyword review of `seo-keywords`, so that it skips the keywords that the user rejected.

### Step 4. Make the plan and the report

1. Run `seo-content-plan`.
2. Run `seo-report` in report mode.
3. Show the 5 most important actions of the report. Say first the main problem: the main reason why the site does not get the result that the owner wants. Examples: in the organic top 3 but in no map pack; a very slow mobile page; no page of the main offer. Say why the first action is first. Use "Main problem" in [keyword methods](references/_shared/methods.md).
4. A season can be near (see "Season" in [keyword methods](references/_shared/methods.md)). Example: gifts in November and December for a shop. Then say it now, and name the season item of the plan.

### Step 5. Offer the work steps

Ask the user which work to start now. These steps change the site or write content, so each one has its own approval:
- `seo-fix`: the next batch of fixes.
- `seo-write`: the first planned page or update.
- `seo-pages`: the first new page with an approved draft.

### Step 6. Offer the schedule

Offer a weekly run of `seo-report` in monitoring mode (Miracle SEO rule), if the agent tool has scheduled tasks. Make the schedule only after the user agrees.

## Output

The files of each skill. This skill writes only `reports/YYYY-MM-DD-cycle.md`. It starts with the main problem of the site and, when it is near, the season ("Main problem" and "Season" in [keyword methods](references/_shared/methods.md)). Then it gives the 5 actions of `seo-report`, the status table, the steps that ran and the cost.

## Rules

- Do not run a step that changes the site without the approval that the step asks for.
- Do not repeat an API call when the cache is still valid. Each skill checks the research log.
- If one step fails, continue with the steps that do not need its result. Tell the user.
- Use the language of the user. Use the brand voice in reports.
- Call a money value "estimated search value", never income or revenue. Say in one sentence how it is calculated (see "Estimated search value" in [keyword methods](references/_shared/methods.md)).

## Related skills

All Miracle SEO skills: `seo-setup`, `seo-keywords`, `seo-audit`, `seo-competitors`, `seo-content-plan`, `seo-report`, `seo-write`, `seo-fix`, `seo-pages`, `seo-links`, `seo-local`.
