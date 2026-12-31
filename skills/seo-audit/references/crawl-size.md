# Crawl size

DataForSEO charges `max_crawl_pages` × the page price when you post the crawl (recipe O1). Tested on 2026-12-04: a site with 5 pages and `max_crawl_pages: 1000` was charged for 1,000 pages. The OnPage overview says that DataForSEO refunds the difference when the site has fewer pages (checked on 2026-12-07). We did not test the refund. Estimate the cost with the full limit, and set the limit from the size of the site.

## Count the URLs

1. Read `robots.txt` with your web fetch tool. Find the `Sitemap:` lines. If there are none, try `/sitemap.xml` and `/sitemap_index.xml`. Use a file only if it starts with `<?xml`, `<urlset` or `<sitemapindex`. Some sites return an HTML page with status 200 for a missing sitemap.
2. If the file is a sitemap index, read each child sitemap. Count the `<loc>` entries. Do not count `xhtml:link` entries.
3. If a sitemap has more than 20 child files, count 3 files and multiply by the number of files. Say that the count is an estimate.
4. If you cannot read a sitemap (no file, or status 403), use 1,000.
5. Count each page one time. Make each URL the same form first: lower-case host, no `www.` difference, no `#` part, no end slash (except the home page), no `index.html`. Then remove the copies. Write the count of unique URLs. Save the list to `cache/audit/sitemap-urls.txt` for "Pages not checked".
6. If `robots.txt` names a sitemap, also read `/sitemap.xml`. A proxy or a second system can make a second sitemap. Tested on 2026-12-05 on a Webflow site behind a proxy: 628 and 641 URLs, with different end slashes. If the 2 lists are different after step 5, write one `medium` row `sitemap_conflict-site` (`category: indexation`). Put both counts and 2 example URLs in `evidence`. Fix: "Use the final URL form of each page in all sitemaps. Name each sitemap in robots.txt. Remove a sitemap that is an old copy." Google accepts more than one sitemap. The problem is different URL forms for the same page.
7. A `Sitemap:` line must have the prefix and a full URL, for example `Sitemap: https://example.com/sitemap.xml`. If robots.txt has a sitemap URL without the prefix, write one `low` row `robots_sitemap_line-site` (`category: crawl`). Fix: "Write the line as `Sitemap: <full URL>`."
8. Check the limits. Look for a sitemap with more than 50,000 URLs or more than 50 MB (uncompressed), and for a sitemap index inside a sitemap index. Write one `low` row `sitemap_limits-site` (`category: indexation`). Google does not read such a file. Fix: "Split the sitemap. Name each sitemap in one sitemap index."
9. Read `lastmod` of 5 URLs. A date alone is correct. A date with a time needs a time zone, for example `2026-02-21T18:00:15+00:00`. If the time zone is missing, or all pages have the same date of today, write one `low` row `sitemap_lastmod-site` (`category: indexation`). Also count the pages for each day. If 20% or more of the pages have one day (Miracle SEO rule), open 3 of them. If they show a new date without a significant change, write the row too. Fix: "Write the date of the last significant change of each page." Google uses `lastmod` only when it is correct. It ignores `priority` and `changefreq`: do not report them. (google)

## Set the limit

| URLs in the sitemaps | `max_crawl_pages` |
|---|---|
| 0 to 50 | 100 |
| 51 to 500 | 2 × the count, rounded up to the next 100 |
| 501 or more | 1,000 |
| No sitemap | 1,000 |

The cost is `max_crawl_pages` × the current price of one page. Get the price with [costs](_shared/dataforseo/costs.md).

The crawl also finds URLs that are not in the sitemap, for example redirects, `http://` addresses and URLs with parameters. This is why the limit is 2 times the count.

## Sites with more than 1,000 URLs

Tell the user the count. Give 2 options:

1. **1,000 pages** (default). The priority pages are in `priority_urls`, so the crawl checks them first. The other pages are a sample. Cost: 1,000 crawl pages. Time: approximately 35 to 90 minutes.
2. **Full crawl**: `max_crawl_pages` = 1.2 × the count. Cost: the limit × the price of one page. Time: approximately 2 to 3 seconds for each page, for example 6 to 8 hours for 10,000 pages.

Example: 13,000 URLs in 3 languages. A full crawl is 15,600 pages (15.6 times the cost of the default crawl) and approximately 9 to 13 hours.

Show the estimate from the current prices for each option. Follow "Spend approval" in [costs](_shared/dataforseo/costs.md). Save the answer in the research log with the crawl task.

## Pages not checked

"Pages not checked" is the number of unique sitemap pages that the crawl did not check. Never write a negative number.

The crawl can spend many pages on copies of a page. Examples: the same path with and without an end slash, parameters, Shopify product URLs inside a collection (`/collections/<c>/products/<p>`). Most page checks run only on pages with `checks.canonical: true`. Checked in the documentation of `on_page/pages` and `on_page/summary` on 2026-12-06. A copy whose canonical link points to another URL gets no checks of titles, headings or content.

1. Read `page_metrics.checks.canonical` in the full O2 summary. It is the number of canonical pages.
2. Get the number of real pages with status 200. Send recipe O3 with `noAiMode: true`, `limit: 1` and this filter. Read `total_items_count`. No cost.
   ```json
   [["checks.canonical", "=", true], "and", ["status_code", "=", 200]]
   ```
3. Get the number of copies with the same call and `["checks.canonical", "=", false], "and", ["status_code", "=", 200], "and", ["resource_type", "=", "html"]`. Tested on 2026-12-06 on a Webflow site: 1,000 pages crawled, 500 real pages, 443 copies (`/path` and `/path/`, `?ref=` links).
4. Pages not checked: follow "Pages not checked" in [On-Page recipes](_shared/dataforseo/onpage.md). Compare the list of `cache/audit/sitemap-urls.txt` with the crawl: O3 with `["url", "in", [<up to 150 sitemap URLs>]]`, `limit: 1` and `noAiMode: true`, then `total_items_count`. No cost. The number is never negative. Do not subtract the real pages of step 2 from the sitemap count. Real pages that are not in the sitemap (pagination, tags) then count as checked sitemap pages. Do not use `checks.from_sitemap`: it was `false` on all pages of a test crawl (2026-12-06).
5. Write the real pages of step 2 as a separate line (`real pages`).
   Then check the sitemap URLs that the crawl fetched. Send O3 with `noAiMode: true`, `limit: 3` and `["url", "in", [<up to 150 sitemap URLs>]]`, plus one of these filters: `["status_code", "<>", 200]` or `["checks.canonical", "=", false]`. Read `total_items_count`. Also compare the list with the `noindex` pages of O5. A URL is bad when it has a status that is not 200, a redirect, `noindex` or a canonical link to another URL. If more than 5% of the URLs are bad (Miracle SEO rule), write one `medium` row `sitemap_dirty-site` (`category: indexation`). Fix: "List only live, indexable, canonical URLs in the sitemap. Remove redirects, 404 pages and copies." Google wants only canonical URLs in a sitemap.
6. If the copies of step 3 are more than 30% of the crawled pages (Miracle SEO rule), write one `low` row `canonical_copies-site` (`category: links`). Put the copy count and 3 examples in `evidence`. Get the examples with O3, the filter of step 3 and `limit: 3`. Add the URL pattern of the copies to `custom_robots_txt` for the next crawl (see recipe O1). Fix: "Link to the canonical URL in menus and product grids."

Do not use `pages_in_queue` alone. It can be 0 after a `limit_exceeded` stop (tested on 2026-12-04: 1,552 while the crawl ran, 0 at the end). Write the last `pages_in_queue` that you saw while the crawl ran next to it.

- `limit_exceeded`: write "at least <pages not checked> sitemap pages were not checked". If the copies used more than half of the crawl, also write "The crawl checked <real pages> real pages. Block the copies and crawl again."
- `empty_queue`, but pages are not checked: the crawler follows links and does not read the sitemap. The other sitemap URLs have no internal links, or they are dead. Check 3 of them with your web fetch tool. If they are live pages, write one `medium` row `sitemap_only_pages-site` (`category: links`). Fix: "Add internal links to these pages, or remove them from the sitemap." If they return 404, see "Proxy and origin hosts" in [checks](checks.md).
- `force_stopped`: the audit stopped a crawl that did not grow (Step 5 of the skill). Write "the crawl stopped to grow at <pages_crawled> pages; <pages not checked> sitemap pages were not checked". Do not report the pages that were not checked as missing or broken.
- If the sitemap count is an estimate, say so.
