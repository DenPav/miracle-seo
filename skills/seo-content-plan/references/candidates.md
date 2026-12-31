# Candidates

## Keywords to skip

Skip each candidate whose primary keyword has `status: rejected` in `keywords.csv`, or is a word form of a rejected keyword. Also skip gaps with these keywords. Set such a gap to `status: rejected`. The user removed these keywords before. Do not show them again.

Keywords with `status: not_processed` in `keywords.csv` are real keywords. The keyword limit cut them, so they have no cluster and no SERP data. You can use them as secondary keywords of an item, or as the primary keyword of a `new` item after the page check. Use the click rate of a new page.

## Page check before a `new` item

Before you make a `new` item, look for a page on the same topic. Use all of these sources:

1. The crawl: page title and H1 of each page. Match by title and H1, not only by the URL slug.
2. All XML sitemaps, also the category sitemaps (`product_cat-sitemap.xml` on WooCommerce, `/collections/` on Shopify), and the L8 pages of the site. Categories that do not rank are not in the Labs or SERP data.
3. The `current_url` of the keyword in `keywords.csv`.

Compare the keyword with the slugs in all forms:
- Remove the accents and write each special letter as its base Latin letter. Also try the long form of the language. Examples: `uberstunden` and `ueberstunden` for "Überstunden", `siodelko` for "siodełko", `almeria` for "almería". Polish ą ć ę ł ń ó ś ź ż become a c e l n o s z.
- Other scripts: the transliteration (`kava` for "кава") or a translation (`cofe`, `coffee`).
- Word stems, not full words. Category slugs are often plural (`kaski-rowerowe` for "kask rowerowy").
- Synonyms of the page type: alternative = alternatives = competitors = vs; maker = generator = creator; app = software = tool. Use the same pairs in the market language.

If several pages match, prefer the general page of the topic, for example the travel guide of a city. If you are not sure, ask the user.

A URL that returns 200 does not prove that a page exists. Some sites return 200 for any URL (a soft 404). Check the title and the H1 ("not found", "404").

A URL from Labs, the SERP or a sitemap can also be dead. Before a URL becomes a `target_url` or an existing page, check its status: the status code of the crawl, or one HEAD request without redirects.
- 200, and the title is not a soft 404: the page exists.
- A redirect: use the final URL if it is a page on the same topic. Else the page does not exist.
- 404 or 410: the page does not exist. Search the crawl for a page with the same title or the same last part of the slug, and use its live URL. Write the dead URL as an issue `is_4xx_code-<url-slug>` with `category: crawl`. Use `severity: high` when the URL has keywords or is in the sitemap. The `fix` is "Redirect the URL to the live page, or remove it from the sitemap and the links".

Tested in round 6 (2026-12-05): Labs, the sitemap and the page check gave `/free-rota-template/`. It returned 404. The live page was `/resources/free-rota-template`.

A cluster in `missing_with_own_url` of the `cluster.mjs` summary has a page that ranks below position 20. A `missing` cluster whose keywords have an own `current_url` is the same. When that page is live, it is an existing page: make an `update` item (`optimize`), not a `new` item (`create`).

If a page exists, make an `update` item for it. Calculate its value again (see "Recalculate after the page check" in [scoring](scoring.md)).

## From the keyword map

| Cluster | Item action | Page type |
|---|---|---|
| `action: create` | `new`, after the page check. If a page exists, `update`. | the most frequent page type in the top 10 of the primary keyword |
| `action: optimize` | `update`. A product page as target: see "Category target" below. | the type of the target page |
| `page_status: wrong_intent` | `new` with the correct type, or `update` if the page can change type | the most frequent type in the top 10 |
| `action: merge` or `redirect` | `merge` or `redirect` | the type of the page to keep |
| `action: differentiate` | `update` of the other page. Its primary keyword is the best keyword of that page in `keywords.csv` (`current_url`) that is not in the cannibalized cluster. Its values (`est_value` and `added_value`) are the values of that keyword, or of the cluster of that keyword. Never use the keyword or the value of the cannibalized cluster: the kept page keeps them. If the page has no other keyword, use the topic of its title and leave the values empty. | the type of the other page |
| `action: review` | none. Ask the user to select an action in `seo-keywords` first. | — |

Write `source: keyword_map` and the `cluster_id` in `source_id`.

### Primary keyword of the item

The `primary_keyword` of `keyword-map.csv` is the keyword with the most volume. It is not always the correct target of the item. Select the primary keyword of each item with "Primary keyword" in [keyword methods](_shared/methods.md). It is a cluster keyword that matches the page type of the item, where the site ranks or can rank. Compare the page type of the item with the top 10 of each cluster keyword in `serp-queue.csv`. Write the selected keyword to `primary_keyword` of `content-plan.csv`. Show the keyword of the map as a secondary keyword in the report when it is different.

Round 8 evidence (2026-12-07): the plan used "free forms" (40,500 searches) for a form builder landing page. Its top 10 were other tools and legal form sites. The page ranked 8 for "online form builder" in the same cluster. The draft of `seo-write` used "online form builder".

### Page type of the top 10

`cluster.mjs` finds another page type only from a list of domains. Do this check by hand for each item of the 3-month plan and for each reserved candidate (Miracle SEO rule):
1. Read the 10 top URLs of the primary keyword in `serp-queue.csv`. Get their titles from the cached SERP response, or with recipe S3 for the `task_id` (no cost). If the keyword has no row, or you need a new SERP, send recipe S1 and S3 in full mode (`noAiMode: true`). AI mode has no `item_types`. Write the result to `serp-queue.csv` and the features to `keywords.csv`, as "Get the results" in the SERP batches file of `seo-keywords` says. Then calculate `added_value` again and sort again.
2. Give each result a page type from its domain, its path and its title. Use the types of "Click rate" in [keyword methods](_shared/methods.md). Examples:
   - Specialist sellers: shops or brands that sell only the topic of the item (cheese makers for a cheese hamper page of a general hamper shop).
   - Directories, marketplaces and review platforms.
   - Software lists: "best ... software" posts, also on the blogs of other vendors.
   - Dictionaries, encyclopedias and definition pages.
   - Informational pages (guides, samples, school tasks) for a product, tool or service page, and product pages for a guide.
   Look at the page, not at the owner of the site. A guide or a test on the blog of a brand is a guide. A shop category with a short text is a category. A page that is really both counts as the type of the target page.
3. If 6 or more of the 10 are another page type than the target page, the keyword has the page-type sign. Use positions 11 to 20 and the lower chance in [scoring](scoring.md). Then select the primary keyword again (step 1 of "Primary keyword" in methods): a cluster keyword without the sign comes first.
4. Write the result in the report next to the item, for example "top 10: 7 specialist cheese sellers".

Round 10 evidence (2026-12-07): the first item of a hamper shop plan was "cheese hamper". Its top 10 were 10 cheese specialists, but the item kept chance 0.6. For a testimonial software site, the top 10 of "testimonial" were dictionaries, and the item showed "more than USD 2,980".

### Category target

A shop or a catalog can target a category keyword with a product page. Check each item whose target is a product page (Miracle SEO rule):
1. Count the category or collection pages in the top 10 of the primary keyword. Signs: a category path (`/collections/`, `/category/`, `/c/`, a product folder of the sitemap), a plural title, or a list of many products.
2. If 6 or more of the 10 are category pages, and the site has a category page for the topic, it is the `target_url`. Find it with the page check above (category sitemaps, crawl titles).
3. Say in the plan report that the product page must link to the category page. `seo-write` adds the link with the update.
4. If the site has no category page for the topic, keep the product page. Say in the report that Google shows category pages for this keyword, and offer a `new` category item.

Round 10 evidence (2026-12-07): "chocolate hampers" targeted the product page "for the love of chocolate" (rank 6). The top 10 were category pages, and the shop had the category `/hampers/chocolate`.

## From the gaps

| Gap | Item action |
|---|---|
| `keyword`, and no cluster has the keyword | `new`, after the page check. Run `seo-keywords` again later to cluster it. |
| `quick_win` | `update` of `own_url`. Make the item also when no cluster has the keyword. If 2 competitors have the same quick win, make one candidate. |
| `page_type` | `new`, one item for each missing page type. Mark it for `seo-pages`, because the site has no layout for this type. |
| `serp_feature`, and `own_url` is not empty | `update` of `own_url`. Add facts, data and examples that only the business has, a direct answer near the start and clear headings. |
| `serp_feature`, and `own_url` is empty | the same as a `keyword` gap |

Write `source: gap` and the `gap_id` in `source_id`. Set the gap to `status: planned` when its item goes into the plan.

## From the issues

Use only open issues with `category: content` or `keywords`, on pages with traffic. Examples: thin content, cannibalization, a page group with low quality. Make an `update` item for the page.

One issue has one owner skill (Miracle SEO rule; workspace contract, `issues.csv`). An issue whose fix is a change of one field goes to `seo-fix`, not to the plan. These fields are titles, descriptions, H1 headings, image alt text, internal links and canonical links. Do not make a plan item for it. Round 8 evidence (2026-12-07): a missing H1 of a contact page became a plan item and a change in the `seo-fix` batch.

Exception: the plan already has an `update` item for the same page. Then add the `issue_id` of the field issue to `source_id` of that item and set the issue to `planned`. `seo-write` makes the fix in the draft, and `seo-fix` skips the issue.

Issues of the audit that need page work:
- `page_group_quality-<folder>`: a group of similar pages (templates, locations, products) with low quality. Make one `update` item for the group, with the `page_type` of the group. Use the folder URL as `target_url`, or the top page of the group when the folder has no page. In the report, name the group, its page count and its top pages by search value: improve these first.
- `conflicting_claims-<fact>`: the site says 2 different things about one fact (for example the place of production, opening hours, a price). Make one `update` item for the page with the wrong value, after the owner says which value is true. Ask the user in the plan question.

Also use the open `local` issues of `seo-local`:
- Location pages with the same text (check `unique_text`): an `update` item for the location page. Location without a page (`page_exists`): a `new` item after the page check. Use `page_type: location`.
- Review and profile problems are not page work. Examples: unanswered reviews with a low rating, a low reply rate and slow review speed. Also a name, address or phone that differs in directories, and opening hours that do not agree with the site. Do not put them in `content-plan.csv`. Write them in the plan report as a list "Local tasks for this month", with the location and the issue ID. `seo-report` puts them in the 5 actions when they are the main problem, else one local action.

Write `source: issue` and the `issue_id` in `source_id`. Set the issue to `status: planned` when its item goes into the plan.

## Merge and prune

Make these items from the crawl, L8 and the keyword map. They are important for sites with many old posts.

**Merge.** Make one `merge` item when 3 or more pages of the site are about the same topic with the same intent. Only one of them, or none, ranks in the top 20. Find them by the same cluster, or by the same main words in the title or the slug. The numbers 3 and 20 are Miracle SEO rules. Keep the page with the most traffic. Merge the useful content of the other pages into it. Redirect each merged page to the kept page with a 301. Google says to redirect only to an equivalent page. A cluster with `page_status: cannibalized` is also a merge candidate.
- The same brand, product or place is not enough. Do not merge pages with different intents. Examples: a review, a coupon page, a comparison, a price page, "how to get there". Each answers a different search.
- Pages about different models or different pairs answer different searches ("bosch 300 vs 500" and "bosch 500 vs 800"). Do not merge them.
- Also merge 2 pages whose slugs differ only by a number suffix (`-2`, `-3`). WordPress makes them for copies.

**Prune.** A post or a product page is a `prune` candidate when all of these are true. These thresholds are Miracle SEO signals to review a page. They are not reasons to delete it. Google says that deleting content is a last resort. Never prune the home page, or category, tag, archive or hub pages. Never prune a page type that the profile of the business calls valuable, for example the topic hubs of a publisher. Thin hub pages need an `update`.
- It has no traffic: L8 with the filter `[["page_address", "=", "<full URL>"]]` returns no row (tested on 2026-12-05), or its `etv` is less than 1. A page that is not in the L8 top 100 can still have traffic.
- It has no backlinks, or no backlink data exists.
- It has fewer than 300 words (Miracle SEO signal; Google has no preferred word count).
- It has no update in the last 2 years (date on the page, or `lastmod` in the sitemap). This is a Miracle SEO signal.

For each prune candidate, select the first action that fits:
1. Improve the page, if its topic is useful for the readers or the customers of the site.
2. Merge it into a page with the same intent, and redirect it to that page.
3. Remove it only when it is not useful and you cannot improve or merge it.

Do not remove many pages only to make the site look fresh. Google says that this does not help the rankings.

Old posts outside the topics of the business are a different case. They can have 300 words or more. Examples: "cable vs fiber internet" on a kitchen review site. List old posts outside `offers` (filters 4 and 6 in [keyword methods](_shared/methods.md)) without traffic in the prune list as "off topic: check". The user decides.

A removed page with no equivalent page returns 404 or 410. Redirect a removed page only to a page that answers the same need. Never redirect it to the home page or to an unrelated page: Google treats this as a soft 404. Remove the URL from the sitemap and from the internal links. Show prune items to the user as a separate list. Put 20 or fewer prune items in one plan (Miracle SEO rule). Do not prune legal pages, contact pages or conversion pages.

## Join

1. If 2 candidates have the same target page, join them into one item. Keep all sources and all source IDs, separated by `|`.
2. Join 2 `new` candidates when one of these is true. Keep the candidate with the higher `added_value`. Write the other primary keyword in the report as a secondary keyword.
   - They have the same cluster or the same primary keyword.
   - Their primary keywords have the same words after you remove word order, plural forms, hyphens and filler words. Filler words are "best", "top", "free", "in", "for", "near" and the same words in the market language. Example: "fitness app" and "best fitness apps".
   - Their top 10 results in `serp-queue.csv` share 3 or more URLs.
   - They name the same product or topic with a synonym, a material or a word in another language. Examples: "stainless steel cookware" and "stainless cooking pots"; "non toxic pans" and "non toxic cooking pot"; "ebike" and "rower elektryczny". Use this rule for gap candidates (`keyword` and `serp_feature`) without a row in `serp-queue.csv`.
   - They come from gaps with the same `competitor_url`, or from gaps for one tool ("time card calculator" and "work hours calculator").
   - A `page_type` gap item and keyword gaps of the same page type. Use the keyword with the highest `added_value` as the primary keyword.
3. If 2 candidates have the same primary keyword in the same market, keep one, also when the target URLs differ.
4. A target URL can be a language version for another market (a folder in `language_paths` of `business.md`) or a feed URL (`/feed/`). Then use the page in the primary language.
5. Use the primary keyword of the candidate with the highest `added_value` that names an offer (filter 6 in [keyword methods](_shared/methods.md)). Never use an empty primary keyword when a joined candidate has one. For synonyms with the same volume, use the head-term rule of filter 1, not the shortest form.

### Two or more markets

Use these rules when `keyword-map.csv` or `gaps.csv` has more than one market (Miracle SEO rules):
1. Join candidates with the rules above only inside one market first.
2. Then look at the pages. One page for 2 markets is one item. Examples: the same `target_url`, or a new page on a site without country folders. Add the values of the markets, because the searches are different. Write all cluster IDs to `source_id`.
3. Different pages for 2 markets are 2 items. Examples: a page in `/uk/` and a page in `/ie/`, or pages in 2 languages.
4. The primary keyword, the rank and the chance come from the market with the highest `added_value`.
5. In the plan and the report, show the value of each market of a joined item.

### Pairs for the user

Two single-keyword candidates can ask the same question in different words. If the rules above do not join them, show them to the user as a pair. The user decides.
