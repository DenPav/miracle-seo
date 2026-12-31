<!-- Generated from shared/workspace-contract.md of the Miracle project. Do not edit this copy. -->

# Workspace contract

Version: 1.24.0

This document sets the structure of the `.marketing/` folder. All repositories of the Miracle suite use this structure. A skill from one repository reads the files that a skill from a different repository wrote. This is how the skills give value to each other.

## Rules

1. Put the `.marketing/` folder in the root of the user's project. If there is no project folder, use the current folder.
2. Before you start a task, read `context/` and `preferences.md`. Also read the `core/` files that your task uses, if they exist. Ask the user only for data that is missing.
3. You can add a missing field to a context file. Do not change a value that is already there without the user's confirmation.
4. Write dates in ISO 8601 format (`2026-11-24`). Write times in UTC (`2026-11-24T13:05:00Z`).
5. Money in CSV and JSONL files is in USD. DataForSEO gives values in USD. Exception: `price_range` in `core/competitors.csv` is text in the currency of the competitor's page. `currency` in `business.md` is the currency of the user. It applies to `average_order_value` and to the text of reports. A report shows a value in the user's currency and the USD value next to it, with the exchange rate, its source and its date. The rate comes from the user or from a web search with a date of the last 7 days. Else use the reference rate of a named central bank, with the date of the search. Never guess a rate. If no rate is found, the report shows USD only and says why.
6. Use UTF-8 without a byte order mark for all files in `context/`, `core/`, `seo/` and `changes/`. Use a comma as the CSV separator. Put the header row first. A script that reads a CSV file removes a byte order mark if it finds one. Only table exports in `reports/` can start with a byte order mark, for Excel.
7. Do not delete rows from a CSV file. Change the `status` field.
8. Do not write passwords, tokens or API keys into any file in `.marketing/`.
9. Write free text in CSV files (`fix`, `note`, `cluster_name`) and all report text in the user's language. Keep measured values, URLs and API field names as they are.
10. Slugs in IDs and file names use lower-case ASCII letters, digits and hyphens. Transliterate other letters (`ü` to `ue`, `ß` to `ss`, `ж` to `zh`). If this is not possible, use the first 8 characters of a SHA-1 hash of the text. This rule is for IDs and file names only. It is not a rule for URLs: a CMS can write `ü` as `u` (Shopify handles) or as `ue`. Use the real URL of the page.
11. Do not write personal data of customers or other private persons into `.marketing/`: names, email addresses, phone numbers, private addresses, customer IDs. Read a user file (for example a CRM export) where the user put it. Write only aggregated results (counts, shares, values per group) and quotes without names. This also applies to the names of people who wrote public reviews. Replace the names of staff and reviewers in review texts with `[name]`, also in the cache. Do not keep the text of owner or developer answers. Keep only whether an answer exists (`has_owner_answer`). Names of businesses are not personal data in this sense. Names that the user gives for public use (for example `authors` in `business.md`) are allowed.
12. A skill of any repository that reads a `core/` file follows the confirmation rules in "core/ files" below. It can change only `status`, the user's corrections and `confirmed_at` in a `core/` file. All other changes in `core/` belong to the Miracle Core skills.

## Folder structure

```
.marketing/
  context/
    business.md
    brand-voice.md
  preferences.md
  core/                    # written by the Miracle Core skills; optional
    competitors.csv
    competitors/<slug>.md
    icp.md
    jtbd.md
    positioning.md
    voice.csv
    market.md
    market.csv
    sources.csv
    style.md                        # optional brand style guide (miracle-core-style)
    style/                          # tokens.json, tokens.css, preview.html, start-page.html, blocks/, blocks.csv, assets/, assets.csv
    updates/<YYYY-MM-DD>.md         # change report of a monthly Miracle Core run
  seo/
    keywords.csv
    keyword-map.csv
    serp-queue.csv
    gaps.csv
    rank-history.csv
    local-grid.csv
    issues.csv
    content-plan.csv
    backlinks.csv
    briefs/<item_id>.md
    drafts/<item_id>.md
    image-briefs/<item_id>.md
    page-packages/<item_id>.md      # from seo-pages: page settings, block plan, images, links, checklist
  reports/
    YYYY-MM-DD-<report-name>.html
    YYYY-MM-DD-<report-name>.md
    YYYY-MM-DD-<report-name>.csv      # table exports, for example issues and plan
    YYYY-MM-DD-disavow-draft.txt      # from seo-links, never uploaded by the agent
  changes/
    log.jsonl
  research-log.jsonl
  cache/
    <endpoint-slug>/<YYYY-MM-DD>-<params-key-slug>.json
    serp/<run_id>-<batch>.csv        # work files of SERP sub-agents (seo-keywords)
```

Cache file names: `<endpoint-slug>` is the endpoint path without `/v3/`, `dataforseo_`, `google/`, `/live` and `/task_post`. Also remove `/task_get` and all that follows it (`/advanced`, `/regular`, the task ID). Use `-` for `/` and `_` (for example `labs-ranked-keywords`, `backlinks-summary`, `business-data-trustpilot-reviews`). The `task_post` and the `task_get` of one endpoint use the same folder. If you save 2 result forms of one task, add the form to the file name. Examples of forms: `regular`, `advanced`. `<params-key-slug>` is the slug of `params_key` (rule 10). If it is longer than 80 characters, use the target slug and the first 8 characters of a SHA-1 hash of `params_key`. If `params_key` is empty, use `all`. If the request has no `target`, use the slug of `keyword`, `domain`, `place_id`, `app_id`, `url_path` or the first item of `keywords`. Two calls with different parameters, for example a different `offset`, must not write the same file. Review texts from a page fetch go to `cache/review-page/<platform-slug>-<business-slug>-<YYYY-MM-DD>.json`.

Other repositories add their own folder next to `seo/`, for example `geo/` or `ads/`.

## context/business.md

The file starts with YAML front matter. The body is free text about the business.

```yaml
---
domain: example.com
business_types: [ecommerce]        # one or more: ecommerce, b2b_saas, local, app, publisher, marketplace, other
cms: wordpress                     # wordpress, shopify, webflow, wix, framer, squarespace, custom, other, unknown
cms_connected: false               # true when an MCP connection to the CMS works
own_data: []                       # connected own-data sources: gsc, ga4
markets:
  - location_code: 2840            # DataForSEO location code
    location_name: United States
    language_code: en
    primary: true
language_paths: {}                 # optional: folders or subdomains of other language or country versions, for example {ru: /ru/, en: /en/, de-at: /de-at/}
offers:                            # main products, services or categories; for a publisher the main topics; for an app the main jobs
  - name: Running shoes
    url: https://example.com/running-shoes
app_stores: []                     # for apps: store (app_store, google_play), url, app_id
review_platforms: []               # optional: own review profiles: platform, url (also platforms without a recipe, for example OMR Reviews)
conversion_goals: [purchase]       # purchase, lead, booking, signup, call, visit, install, subscribe, pageview, affiliate_click
average_order_value: 120           # optional; in `currency`
merchant_center: unknown           # optional, ecommerce only: yes, no or unknown; the shop sends a product feed to Google Merchant Center (asked by seo-setup)
rpm: 12                            # optional, publisher only: page RPM (earnings for 1,000 page views, not sessions), in `currency`
affiliate_rpm: 12                  # optional, publisher with affiliate_click: earnings from affiliate links for 1,000 page views, in `currency`; empty = the value of rpm
currency: USD                      # ISO 4217 code of the user's currency, for example GBP, EUR, UAH
authors: []                        # optional: real authors from the user: name, role, url (author page or profile). Never invented
own_other_sites: []                # optional: other domains and brands of the same owner; never competitors. Each item: brand, domain (empty for a brand without its own site), kind (country_site, location_site, sister_brand, old_brand)
partner_brands: []                 # optional: brands of other companies that the business sells (multi-brand shop) or writes about (publisher, affiliate partners); filter 3 keeps them
competitors:
  - domain: competitor.com
    source: serp_overlap           # serp_overlap, serp_competitors, maps, user, core, app_store (core: found by miracle-core-competitors; app_store: similar apps in a store; written only after the user confirmed it)
    intersections: 340             # optional: shared keywords from recipe L3
    confirmed: true                # optional: true after the user confirmed this competitor
    priority: 1                    # optional: the order that the user confirmed (1 = first)
    path: /wirecutter/             # optional: the section of a large domain that competes (for example a media section); skills filter its Labs rows by this path
subdomains: []                     # subdomains that belong to this SEO project, for example docs.example.com
locations: []                      # for local businesses, see below
updated: 2026-11-24
written_by: seo-setup
---
```

`cms`: `custom` is a site that a developer made with own code. `other` is a known CMS without a guide in this repository, for example Joomla, Drupal or PrestaShop. A skill reads `cms/<cms>.md`. If that file does not exist, it reads `cms/other.md`.

Competitor order: a skill that needs N competitors takes the first N with `confirmed: true`, sorted by `priority`. Then it takes confirmed competitors without `priority`, by `intersections`. It never uses the sequence of the file. `seo-setup` and `seo-competitors` write `priority` when the user confirms or changes the competitors.

Each item in `locations`:

```yaml
  - id: fort-wayne                  # slug of the name; local-grid.csv uses it
    name: Example Heating Fort Wayne
    address: 123 Main St, Fort Wayne, IN 46802, United States
    phone: "+1 260 555 0100"
    page: https://example.com/fort-wayne/   # the location page on the site; empty if none
    gbp_place_id: ChIJ...           # empty until seo-local finds the profile
    latitude: 41.0793              # from Maps (full precision); empty until found
    longitude: -85.1394
```

## context/brand-voice.md

Front matter:

```yaml
---
tone: [clear, friendly, expert]
person: we                         # we, I, the brand name
reading_level: general             # general, expert
address: informal                  # informal (du, tu, ти, Ty), formal (Sie, vous, Ви, Pan/Pani), none (the language has no difference)
spelling: en-US                    # language and spelling variant (BCP 47), for example en-GB, en-US, de-DE, pt-BR
words_to_use: []
words_to_avoid: []
updated: 2026-11-24
written_by: seo-setup
---
```

Body: 3 to 5 short text samples from the live site. Use them as style references.

## preferences.md

Front matter only. A skill writes a value here when the user makes a choice. A skill does not ask the same question again when the value is set. The user can change a value at any time.

```yaml
---
spend:
  ask_above_usd: ""                # empty: the agent decides and asks before large batches; the user can set an amount
approval:
  mode: batch                      # batch (one approval for each batch) or each (one approval for each change); site changes always need an approval
pages:
  build_method: ask                # ask, reuse_blocks, new_blocks, template; or a map by page type
  templates: []                    # name, page_type and fields of each reusable template
images:
  method: ask                      # ask, ai, designer_brief, motion, own
  tool: ""                         # the image tool the user connected
reports:
  formats: [html, md, csv]          # add xlsx if the agent tool can make it
  style: {}                        # brand_color, font_stack, logo_url; written by seo-report
content:
  draft_level: full                # full, outline, brief
  items_per_month: ask             # number of content items the team can do in one month
value_model:
  click_rates: []                  # optional; the site's own click rates for rank 1, 2, 3, 4 to 10 and 11 to 20 ("Click rate" in methods.md); empty: the table
  click_rates_date: ""             # ISO date of the Search Console data
core:
  style_guide: ask                 # ask (offer the brand style guide one time before the first new page) or no (do not offer it)
  schedule:
    enabled: false                 # monthly Miracle Core run (competitor offers, claims and new reviews)
    day: 1                         # day of the month
    scope: [competitors, reviews]
    approved_estimate_usd: ""      # the estimate for one run that the user approved
    declined_at: ""                # date when the user said no; skills do not offer the schedule again before 90 days
  markets: []                      # location codes of 1 to 3 countries that the Core runs measure; empty: the primary market
  confirm_reminder:
    enabled: true                  # remind the user about draft main items in core/ (see "core/ files")
    snoozed_until: ""              # ISO date; until this date, show one line only, without a question
updated: 2026-11-24
---
```

## core/ files

The Miracle Core skills write these files. They are optional. A skill of another repository reads them when they exist, and works without them.

### Common fields

- Each Markdown file starts with YAML front matter. It has `updated` (date), `written_by` (skill) and `confirmed_at` (not in `market.md`: market data has no main items). `confirmed_at` is the date when all main items of the file became confirmed; empty before.
- Each item (segment, job, claim, competitor row, quote) has `status` and, where the table says so, `confidence`.
- `status` values:
  - `draft`: the skill wrote it, and the user did not confirm it.
  - `confirmed`: the user confirmed or corrected it.
  - `outdated`: the user rejected it, or newer data replaced it. Do not delete an item. Set it to `outdated`.
- `confidence`: `high`, `medium` or `low`. The rules are in `core/methods.md` of the Miracle Core skills.
- IDs are stable. A new run keeps the ID of an item with the same meaning: segments `s1`, `s2`; jobs `j1`, `j2`; claims `c001`; quotes `q0001`.

### Main items and confirmation

The main items change the results of many skills. The user must confirm them.

| File | Main items |
|---|---|
| `icp.md` | each segment with `priority` 1 to 3, and `not_icp` |
| `jtbd.md` | the main job of each priority segment, with its forces |
| `positioning.md` | `main_message` (with `main_message_status`), each pillar, the value proposition of each priority segment |
| `competitors.csv` | each row |
| `style.md` | the colors, the fonts and the logo (`colors_status`, `fonts_status`, `logo_status`). Only skills that build pages or images use them |

Rules for all skills that read these files:
1. Use `confirmed` items. Use a `draft` item only with a warning to the user. Put the same warning in the report.
2. A main item that the task uses can be `draft`. Then tell the user in 2 lines what is not confirmed and what it changes in this task. Offer the short confirmation step.
3. The short confirmation step: show one card for each draft main item (the item, the evidence in one line, the confidence). The user can confirm, correct or reject each card, or confirm all cards of one file. Write `status`, the correction and `confirmed_at`. Change nothing else. Exception: when the user rejects a row of `competitors.csv`, also set `confirmed: false` and remove `priority` for that domain in `competitors` of `business.md`.
4. Remind the user one time at the start of each run of a skill, not at each step. At the end of the run, if a main item is still `draft`, show one line with the draft items, without a question.
5. The user can say "later", or the same in the user's language (for example "später" or "później"). Then write the date 7 days later to `core.confirm_reminder.snoozed_until` in `preferences.md`. This also applies to a "later" answer in the conclusions step of a skill. Until that date, show one line only, without a question.
6. If `core.confirm_reminder.enabled` is `false`, show one line only at the start and at the end of a run, without a question. Each report still shows one line with the draft main items.
7. A file with `updated` older than 180 days: tell the user in one line and name the Miracle Core skill that updates it. Do not stop.

### core/competitors.csv

| Column | Type | Note |
|---|---|---|
| domain | text | the same domain as in `competitors` of `business.md` |
| name | text | brand name |
| summary | text | one line: what they sell, to whom; in the user's language |
| path | text | optional; the section of a large domain |
| segment_ids | text | the segments of `icp.md` that this competitor targets, separated by `|` |
| offers | text | main offers, separated by `|` |
| price_model | text | for example subscription, one-time, per project, free plan, quote only; empty if unknown |
| price_range | text | lowest and highest public price with currency, for example `29-199 USD/month`; for products also the pack size or the price for each unit, for example `8.90 EUR/250 g (35.60 EUR/kg)`; empty if not public |
| price_date | date | the date when the price was read |
| main_claim | text | the main promise on the home page, short, in the original language |
| rating | number | average rating of the review source |
| review_count | integer | total reviews of the review source |
| review_source | text | google, trustpilot, tripadvisor, app_store, google_play, site_ratings, or `other:<domain of the platform>` for a platform without a recipe (for example `other:omr.com`); empty when no source exists. An app on 2 stores: the store with more ratings; the profile has both |
| review_source_2 | text | optional second review source, the same values as `review_source`; empty if none. `review_source` is the source with more reviews in the market language |
| rating_2 | number | rating of the second source; empty if none |
| review_count_2 | integer | review count of the second source; empty if none |
| channels | text | seo, ads, local, marketplaces, social, email, apps; separated by `|`; from data only |
| status | text | draft, confirmed, outdated |
| confidence | text | high, medium, low |
| updated | date | |

`core/competitors/<slug>.md` has the detail of one competitor. `<slug>` follows rule 10. Sections:
- offers, and prices with date and source;
- claims and proof;
- target signals;
- review themes (praise and complaints);
- channel presence;
- strong and weak points against the user;
- sources.

### core/icp.md

YAML front matter, then short text. `segments` is a list:

```yaml
segments:
  - segment_id: s1
    name: Small dental practices
    who: {}                        # B2C: life_situation, age_interest (relative search interest from D3, never a share of buyers); B2B: industry, company_size, job_function, buyer_role, user_role
    jobs: [j1]                     # job IDs from jtbd.md
    pains: []
    triggers: []
    objections: []
    alternatives: []               # what they use now
    words: []                      # exact customer words, in the market language
    offers: []                     # names from offers in business.md
    markets: []                    # location codes
    channels: []                   # where the segment talks or searches; from data only
    value_share: ""                # share of revenue or deals; only from user data, else empty
    priority: 1                    # 1 is the most important
    status: draft
    confidence: medium
    sources: []                    # source_id from sources.csv and quote_id from voice.csv
    assumptions: []                # fields without evidence
not_icp:
  - group: Students
    reason: They search for free study material, not for the offer
    words: []
    status: draft
```

### core/jtbd.md

YAML front matter, then short text. `jobs` is a list. One main job for each priority segment, and up to 4 other jobs.

| Field | Note |
|---|---|
| `job_id` | `j1`, `j2` |
| `name` | short working name in the user's language |
| `segment_ids` | segments with this job; empty when no segment covers the situation (then `note` has the proposal for the ICP) |
| `main` | `true` for the main job of a segment |
| `statement` | one sentence in the user's language: "When <situation>, I want to <progress>, so that <result>." |
| `situation` | context and trigger moment |
| `functional`, `emotional`, `social` | the 3 parts of the job |
| `forces` | `push`, `pull`, `anxiety`, `habit`: lists of short items |
| `alternatives` | what they use now, also "do nothing" |
| `hiring_criteria` | why they select a solution |
| `firing_reasons` | why they leave a solution |
| `own_friction` | optional: causes inside the business (a rule, a process, a price step) that hurt the job, each with evidence and the page |
| `desired_outcomes` | 3 to 7 results that the customer can measure or see |
| `evidence` | `quote_id`, `source_id`; a field without evidence has the mark `assumption` |
| `assumptions`, `note` | parts without evidence; a short note |
| `priority`, `status`, `confidence` | as above |

The front matter also has `main_reason_to_leave`. It is the most common reason to leave or not to buy across the segments, with its share and source; empty if none.

### core/positioning.md

YAML front matter:
- `option` (the selected positioning option), `category`, `main_message` (maximum 12 words), `main_message_status`;
- `pillars`: 3 items, each with `text`, `job_ids`, `claim_ids`, `note` and `status`;
- `proof`: the proof bank, a list of claims. Each claim has `claim_id`, `text`, `pages`, `type`, `proof`, `source`, `status` (`proven`, `weak`, `needs proof`, `contradicted`) and `note`. A claim without proof has `proof: needs proof`. Other skills use only `proven` claims without a warning;
- `segments`: a list. Each item has these fields:
  - `segment_id`, `value_proposition` (internal, not for customers), `job_ids`, `claims` (claim IDs);
  - `differentiators` (each with `against`, `criterion`, `evidence`), `objections` (each with `objection`, `answer`, `proof`);
  - `words_to_use`, `words_to_avoid`, `status` and `confidence`.

The body has the difference table and the options that the user did not select.

### core/voice.csv

| Column | Type | Note |
|---|---|---|
| quote_id | text | `q` and 4 or more digits; stable |
| source | text | google_reviews, trustpilot, tripadvisor, app_store, google_play, `review_page` (texts from the public page of a platform without a recipe, or of a retailer product page; maximum 20 review texts for each platform and business, and one text can give more than one row), `site_review` (product reviews and testimonials on the business's own site; testimonials also get `flag: testimonial`), qa, forum, `site_comment` (reader comments on articles), serp_question, user_file, questionnaire |
| source_url | text | the URL of the single review when the source gives one (for example `review_url` of R2), else the page of the review or post; empty for user files, questionnaires and `serp_question` |
| about | text | `own`, the domain of a competitor, or `category` (a forum post or a search question about the category, not about one business) |
| date | date | date of the review or post, `YYYY-MM-DD` (UTC); empty when the page shows only a relative date or no date |
| rating | number | empty if none |
| language | text | language code |
| segment_id | text | empty if unknown |
| job_id | text | empty if unknown |
| theme | text | job, pain, trigger, objection, praise, alternative, push, pull, anxiety, habit |
| topic | text | the subject of the statement in the user's language, for example `delivery time`, `customer service`; a short word or phrase; the same words for the same subject in all rows |
| flag | text | empty, or `invited` (a short thank-you review after a support contact), `testimonial` (a quote on the business's own site), `old` (more than 3 years old), `other_language` (a review not in the market language, coded by "Review language" in `reviews.md`) |
| text | text | the quote, word for word, maximum 300 characters, original language; names of persons replaced with `[name]` |
| status | text | active or outdated |

### core/market.csv

| Column | Type | Note |
|---|---|---|
| group | text | `category`, a `segment_id`, `offer:<name>`, `context:<name>` (searches for a place or an event that brings buyers; not counted in the shares), or an age group (`age:25-34`) |
| term | text | the search term; empty for a value of the full group |
| location_code | integer | the location code of the source (Google Ads, Labs, Trends or Bing); empty for a business listings area |
| region | text | a region or an area name; empty for the full country |
| period | text | `YYYY-MM` (one month), `YYYY` (one year), `12m-YYYY-MM` (12-month average that ends in that month, or the last 52 weeks against the 52 before for a trend change), `13w-YYYY-MM` (the last 13 weeks that end in that month, against the same 13 weeks one year before), `5y-YYYY-MM` (a 5-year interest index that ends in that month), or `snapshot` (an audience or a count on `fetched_at`) |
| metric | text | search_volume, search_share, trend_index, trend_change, demography_index, audience_reach, business_count, strong_places, websites_count, country_share |
| value | number | |
| source | text | the API endpoint or `user` |
| fetched_at | date | |

`trend_index` and `demography_index` are relative values (0 to 100), not counts. `audience_reach` is the reachable audience on Microsoft Advertising (`est_reach_audience_size` of A1), not the size of the market. `search_share` and `country_share` are percentages. Reports say so. `core/market.md` has the summary: trend, seasons, regions, audience ranges, local density and the limits of the data.

### core/style.md and core/style/

The optional brand style. `miracle-core-style` writes it. Skills that build pages read it with `core/style-use.md` of the shared files.

One source for each use:
- Pages and images: `core/style.md` wins. Without it, use `reports.style` in `preferences.md`, then the live site.
- Reports: `reports.style` wins, because an agency can want a different look for its reports. If it is empty and `core/style.md` exists, fill it from the `brand` color, the `body` font and the logo address of the brand style. Do not read the site again.

`style.md` has YAML front matter: `updated`, `written_by`, `confirmed_at`, `origin` (`site`, `brand_files`, `direction` or `mixed`), `sources`, `colors_status`, `fonts_status` and `logo_status`. The body has the rules for colors, fonts, logo, shape and images.

`style/tokens.json` has the values. The script of the skill makes `tokens.css`, `blocks/<name>.html`, `start-page.html` and `preview.html` from it. Do not change these files by hand.

| Field | Note |
|---|---|
| `brand`, `lang`, `dir` | Name of the business, language code, `ltr` or `rtl` |
| `color` | Hex values: `brand` (needed), `on_brand`, `accent`, `link`, `text`, `soft`, `line`, `back`, `panel`, `error`, `heading` (headlines, when it is not the text color), `band` (area of the last call). The script calculates a missing value |
| `font.heading`, `font.body` | `family`, `fallback`, `kind` (`sans-serif`, `serif`, `monospace`), `weight`, `source`, `license`, `fallback_source`, `fallback_weight`. `font.heading` also has `uppercase` (`true` or `false`) |
| `size` | `base`, `h1`, `h2`, `h3` in pixels; `line`, `heading_line`; `heading_spacing` in em |
| `shape` | `radius`, `button_radius` (pixels or `pill`), `shadow` (`none`, `soft`, `hard`), `width` in pixels (content width plus 40) |
| `button` | `weight`, `uppercase` (`true` or `false`) |
| `logo` | `file`, `file_on_dark` (paths inside `core/style/`), `height` in pixels |
| `rules` | Short rules in the user's language |
| `labels` | Translated texts of the preview. Keys: `title`, `colors`, `type`, `logo`, `buttons`, `contrast`, `blocks`, `derived`, `yes`, `no`, `sample`, `button`, `heading`, `body`, `system_font`, `font_missing`, `rules`. Also `color_names` (key: the color) and `pairs` (key: the `name` in `contrast` of the script result) |
| `samples` | Example texts, only for the preview. Key: the text after `NEEDED:`. Value: an example in the user's language |

`style/blocks.csv`: `block` (name of the HTML block), `cms_block` (name in the user's CMS), `example_url`, `fit` (`yes`, `partly`, `none`), `note`.

`style/assets.csv`: `file`, `kind` (`logo`, `logo_dark`, `icon`, `image`), `source` (URL or "from the user"), `approved` (`yes` or `no`), `note`, `date`. Use only files with `approved: yes` on a page.

`style/options/<letter>/` has style directions that the user did not select.

### core/sources.csv

| Column | Type | Note |
|---|---|---|
| source_id | text | `src` and 3 or more digits |
| type | text | user_file, questionnaire, interview, web_page, api |
| name | text | a short name without personal data, for example "CRM export, 2026-12" |
| date | date | |
| used_by | text | skills, separated by `|` |
| note | text | optional |

## seo/keywords.csv

| Column | Type | Note |
|---|---|---|
| keyword | text | lower case |
| location_code | integer | |
| language_code | text | |
| search_volume | integer | monthly average |
| cpc | number | |
| competition | number | 0 to 1. Labs gives 0 to 1. Google Ads (recipe K1) gives text in `competition`; write `competition_index ÷ 100` |
| keyword_difficulty | integer | 0 to 100 |
| intent | text | informational, navigational, commercial, transactional |
| cluster_id | text | |
| cluster_name | text | |
| serp_features | text | separated by `|`. The value `ai_overview` changes the click rate ("Click rate" in `methods.md`). `ai_overview_none`: a SERP task with `load_async_ai_overview` showed no AI Overview. `ai_overview_unknown`: the newest SERP task showed none, but it did not wait for a late one. A list without these 3 values also means "not known" |
| current_rank | integer | empty if the site does not rank |
| current_url | text | |
| source | text | labs_site, labs_competitor, labs_offers, labs_ideas, labs_core, gsc (`labs_core`: ideas from seed terms of the Miracle Core files) |
| status | text | active (or empty); not_processed (passed the filters, but the keyword limit cut it, so it has no SERP data); rejected (the user said that the keyword is not about the business, or the row is a duplicate: see `note`). Other skills skip `rejected` rows and their word forms. A `rejected` row with the note `same Google Ads group` or `duplicate of <keyword>` is a duplicate of a kept row. The rule "skip their word forms" does not apply to it: its kept form stays `active`. |
| note | text | optional; why a row is `rejected`, for example `same Google Ads group` or `duplicate of <keyword>` (filter 1 in `methods.md`) |
| peak_months | text | optional; the peak months (1 to 12) of the newest 12 months of `monthly_searches` of Labs (L4, L5, L10) or K1, separated by `|`. A peak month has 2 times or more the median and 30% or more of the highest month. Empty: no peak, more than 4 peak months, a falling trend, or no monthly data. Written by `seo-keywords`; read by the season rules ("Season" in `methods.md`) |
| fetched_at | date | |

`keywords.csv` has no value column. Calculate the estimated value of a keyword with the formula below.

Estimated search value: `volume × click rate × value of one visit`, in USD for each month. There are 3 values:
- `current_value`: with the click rate of the rank now.
- `est_value`: with the click rate of the target position.
- `added_value`: `est_value − current_value`, never below 0. It is what the work can add. Clusters, gaps and plan items are sorted by it.

The click rates, the target positions, the value of one visit and the value cap are in "Estimated search value" in `methods.md`. All skills use this model. Reports call it "estimated search value", never income. The value of one visit is `cpc`. A publisher never uses `cpc`: it uses its page RPM and affiliate RPM. A local business uses only local volume.

## seo/keyword-map.csv

| Column | Type | Note |
|---|---|---|
| cluster_id | text | stable: a new run keeps the ID of a cluster with the same primary keyword and the same market |
| cluster_name | text | |
| primary_keyword | text | |
| location_code | integer | the market of the cluster. One cluster never has keywords of 2 markets. Files before contract 1.20.0 do not have it |
| language_code | text | the language of the market |
| total_volume | integer | |
| est_value | number | estimated search value at the target position, in USD for each month; the sum of the keyword values |
| current_value | number | the value at the rank now; 0 if the site does not rank in the top 20 |
| added_value | number | `est_value − current_value`: what the work can add. The rows are sorted by it. Files before contract 1.20.0 do not have it: calculate it, do not read it as 0 |
| target_url | text | full URL without the query string, except an identity parameter (Shopify `/collections/vendors?q=<brand>` and `/collections/types?q=<type>`; see "Normalize a URL" in `serp.md`); empty if no page exists |
| current_rank | integer | |
| page_status | text | exists, missing, cannibalized, wrong_intent |
| competing_urls | text | separated by `|`: the other own pages of a `cannibalized` cluster, or of an `exists` + `keep` cluster where the agent decided that the pages do not compete (`cluster.mjs` keeps such decisions while the own pages stay the same) |
| action | text | keep, optimize, create, merge, redirect, differentiate, review (`review` = the script found 2 or more pages; the agent selects the action. `cluster.mjs` keeps an action of the agent on a new run while the own pages stay the same, and lists changed clusters in `decisions_to_check`) |
| probable_url | text | optional; for a `missing` cluster: a page of the site whose slug or title matches a cluster keyword, or an own `current_url`. Written by `cluster.mjs`. The page check of `seo-keywords` and `seo-content-plan` confirms it (live, not a soft 404, the same intent) |

The `primary_keyword` of a cluster is the keyword with the most volume. A plan item can use another keyword of the cluster ("Primary keyword" in `methods.md`).

## seo/serp-queue.csv

The work list for SERP batches. A run can stop and continue later from this file.

| Column | Type | Note |
|---|---|---|
| run_id | text | unique for the DataForSEO account: `<kind>-<domain-slug>-<YYYYMMDDTHHMM>`, with an optional `-<4 letters>` when two runs can start in the same minute. `<kind>` is `kw` (keywords), `mon` (monitoring), `grid` (local grid), `comp` (competitor reviews of Miracle Core) or `voice` (public voice of Miracle Core). The time is UTC. Example: `kw-example-com-20261204T1710` |
| keyword_id | text | stable ID, for example `k0042` |
| keyword | text | |
| location_code | integer | |
| language_code | text | |
| task_id | text | empty until the task is posted |
| status | text | queued, posted, done, failed (also for results that look like spam) |
| top_urls | text | the normalized top 10 organic URLs, separated by `|` |
| site_url | text | the URL of the user's site in the top 10; empty if none |
| site_rank | integer | the `rank_group` of `site_url` |
| pack_rank | integer | optional, local businesses only: `rank_group` of the site in the local pack (from `task_get/advanced`); empty if not in the pack |
| fetched_at | date | |

## seo/gaps.csv

Opportunities from competitors. `seo-content-plan` reads this file.

| Column | Type | Note |
|---|---|---|
| gap_id | text | stable ID: `<gap_type>-<competitor-slug>-<keyword-slug>`. For `page_type`: `page_type-<competitor-slug>-<page_type>`. For `serp_feature`: `serp_feature-<feature>-<competitor-slug>-<keyword-slug>`, where `<feature>` is `ai_overview` or `featured_snippet`. For a market that is not the primary market, add `-<location_code>-<language_code>` at the end. Slugs follow rule 10. |
| gap_type | text | keyword, page_type, serp_feature, quick_win |
| competitor | text | domain |
| keyword | text | empty for `page_type` |
| location_code | integer | the market of the gap. Files before contract 1.21.0 do not have it: use the primary market |
| language_code | text | the language of the market |
| search_volume | integer | |
| keyword_difficulty | integer | |
| intent | text | |
| competitor_url | text | the competitor page that wins |
| competitor_rank | integer | |
| own_url | text | empty if the site does not rank |
| own_rank | integer | empty if the site does not rank |
| cpc | number | the `cpc` of the keyword, to calculate the values again. Files before contract 1.21.0 do not have it |
| page_type | text | product, category, landing, comparison, guide, location, tool, profile, post, review, deals, news, other; empty if unknown |
| est_value | number | the value at the target position; for `page_type`, the competitor's traffic value (`estimated_paid_traffic_cost`) |
| added_value | number | what the work can add: `est_value` minus the value at `own_rank`; without `own_rank`, the same as `est_value`; empty for `page_type`. Files before contract 1.20.0 do not have it: calculate it ("Estimated search value" in `methods.md`) |
| status | text | open, planned, done, rejected |
| found_at | date | |

## seo/local-grid.csv

| Column | Type | Note |
|---|---|---|
| date | date | |
| location_id | text | the `id` of the location in `business.md` |
| keyword | text | |
| row | integer | grid row, 1 is north |
| col | integer | grid column, 1 is west |
| location_coordinate | text | `latitude,longitude,zoom` |
| rank | integer | rank of the business in Google Maps; empty if `status` is not `ranked` |
| top_place | text | the business at rank 1 (ads are not counted); empty for `no_results` |
| status | text | ranked; not_ranked (results, but not the business); no_results (Maps gave no places at this point, status 40102) |

A `no_results` point is not a lost rank. Count it apart in reports.

## seo/rank-history.csv

One row for each tracked keyword at each check. Written by `seo-report` in monitoring mode.

| Column | Type | Note |
|---|---|---|
| date | date | date of the check |
| keyword | text | |
| location_code | integer | |
| language_code | text | |
| site_url | text | the URL of the site in the top 10; empty if none |
| site_rank | integer | the `rank_group` of `site_url`; empty if none |

## seo/issues.csv

| Column | Type | Note |
|---|---|---|
| issue_id | text | stable ID: `<check>-<url-slug>` for a page; `<check>-site` for a site check; `<check>-all` for a summary of many pages; `<check>-<location-id>` for a location; `cannibalization-<cluster_id>` |
| severity | text | blocker, high, medium, low |
| category | text | indexation, crawl, performance, content, keywords, schema, links, local, international |
| check | text | check name |
| url | text | |
| evidence | text | the measured value or the API field. For a speed check (`category: performance`), start with the data type: `field (Search Console)` for Core Web Vitals field data, or `lab (Lighthouse)` for one lab test |
| est_value | number | estimated monthly value in USD; empty if unknown |
| effort | text | low, medium, high |
| fix | text | one sentence |
| status | text | open, planned, drafted, approved, live, verified, wontfix |
| source | text | the skill that found the issue, for example `seo-audit` |
| found_at | date | |

One issue has one owner skill (Miracle SEO rule). A fix of one field (title, description, H1, image alt text, internal links, canonical link) belongs to `seo-fix`. Page work (text, a new section, a merge, a page group) belongs to `seo-content-plan`. Exception: the plan has an `update` item for the same page. Then the plan item takes the field issue (`issue_id` in its `source_id`, issue `planned`), and `seo-fix` skips it.

Site and location checks with a fixed ID:
- `seo-audit`: `language_redirect-site` (international, high), `attribute_archives-site` (indexation, medium), `sitemap_only_pages-site` (links, medium), `test_canonicalization-site` (crawl, low, only with status 200).
- `seo-audit`, more site checks:
  - `multiple_canonicals-site` (indexation, high or low)
  - `trailing_slash_duplicates-site` (indexation, medium; low when both forms have a canonical link to the main form)
  - `cms_origin_indexed-site` (indexation, medium or high)
  - `proxy_rewrite_404-site` (crawl, high)
  - `sitemap_conflict-site` (indexation, medium)
  - `canonical_copies-site` (links, low)
  - `robots_sitemap_line-site` (crawl, low)
  - `robots_txt_error-site` (crawl, blocker)
  - `robots_too_large-site` (crawl, low)
  - `robots_blocks_resources-site` (crawl, medium)
  - `mobile_parity-site` (indexation, high)
  - `temporary_redirects-site` (crawl, low)
  - `pagination_canonical-site` (indexation, medium)
  - `lcp_image_lazy-site` (performance, low or medium)
  - `interstitial-site` (performance, low)
  - `image_sitemap-site` (indexation, low)
  - `parameter_urls-site` (crawl, low)
  - `sitemap_dirty-site` (indexation, medium)
  - `sitemap_limits-site` (indexation, low)
  - `js_seo_mismatch-site` (indexation, high)
  - `js_links-site` (indexation, medium)
  - `brand_serp_missing-site` (indexation, high)
  - `js_placeholder_numbers-site` (content, low)
- `seo-audit`, groups and claims: `page_group_quality-<folder-slug>` (content, medium or high; also user pages outside the sitemap), `conflicting_claims-<fact-slug>` (content, medium or high; also from `seo-write`).
- `seo-audit`, page rows: `robots_blocked-<url-slug>` (indexation, blocker), `snippet_blocked-<url-slug>` (indexation, medium), `html_over_2mb-<url-slug>` (indexation, high), `structured_data_invalid-<url-slug>` (schema, low).
- `seo-local` (`category: local`, `<check>-<location-id>`): `review_reply_rate`, `review_unanswered_negative`, `review_recent_rating`, `review_speed` (medium or high), `review_trend`, `page_exists`, `unique_text`, `one_page_per_location`, `name_extra_words`, `sab_address_visible`, `sab_area_too_large`, `chain_consistency`.
- `seo-local`, more checks: `nap_citation_mismatch` (medium or high), `hours_claim_conflict`, `maps_spam_listings`, `booking_link_mismatch` (medium).
- `seo-content-plan`: `is_4xx_code-<url-slug>` (crawl, high) for a target URL from Labs, the SERP or a sitemap that returns 404 or 410.
- `seo-links`: `broken_backlinks-<url-slug>` (links, medium or high) for a page with backlinks that returns 4xx or 5xx and has an equivalent live page. The fix is a 301 redirect. `seo-fix` recommends it with source and target. The user makes it.

## seo/drafts/<item_id>.md and seo/page-packages/<item_id>.md

The file starts with YAML front matter. `seo-write` and `seo-pages` write it. These fields are necessary for articles, guides and reviews:

| Field | Note |
|---|---|
| `author` | the name of a real author from `authors` in `business.md` or from the user. If unknown, write `[CHECK: author]`. Never invent an author or a credential |
| `author_url` | the author page or profile; empty if none |
| `date_published` | ISO date; the page shows it as a visible, labelled date |
| `date_modified` | ISO date of the last significant update. Do not change it for small edits. Structured data uses the same dates as the visible date |

Never write reviews, ratings, test claims ("we tested"), prices or addresses that do not come from `business.md`, the user or API data.

## seo/content-plan.csv

| Column | Type | Note |
|---|---|---|
| item_id | text | |
| action | text | new, update, merge, redirect, prune |
| target_url | text | |
| cluster_id | text | |
| primary_keyword | text | |
| location_code | integer | the market of the primary keyword. An item for 2 or more markets has the market with the highest `added_value` here. `source_id` has the clusters of all its markets, and the values are the sums of the markets. Files before contract 1.21.0 do not have it: use the primary market |
| language_code | text | the language of the market |
| page_type | text | product, category, landing, comparison, guide, location, tool, profile, post, review, deals, news, other |
| est_value | number | the value at the target position |
| added_value | number | what the work can add. The score uses it. Files before contract 1.20.0 do not have it: calculate it, do not show `est_value` in its place |
| priority | integer | 1 is the highest |
| due_month | text | `YYYY-MM`; empty for `backlog` |
| peak_month | integer | optional; the next peak month (1 to 12) of the primary keyword ("Season" in `methods.md`); empty if no peak or no data |
| source | text | keyword_map, gap, decay, issue. Separated by `|` when items are joined |
| source_id | text | the `cluster_id`, `gap_id` or `issue_id` |
| status | text | backlog, planned, briefed, drafted, approved, published, rejected |
| brief_path | text | `seo-write` writes it with the brief |
| draft_path | text | `seo-write` writes it with the draft |

`est_value` and `added_value` are in USD, on the same scale for all items. `seo-content-plan` calculates them. Another skill that adds an item can leave `added_value` empty. The values can be more than the value cap in `methods.md`. Reports then show "more than <cap>". `item_id` is stable: `p` and 3 or more digits, for example `p001`. A new plan run keeps the IDs of the earlier items.

## Status values and who sets them

| File | Status | Set by | When |
|---|---|---|---|
| `content-plan.csv` | `backlog` | `seo-content-plan` | the item is not in the 3 months |
| | `planned` | `seo-content-plan` | the item has a `due_month` |
| | `briefed` | `seo-write` | the brief is written |
| | `drafted` | `seo-write` | the draft is written |
| | `approved` | `seo-write` | the user approved the draft |
| | `published` | `seo-fix` or `seo-pages` | the change is live; or the user confirms a manual change |
| | `rejected` | `seo-content-plan` | the user removed the item |
| `issues.csv` | `open` | the skill that found it | first found |
| | `planned` | `seo-content-plan` or `seo-fix` | the issue is in the plan, or the user approved a preview batch |
| | `drafted` | `seo-fix` | the fix is in a batch |
| | `approved` | `seo-fix` | the user approved the batch |
| | `live` | `seo-fix` | the fix is published, or the user confirms a manual change |
| | `verified` | `seo-report` (monitoring), `seo-audit` (a new crawl no longer shows the problem) | the check of the live page passed |
| | `wontfix` | any skill | the user decided not to fix it |
| `keywords.csv` | `active` | `seo-keywords` | the keyword passed the filters |
| | `not_processed` | `seo-keywords` | the keyword passed the filters, but the keyword limit cut it; a later run with a higher limit can set it to `active` |
| | `rejected` | `seo-keywords`, `seo-competitors`, `seo-content-plan` | the user said that the keyword is not about the business, or said no to an adjacent product, or the row is a duplicate of one Google Ads group |
| `core/` items | `draft` | the Miracle Core skill that wrote the item | first written |
| | `confirmed` | a Miracle Core skill, or any skill with the short confirmation step | the user confirmed or corrected the item |
| | `outdated` | a Miracle Core skill, or any skill with the short confirmation step | the user rejected it, or newer data replaced it |
| `gaps.csv` | `open` | `seo-competitors` | first found |
| | `planned` | `seo-content-plan` | the gap is in the plan |
| | `done` | `seo-content-plan` | the plan item of the gap is `published` |
| | `rejected` | `seo-content-plan` | the user removed the item, the relevance is 0, or the keyword is `rejected` in `keywords.csv` |

## seo/backlinks.csv

| Column | Type | Note |
|---|---|---|
| domain | text | |
| domain_rank | integer | 0 to 100 (`rank_scale: one_hundred`); empty if the API has no rank |
| spam_score | integer | empty if the API has no spam score |
| type | text | existing, lost, toxic, prospect |
| links_to | text | `self` for `toxic`, `existing` and `lost`; competitor domains for `prospect`, separated by `|` |
| note | text | |
| fetched_at | date | |

## changes/log.jsonl

One JSON object for each change in the CMS. Write the line before the change, and update the status after it.

```json
{"id":"chg-0001","batch_id":"b-2026-11-24-01","time":"2026-11-24T13:05:00Z","skill":"seo-fix","cms":"wordpress","object_type":"page","object_id":"42","url":"https://example.com/shoes","field":"meta_title","before":"Shoes","after":"Running Shoes for Men | Example","status":"drafted","issue_id":"title-short-shoes"}
```

Values of `field`: `meta_title`, `meta_description`, `h1`, `image_alt`, `content_links`, `menu_links`, `canonical`, `content`, `page` (a new page from `seo-pages`).

Optional field `item_id`: the `content-plan.csv` item of the change.

Optional field `note`: free text, for example "before from the crawl" when the live page could not be read.

Optional field `source`: `cms` (default) or `live_html`. `live_html` means preview mode: the `before` value comes from the live page, because no CMS write method exists. Then `object_id` can be empty, and the change goes to the manual changes list.

Status values: `drafted`, `approved`, `rejected`, `published`, `failed`, `verified`, `reverted`. To undo a change, write the `before` value back and set the status to `reverted`. For a new page, `before` is empty. To undo it, set the page back to draft or unpublished. Do not delete it.

## research-log.jsonl

One JSON object for each API call.

```json
{"time":"2026-11-24T13:00:00Z","skill":"seo-keywords","endpoint":"/v3/dataforseo_labs/google/ranked_keywords/live","params_key":"language_code=en;limit=1000;location_code=2840;target=example.com","cost_usd":0.132,"rows":1000,"cache_file":"cache/labs-ranked-keywords/2026-11-24-language-code-en-limit-1000-location-code-2840-target-example-com.json"}
```

`params_key`: the request fields sorted by name, as `field=value` pairs joined with `;`, without `tag`. A list field is `field=[N:<hash>]`. N is the number of items. `<hash>` is the first 8 hex characters of the SHA-1 hash of the items joined with `|`. `basics.md` gives the full rule.

## Cache reuse

Before an API call, look in `research-log.jsonl` for the same `endpoint` and `params_key`.

| Data | Reuse for |
|---|---|
| SERP, ranks, Maps | 7 days |
| Public pages of competitors (offers, claims, prices) | 7 days |
| Keyword data, Labs, backlinks | 30 days |
| Reviews, Q&A, business listings, Content Analysis, Trends, audience estimation | 30 days, or the date of the last monthly Miracle Core run |
| On-page crawl | until the user asks for a new crawl, or after changes go live |

If the data is older, or the user asks for fresh data, make a new call.
