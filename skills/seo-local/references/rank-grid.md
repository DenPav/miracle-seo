# Rank grid

## Keywords

1. Start with the local keywords in `keywords.csv`, if it exists: keywords with a city or "near me", or with `local_pack` in `serp_features`. Take the keywords with the highest volume for the main service and the main category.
2. Remove the city or town name from each grid keyword. A grid point already sets the place. Example: "physio kendal" becomes "physio".
3. Add a "near me" term only if people in the market use one (common practice). Many languages have no such term. Then use the main service alone.
4. If `keywords.csv` does not exist, use the names of the main services in `offers`.

## Grid points

Run the script for each location:

```bash
node <skill-folder>/scripts/grid.mjs --lat <latitude> --lng <longitude> --size 5 --km <distance>
```

- Use the latitude and longitude of the location in `locations`. If they are missing or have only 3 decimals, get them from M3 or G1 with `noAiMode: true`.
- Distance between points (Miracle SEO rule). A 5 × 5 grid goes 2 steps from the center in each direction, so it covers 4 × the distance from side to side. Select the rule by where the work is done:

  | Business | Distance between points |
  |---|---|
  | Customers come to the business (a shop, a clinic, a restaurant) | 1 km in a city, 3 km in a town, 5 km in the country |
  | The business goes to the customers (a trade, a cleaner, a mobile service), also when it has an office or a showroom in a city | the radius of the service area divided by 2, minimum 1 km, maximum 6 km |
  | Both, for example a shop that also installs at home | the rule of the work that brings most sales. Ask the user if `business.md` does not say. |

  - The radius of the service area: the distance from the office to the farthest main town of "Service area" in `business.md`. If the area is a county or a region, use the distance from the office to its far edge. Use the address of the office as the center, not the center of the area.
  - Example: a service area with a radius of 10 km gives 5 km between points (12z). The grid then covers 20 × 20 km. A 1 km grid covers only 4 × 4 km around the office. Tested on 2026-12-07 for an electrician with an office in a city and a county-wide service area. A grid with 4 km between points (12z) showed no rank in the south half of the area.
  - The maximum is 6 km because 11z is not tested. If the area is much larger than the grid, say so in the report. Do not post a second grid without the approval of the user.
- The script sets the zoom from the distance (see recipe M1 in `local.md`). A larger distance needs a smaller zoom number, because the map must show more places. Use `--zoom` only to change it. 15z, 14z, 13z and 12z are tested. On 2026-12-05, 14z with 1 km gave results at 75 of 75 points. 13z with 3 km gave results at 49 of 50 points, and at 75 of 75 points in a small US town. 11z is not tested.
- If you cannot run Node.js, calculate the points: 1 km is 0.008983 degrees of latitude. For longitude, divide by the cosine of the latitude.

## Batches

1. Make a `run_id` that is unique for the DataForSEO account. Use the form of the workspace contract: `grid-<domain-slug>-<YYYYMMDDTHHMM>`, for example `grid-example-com-20261204T1710`. Add `-<4 letters>` only if two runs can start in the same minute. Other projects on the same account can post tasks on the same day.
2. Post all points of all keywords with recipe M1, up to 100 tasks in one call. Use the tag `<run_id>|<location_id>|<keyword_id>|<row>-<col>`.
3. Write the task IDs from the M1 response (`noAiMode: true`). Wait approximately 5 minutes. If your agent tool blocks a long wait, use a background wait.
4. Before you get results or start sub-agents, check that the tasks are ready. The general rules are in "Task readiness" in `serp.md`. Send `GET /v3/serp/google/maps/tasks_ready` with `noAiMode: true` (no cost). Count the items with your `run_id` in `tag`. Tested on 2026-12-07: each item has `id`, `tag` and `endpoint_advanced`. The list has a task only until you get its result.
   - Start a sub-agent only for a keyword whose 25 tasks are all in the list, or for tasks that M2 already returned.
   - If tasks are missing, wait 2 minutes and send `tasks_ready` again. Status `40601` (task handed: not yet in the queue) and `40602` (task in queue) mean that a task is not ready. Checked in the errors page of the documentation on 2026-12-07. Most tasks are ready after 5 minutes. Some SERP tasks took up to 15 minutes (tested on 2026-12-04).
   - After 30 minutes, get the missing tasks one time with M2. A task that is still not ready stays missing. Tell the user which points are missing and continue with the others.
5. Get the results with M2 in batches of 5 points. Write each batch to `seo/local-grid.csv` before the next batch.
6. With sub-agents, give each sub-agent the 25 points of one keyword, in 5 batches. Put these rules in the prompt of each sub-agent:
   - Write only to your own folder, for example `cache/grid/<run_id>/<keyword_id>/`. Do not use the session scratchpad or `/tmp`. Two sub-agents must not use the same file name.
   - Write files with LF line ends (`\n`).
   - Copy `place_id`, `title` and `rank_group` from the response with a script or `jq`. Do not type them by hand.
   - A point with 10 places is 20 to 35 KB. Read only the fields in "Read each point".
   - `40601` and `40602` mean "not ready". Get the other points first. Then wait 1 to 2 minutes and try the point again, for a maximum of 15 minutes. Do not end with a missing point without a report.
   - End with the line `NOT READY: <row>-<col> <task_id> <last status code>` for each missing point, or `NOT READY: none`.
7. After the sub-agents, compare the rows in `local-grid.csv` with the 25 points of each keyword. Get each missing point yourself with M2. Never calculate the share of the top 3 with missing points as `not_ranked`. If a point is still missing, write no row for it, and write the number of missing points in the report.
8. Without sub-agents, do 2 batches in one session. Tell the user to write "continue local" in a new session.

## Read each point

- Use only items with `type: maps_search`. Ads (`maps_paid_item`) also have a `rank_group`. Do not count an ad as rank 1. Tested on 2026-12-04: an ad of the business had `rank_group: 1` at 3 points.
- In AI mode, a `maps_paid_item` has no `domain` or `place_id` (seen on 2026-12-05). To know if an ad is the user's own, compare its `title`. Do not count it as a rank in any case.
- Find the user's business by `place_id`. Write its `rank_group` to `rank` and `status: ranked`. If it is not in the 10 results, leave `rank` empty and write `status: not_ranked`.
- If the task has status 40102 ("No Search Results"), Google Maps shows no places in this map area. This is not a lost rank. Leave `rank` and `top_place` empty and write `status: no_results`.
- In tests on 2026-12-04, zoom 15z with 3 km between points gave 40102 at 15 to 19 of 25 points in small towns. At 12z or 13z, the same points gave 10 places. If more than 5 of 25 points have 40102, post the grid again with a zoom 1 or 2 lower.

## Results

The grid is a Miracle SEO method. Google ranks local results by relevance, distance and prominence, so the rank changes with the place of the searcher. The share of points in the top 3 and the average rank are Miracle SEO measures, not Google metrics.

For each location and keyword:
- Points with results: 25 minus the points with `status: no_results` and minus the missing points (no row).
- Share of points in the top 3: the number of points with rank 1 to 3, divided by the points with results.
- Average rank: the average of the points with a rank. Write how many points have no rank, and how many have no results.
- The business at rank 1 at most points: the strongest local competitor for this keyword. Do not count the user's own places or other places of the same brand.

In the report, show the grid as a 5 × 5 table. Row 1 is north. Column 1 is west. Write the rank in each cell, "–" for no rank, or "0" for no results. Explain the 2 marks under the table.

The business can be in the top 3 only at the points near the office, while the service area goes much farther. Then tell the owner what this means. Distance is one of the 3 factors that Google names (google). Reviews and a good profile can move the edge of the strong area. But a profile seldom ranks in the map results far from the office (practice). For the towns far from the office, the organic results are the realistic channel. Use a strong service page and real local content (see Step 7 of the skill). Name these towns in the report.
