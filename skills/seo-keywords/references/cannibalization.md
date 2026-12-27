# Cannibalization

A cluster is cannibalized when 2 or more pages of the site rank for its keywords. This is a common SEO concept, not a Google term or a Google rule. The usual risk: Google can show a different page for each keyword, and then no page gets all the clicks and links. It is a problem only when the pages answer the same intent. Pages with different intents can rank together.

## Not cannibalization

- A brand cluster where the home page and a main section, a brand page or the about page rank together is normal. Google shows them as sitelinks. Set `page_status: exists` and `action: keep`, with the home page as the target.
- A search with the own brand and a topic ("<brand> stainless steel") can show several own pages, as sitelinks do. This is not cannibalization. Set `page_status: exists` and `action: keep` with the best page of the topic as the target. Write the other own pages to `competing_urls`. Then `cluster.mjs` keeps this decision in the next run while the own pages stay the same. Do the same for other pages with different intents that you decide to keep (`cannibalized` + `keep` also stays).
- A page on a subdomain that is not in `subdomains` in `business.md` is not a page of the site.
- Labs URLs with a rank lower than 20 are not a problem. Count only pages in the top 20 (Miracle SEO rule).
- Language versions of the same page are not cannibalization. Example: the hreflang alternates `/ru/teas/puer/` and `/teas/puer/`. The page of the other language can rank for a keyword of the primary language. Then write an `international` issue for the hreflang and the internal links.
- A percent-encoded URL and its decoded form (`/%D0%BA%D0%B0%D0%B2%D0%B0/` and `/кава/`) are one page.

## Publishers

A large publisher has most of its self-competition outside the 150 SERP keywords. Also look for 3 or more posts about the same entity and topic (for example 3 news posts about one store card). Compare the titles of the crawled posts. Only posts with the same intent compete. A review, a coupon page and a comparison about one brand have different intents. Different sub-topics of one place (where to eat, how to get there) are different intents too. Check each group with the site L4 data (`current_url` for each keyword). Write the groups to the report. `seo-content-plan` makes `merge` items from them.

## Select the page to keep

Select the page that matches most of these, in this sequence (Miracle SEO rule):

1. Its type matches the results of the primary keyword. See "Wrong intent" in `clusters.md`.
2. It gets the most estimated traffic for the cluster (Labs `etv`, or the sum of `search_volume` of its keywords).
3. It has the best rank for the primary keyword.
4. It has the shorter and clearer URL.

## Select the action for each other page

The actions are common practice, not Google rules. Google's canonical rules apply to pages with the same or very similar content.

| Situation | Action | What `seo-fix` does later |
|---|---|---|
| The other page has the same topic and little unique content | `redirect` | 301 redirect to the page to keep |
| The other page has the same topic and useful unique content | `merge` | Move the useful content to the page to keep. Then 301 redirect. |
| The other page has its own valuable keywords in a different cluster | `differentiate` | Change its title, headings and internal links to the other cluster |
| The other page is necessary for a different reason, for example a product variant, a location page or a team page of a location | `differentiate` | Change the focus. Add a canonical link only for product variants. Never add one to location pages, service plus town pages or team pages. |

Do not recommend `redirect` or `merge` for a page with more than 30% of the cluster traffic until the user confirms (Miracle SEO rule).

## Write the result

1. In `keyword-map.csv`, keep `page_status: cannibalized`. Write the page to keep in `target_url` and the other pages in `competing_urls`. Write the main action in `action`.
2. In `issues.csv`, add one row:
   - `issue_id`: `cannibalization-<cluster_id>`
   - `severity`: `high` if `current_value` of the cluster is in the top 20% of all clusters of its market, else `medium` (Miracle SEO rule)
   - `category`: `keywords`
   - `check`: `cannibalization`
   - `url`: the page to keep
   - `evidence`: the competing URLs and their ranks
   - `fix`: one sentence with the action for each other page
   - `status`: `open`
   - `source`: `seo-keywords`
