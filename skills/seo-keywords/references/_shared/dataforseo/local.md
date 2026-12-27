<!-- Generated from shared/dataforseo/local.md of the Miracle project. Do not edit this copy. -->

# DataForSEO local recipes

Read `basics.md` first. Tested on 2026-12-03. Parameters checked against the documentation on 2026-12-03.

| ID | Recipe | Use it for |
|---|---|---|
| M1 | Post Google Maps tasks for grid points | Local rank grid |
| M2 | Get one Google Maps result | Local rank grid |
| M3 | Google Maps search now | Find a business and its place ID |
| G1 | Business Profile data of one place | Profile check, competitors |
| R1 | Post a reviews task | Review analysis |
| R2 | Get the reviews | Review analysis |

## Size

- One Google Maps result with `depth: 10` is approximately 20 to 35 KB in AI mode (tested on 2026-12-04). Each place has its full opening hours. Get a maximum of 5 results in one agent context.
- Agent tokens: reading one grid point takes approximately 4,000 to 15,000 tokens (measured on 2026-12-04 with sub-agents: 100,000 to 400,000 tokens for 25 points). 3 keywords for 1 location (75 points) can take more than 1 million tokens. Tell the user before a large grid. See `costs.md`.
- One review is approximately 1.5 KB.
- One Business Profile result is approximately 4 KB.

## M1. Post Google Maps tasks for grid points

`POST /v3/serp/google/maps/task_post` with `noAiMode: true`. Up to 100 tasks in one call. The charge is for each task. A grid is a large batch: follow "Spend approval" in `costs.md`.

```json
[{ "keyword": "coffee shop", "location_coordinate": "52.5379662,13.3754738,13z", "language_code": "de",
   "depth": 10, "tag": "<run_id>|<location_id>|<keyword_id>|<row>-<col>" }]
```

- `location_coordinate` is `latitude,longitude,zoom`. Use the output of `scripts/grid.mjs`. The zoom must be 3z to 21z (documentation).
- The zoom sets the map area of the search. Google Maps shows only places inside this area. If the zoom is too close for the distance between the points, many points get status 40102 (no results). Tested on 2026-12-04 in a small town, 2 km from the center: 15z gave 2 places without the user's business. 13z gave 10 places with the business at rank 4. In other tests, 15z with 3 km between points gave 40102 at 15 to 19 of 25 points.
- The script sets the zoom from the distance between the points. 15z, 14z, 13z and 12z are tested. 11z is not tested. It follows the same rule: one zoom step makes the map area 2 times wider. Tests on 2026-12-04 and 2026-12-05: 14z with 1 km gave results at 75 of 75 points on 2 sites. 13z with 3 km gave results at 49 of 50 points. 12z gave 10 places at 2 edge points.
  - 0.5 km or less: 15z.
  - Up to 1 km: 14z.
  - Up to 3 km: 13z.
  - Up to 6 km: 12z.
  - More than 6 km: 11z.
- The default `depth` is 100. You pay for each page of up to 100 results, so `depth: 10` has the same price and a smaller response.
- Make the `run_id` in `tag` unique for the account: `grid-<domain-slug>-<YYYYMMDDTHHMM>`, optional `-<4 letters>` (recipe S1 in `serp.md`).
- The full-mode response has each task `id` with its `tag` in `data.tag`. Write them at once, as in recipe S1 in `serp.md`. If you lost the response, find the IDs with `GET /v3/serp/google/maps/tasks_ready` (`noAiMode: true`, no cost).
- Before you start the agents that get the results (M2), check that the tasks are ready. Follow "Task readiness" in `serp.md`. The status codes, the `tasks_ready` check (with the Maps endpoint) and the list of tasks that are not ready are the same.

## M2. Get one Google Maps result

`GET /v3/serp/google/maps/task_get/advanced/<id>`. No cost.

Keep for each item: `rank_group`, `title`, `place_id`, `cid`, `domain`, `rating.value`, `rating.votes_count`, `category`.

- Use only the items with `type: maps_search`. Items with `type: maps_paid_item` are ads. They have their own `rank_group`, so an ad can also have `rank_group` 1. Tested on 2026-12-04: a paid item of the user's business had `rank_group` 1 at 3 points.
- In AI mode, a `maps_paid_item` has no `domain` and no `place_id` (tested on 2026-12-04). To know if an ad is the user's own, compare its `title` with the business name.
- Find the user's business by `place_id`. If it is not in the 10 results, write the rank as empty.
- Write `status` in `local-grid.csv`: `ranked` (the business is in the 10 results), `not_ranked` (results, but not the business) or `no_results`.
- Status `40601` or `40602` means that the task is not ready. It is not `no_results`. Follow "Task readiness" in `serp.md`.
- Status 40102 means "no places in this map area". It does not mean "rank lost". Write `status: no_results` and count these points apart in the report. Many such points mean that the zoom is too close.

## M3. Google Maps search now

`POST /v3/serp/google/maps/live/advanced`. One task in each call. A live task costs more than a `task_post` task. Its price is in `price.serp.live.advanced` of `user_data` (see `costs.md`).

```json
[{ "keyword": "<business name> <city>", "location_coordinate": "<latitude>,<longitude>,13z", "language_code": "de", "depth": 10 }]
```

Use it to find the `place_id` of the user's business and of the 3 main local competitors.

- Send the coordinates of the town with zoom 13z, or `location_name` of the city (for example `"Fort Wayne,Indiana,United States"`). With a country `location_code`, the result is national.
- Find the user's place by `domain` (the site domain) and the address first. Then use the name or the phone. A profile can have an older brand name, and the phone can be a call-tracking number.
- If the place is not in the result, send M3 again with the street address and the city in `keyword`. Tested on 2026-12-04: a search by name did not find a renamed profile; a search by address found it.
- Keep `latitude` and `longitude` of the place. Send M3 with `noAiMode: true` when you need them for the grid. AI mode rounds them to 3 decimals (approximately 100 m, tested on 2026-12-04). Full mode gives 7 decimals.
- Exclude the user's own places and other places of the same brand when you name the competitors.
- Skip items with `type: maps_paid_item` (ads). Tested on 2026-12-18: the first item for "dentist" in Soho, London was an ad.
- Use as competitors only places whose `category` or `additional_categories` match the category or the main service of the user. Skip stores, shelters, and services inside a store (for example "ShotVet @ PetSmart"). Tested on 2026-12-05: for "veterinarian" in a small town, 2 of the first 3 other places were vaccination services inside pet stores. If fewer than 3 places are left, send M3 again with `depth: 20`. The price is for each SERP of up to 100 results (documentation, checked on 2026-12-06). `additional_categories` and `is_directory_item` are fields of each place in the documentation.
- For a town name that repeats in other regions, send the coordinates of the town or the full `location_name` (`<town>,<region>,<country>`). See the town check in K1 (`labs.md`).
- For the spam-listing check of `seo-local`, keep these fields of the first 10 places: `rank_group`, `title`, `domain`, `url`, `phone`, `address`, `is_claimed`, `rating.votes_count` and `rating_distribution`. All are fields of a `maps_search` item (documentation, checked on 2026-12-07). Tested on 2026-12-07 with "hvac contractor" in Denver. 5 of the 10 places had a website on a `.site`, `.online`, `.homes` or `.best` domain. Their names had the form "<word> HVAC Service". Their reviews had almost only 4 and 5 stars. Some places have no `domain` and no `address`. In AI mode, a field with no value is not in the item.

## G1. Business Profile data of one place

`POST /v3/business_data/google/my_business_info/live`. One charge for each call. Its price is in `price.business_data.google.my_business_info.live` of `user_data`, not in `my_business_info.task_post` (see `costs.md`).

```json
[{ "keyword": "place_id:ChIJQZBDis9RqEcRMPyRV5bUlXQ", "location_code": 2276, "language_code": "de" }]
```

Keep: `title`, `category`, `address`, `phone`, `url`, `book_online_url`, `local_business_links`, `is_claimed`, `rating`, `rating_distribution`, `total_photos`, `place_topics`, `work_time.work_hours.timetable`, `description`, `latitude`, `longitude`.
- `place_topics` can hold staff names, for example "dr" and a name. Replace each such key with `[name]` before you save the cache (workspace contract, rule 11). Tested on 2026-12-18 with P1: 9 such keys for dentists in 2 of 4 London areas.

- AI mode rounds `latitude` and `longitude` to 3 decimals and removes fields with the value `null`. Send G1 with `noAiMode: true` when you need exact coordinates or need to know that a field is empty.
- Remove the query string (for example `utm_` parameters) from `url` before you compare it with the site.

`place_topics` lists the words that reviews mention most, with the count.

`book_online_url` is the URL of the "book online" button. `local_business_links` lists the ways to act from the result. Its items have the `type` `reservation`, `order` or `menu` (documentation, checked on 2026-12-07). Each item has `title` (the domain of the booking, order or menu system) and `url`. The booking-link check of `seo-local` compares the business name on these pages with the profile.

## R1. Post a reviews task

`POST /v3/business_data/google/reviews/task_post`. The charge is for each 10 reviews.

```json
[{ "place_id": "ChIJQZBDis9RqEcRMPyRV5bUlXQ", "location_code": 2276, "language_code": "de",
   "depth": 50, "sort_by": "newest", "tag": "<run_id>|reviews|<place_id>" }]
```

Use the `run_id` of the grid of the same run (`grid-...`, recipe M1). If the run has no grid, use a `run_id` of the kind of the skill, for example `comp` or `voice` (workspace contract).

Use `depth` in steps of 10. You pay for each 10 reviews. The default `depth` is 10 and the maximum is 4,490 (documentation).

`sort_by` values: `newest`, `highest_rating`, `lowest_rating`, `relevant` (default) (documentation, checked on 2026-12-15). Tested on 2026-12-15: the 40 newest reviews of 6 clinics had almost only 5 stars. `lowest_rating` with `depth: 10` returned their 1 to 3 star reviews and 3 complaint themes.

- With `depth: 50`, a busy place can have all 50 reviews inside a few weeks. Then the review speed is higher than 50 in 90 days. Calculate the speed from the dates: reviews in 30 days = 50 ÷ (days between the oldest and the newest review) × 30. Tested on 2026-12-04: 4 of 7 places had all 50 reviews inside 90 days.
- For an exact count in 90 days, send the task again with `depth: 100` (10 times the cost of 10 reviews). Do this only for the user's places.
- Old reviews with 1 or 2 stars and no reply also count: people can read them for years (common practice). To count them for the user's place, send one task with all reviews. Set `depth` to the total review count, rounded up to 10 (maximum 4,490). The charge is for each 10 reviews. One review is approximately 1.5 KB, so 224 reviews are approximately 340 KB. Give the call to a sub-agent, or read the file with `jq`: `select(.rating.value <= 2 and .owner_answer == null)`. Tested on 2026-12-05: the last 50 reviews had 9 unanswered reviews with 1 or 2 stars, but only 1 in the last 90 days.

## R2. Get the reviews

`GET /v3/business_data/google/reviews/task_get/<id>`. No cost. The results stay available for 30 days. Status `40601` or `40602` means that the task is not ready: follow "Task readiness" in `serp.md`.

Keep for each item: `review_id`, `review_url`, `timestamp`, `rating.value`, `review_text`, `original_review_text`, `original_language`, `owner_timestamp`, `review_highlights`, and `has_owner_answer` (true when `owner_answer` has a value). Do not keep the text of `owner_answer`: it often names the reviewer and the staff. Replace the names of staff and reviewers in the review texts with `[name]`.

When `original_review_text` has a value, `review_text` is a Google translation into `language_code`. Quote `original_review_text`, and write `original_language` as the language (tested on 2026-12-16: English reviews of a French task came as French translations).

`owner_timestamp` is calculated from "time ago" text: use it only as an approximate month. An edited review gets the date of the edit as `timestamp` (tested on 2026-12-15).

A review without `owner_answer` has no reply from the owner. In the cache, it has `has_owner_answer: false`.
