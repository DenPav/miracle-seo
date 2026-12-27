# Review analysis

The user selected analysis only. Do not write reply drafts.

## Collect

1. Send recipe R1 for each location and for the 2 strongest local competitors: `depth: 50`, `sort_by: newest`. Do not select a suspected spam listing as a competitor (see "Spam listings in the map results" in [profile check](profile-check.md)).
2. For each location of the user, send R1 one more time with `sort_by: lowest_rating` (a documented value, checked on 2026-12-06). Set `depth` to the number of 1-star and 2-star reviews in `rating_distribution` of G1, rounded up to the next 10, maximum 100. Skip it if that number is 0. It finds the old negative reviews that the 50 newest do not show. DataForSEO charges for each 10 reviews.
3. Before you get the reviews, send `GET /v3/business_data/google/reviews/tasks_ready` (no cost, documentation checked on 2026-12-07). Get with R2 only the tasks with your `run_id` in `tag`. If a task is not in the list, or R2 returns `40601` or `40602`, wait 2 minutes and try again. After 30 minutes, tell the user which place has no reviews. Do not compare a place without data.

## Measure

For each place:
- Average rating of the last 50 reviews, and of the 10 newest. A difference of 0.3 or more is a trend (Miracle SEO rule).
- Recent rating: the average of the last 50 reviews of the business against the median of the competitors' last 50, and against the profile `rating`. The profile rating includes old reviews, so it can hide a fall.
- Reply rate: reviews with `has_owner_answer: true`, divided by all reviews.
- Unanswered negative reviews: rating 1 or 2 with `has_owner_answer: false`. Count them in the newest and the lowest-rating reviews together, with each review one time. Write how many are in the last 90 days and how many are older.
- Date of the newest review and date of the newest owner answer (`owner_timestamp`). A long time since the last reply shows that nobody manages the reviews.
- Review speed: reviews per 30 days. Calculate it from the dates of the reviews that you have: number of reviews ÷ days between the oldest and the newest review × 30.
- If all 50 reviews are from the last 90 days, the place gets reviews faster than the sample shows. Say "50 or more in <days> days". Send R1 again with a higher `depth` only if the user wants the exact number (charged for each 10 reviews).

## Themes

1. Start with `place_topics` from recipe G1.
2. Read the review texts. Group the praise and the complaints into 3 to 6 themes, for example price, staff, waiting time, quality.
3. Count the reviews for each theme.
4. Compare the themes of the business with the themes of the competitors.

## Report

Write a table for each place. Columns: profile rating, number of reviews, average of the last 50, trend, reply rate, newest review, newest reply, unanswered negative reviews, review speed. Give the unanswered negative reviews for the last 90 days and for all dates. Then the main themes. Do not quote reviews with the name of the reviewer.

Write each problem to `seo/issues.csv` with the review checks in [profile check](profile-check.md). A problem that is only in the report does not reach the content plan or the report actions.

The business can be weak in the map results (see `review_speed` in [profile check](profile-check.md)). Then say in the first lines of the local report that reviews are the main local task. Then give the review request steps of the fix.
