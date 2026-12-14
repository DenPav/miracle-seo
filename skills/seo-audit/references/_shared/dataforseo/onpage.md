<!-- Generated from shared/dataforseo/onpage.md of the Miracle project. Do not edit this copy. -->

# DataForSEO On-Page and Lighthouse recipes

All paths start with `/v3/on_page/`. Read `basics.md` first.

Tested on 2026-12-03 with a 20-page crawl. Parameters checked against the documentation on 2026-12-03.

| ID | Recipe | Use it for |
|---|---|---|
| O1 | Start a site crawl | Audit |
| O2 | Get the crawl summary | Audit: site checks and counts for each check |
| O3 | Get example pages for one check | Audit: evidence |
| O4 | Get the data of selected pages | Audit: priority pages |
| O5 | Get the non-indexable pages | Audit: indexation |
| O6 | Check one page now, with or without JavaScript | JavaScript test, single page check |
| O7 | Lighthouse lab test of one page | Page speed |
| O8 | Find the pages with almost the same content as one page | Audit: check `duplicate_content` |
| O9 | Get the hreflang links of one page | Audit: international checks |
| O10 | Get the redirect chains of the crawl | Audit: redirect hops |

## Basis of the SEO rules in this file

The recipes are procedures. Some notes also give an SEO rule. Each rule has a basis label from `methods.md`. "(Google)": a Google page says it. "(common practice)": SEO practice. "(Miracle SEO rule)": a threshold or a severity that we chose. The severities in "Site checks by hand" are Miracle SEO rules.

## Size and time

- One page row (O3, O4, O6, O8) is approximately 6 to 12 KB in AI mode. Ask for 3 pages or fewer in one call when the response comes into your context (below 30 KB, see `basics.md`). Ask for a maximum of 5 pages when your tool saves the response to a file. Most of the size is `resource_errors` and `htags`.
- Some themes put long hidden text on each page, for example policy texts in pop-up windows. Then one row can be 23 to 25 KB (tested on 2026-12-04 on a Shopify site). Send the first O3 or O4 call with `limit: 1` and check the size.
- A crawl with the default `crawl_delay` (2,000 ms) takes approximately 2 to 3 seconds for each page. 1,000 pages take approximately 35 to 55 minutes. A slow site or a site behind Cloudflare can take longer: 740 pages took approximately 90 minutes (tested on 2026-12-05). `crawl_progress` can stay `in_progress` some minutes after the last page.
- You can get the crawl results for free for 30 days.

## Cost

The crawl has a charge for each page of `max_crawl_pages`. Get the current price with "Current prices" in `costs.md`.

- `enable_javascript`, `load_resources` and `enable_browser_rendering` cost more than a basic crawl.
- `enable_browser_rendering` costs the most. It includes JavaScript and resources.
- Ask the user before you turn on one of these options.
- Lighthouse (O7) has a charge for each page.

## O1. Start a site crawl

`POST task_post`

```json
[{ "target": "example.com", "max_crawl_pages": 1000, "enable_www_redirect_check": true,
   "priority_urls": ["https://www.example.com/", "https://www.example.com/shoes"] }]
```

- Send `target` without `https://` and `www.`.
- `max_crawl_pages`: DataForSEO charges for all `max_crawl_pages` when you post the task. The Task POST documentation says "charged only for posting a task". The OnPage overview says that DataForSEO refunds the difference after the task when the site has fewer pages than `max_crawl_pages` (checked on 2026-12-07). We did not test the refund. Estimate the cost with the full `max_crawl_pages` (see `costs.md`). Set the number from the size of the site. The `seo-audit` skill gives the table (crawl size). 1,000 pages take approximately 35 to 90 minutes.
- `priority_urls`: up to 20 absolute URLs on the `target` domain. The crawler gets them first. Put the priority pages of the audit here. Then they are in the crawl when the crawl stops at the limit (documentation, checked on 2026-12-04).
- For a site that is not in English, add `"disable_page_checks": ["low_readability_rate"]`. This check uses the English Flesch–Kincaid formula. It marked normal German and Ukrainian pages in tests on 2026-12-04.
- `enable_www_redirect_check: true` adds the site check `test_www_redirect`. Without it, the summary does not have this check.
- Add `"enable_javascript": true` only when the JavaScript test in the audit skill says so.
- Add `"accept_language": "<language_code>"` if the site shows a different language for each visitor. Some sites block a crawler without this header. The crawler without JavaScript does not run a redirect by browser language that a script makes (see "Sites that redirect by browser language").
- Keep the task `id` from the response. Write it to the research log.

### Parameter copies of pages

Shops make many URLs for one page: product variants, sort and filter parameters, cart links, search tracking. The crawler counts each URL as a page, so a 1,000-page crawl can spend half of its pages on copies. Block them with `custom_robots_txt`. The default `robots_txt_merge_mode` is `merge`: the crawler uses the rules of the site and your rules (documentation, checked on 2026-12-05). Do not send `override`.

```json
[{ "target": "example.com", "max_crawl_pages": 1000, "enable_www_redirect_check": true,
   "custom_robots_txt": "Disallow: /*?variant=\nDisallow: /*?_pos=\nDisallow: /*?pr_prod_strat=" }]
```

- Write one `Disallow` line for each parameter. Separate the lines with `\n`. The `*` wildcard works.
- Tested on 2026-12-04 on a Shopify site: the crawler did not crawl the `?variant=` URLs. Recipe O5 then lists them with `reason: robots_txt`.
- Rules for each platform. Use the parameters and the path copies that you see in the sitemap or in the links of the home page:

| Platform | Lines |
|---|---|
| Shopify | `Disallow: /*?variant=`, `Disallow: /*?_pos=`, `Disallow: /*?pr_prod_strat=`, `Disallow: /collections/*/products/` |
| WooCommerce | `Disallow: /*?add-to-cart=`, `Disallow: /*?orderby=`, `Disallow: /*?filter_`, `Disallow: /*?min_price=` |
| Any site | `Disallow: /*?utm_`, `Disallow: /*?srsltid=`, `Disallow: /*?s=` |

- Shopify themes often link products as `/collections/<collection>/products/<handle>`. These are copies of `/products/<handle>`, with a canonical tag to it. Add `Disallow: /collections/*/products/` when the home page links to such URLs. The product stays in the crawl at `/products/<handle>`. Tested on 2026-12-05: without the line, a crawl of 1,000 pages spent 874 pages on such copies and checked only 126 real pages. With the line, all crawled pages were canonical, and O5 listed the copies with `reason: robots_txt`.
- Pages whose canonical tag points to another URL get few page checks. The documentation of `on_page/pages` gives many checks only for pages with the `canonical` check `true`. Examples: `no_h1_tag`, `low_content_rate`, `has_render_blocking_resources` (checked on 2026-12-06).
- Do not block a parameter that makes a real page, for example `?page=` on a site whose category pages exist only with it. Check one URL first.
- Do not block WooCommerce attribute archives (for example `/color/red/`) with this field. They are real URLs. The audit reports them.

## O2. Get the crawl summary

`GET summary/<id>`. No cost. Approximately 3 KB in AI mode and 5 KB in full mode.

- While the crawl runs, send O2 in AI mode to check `crawl_progress`. It is `in_progress` or `finished`. Do not read the counts until it is `finished`.
- When it is `finished`, send O2 one more time with `noAiMode: true`. Read the site checks and the counts from this response. AI mode removes the `false` site checks and the counts with the value 0 (tested on 2026-12-04: AI mode did not show `test_canonicalization: false` and `test_www_redirect: false`).
- `crawl_stop_reason` tells you why the crawl stopped. `limit_exceeded` means that `max_crawl_pages` stopped it. `empty_queue` means that the crawler crawled all the pages that it found.
- Do not use `crawl_status.pages_in_queue` of the final O2 as the number of pages that were not checked. It is often 0 after the crawl stops. Tested on 2026-12-04: 2 crawls with `limit_exceeded` had 1,552 and 1,999 pages in the queue while they ran. At the end, they had 0. A third crawl also had 0 at the end. To count the pages that were not checked, compare the sitemap list with the crawl (next section). Do not use the sitemap count minus `pages_crawled`. When the crawl fetches copies, the result is wrong or negative (tested on 2026-12-05: 628 − 1,000 = −372). If you saw a `pages_in_queue` value while the crawl ran, you can say "at least <value> more pages were found".
- If `empty_queue` and the sitemap has more URLs than `pages_crawled`, the crawler did not find some sitemap pages through links. The crawl does not read the sitemap by default.
- `domain_info.extended_crawl_status` must be `no_errors`. Other values mean that the crawler could not read the site.
- Force stop: `POST /v3/on_page/force_stop` with `[{ "id": "<task_id>" }]`. No cost. The data of the pages that the crawler fetched stays available, and `crawl_status.crawl_stop_reason` becomes `force_stopped` (documentation, checked on 2026-12-07). `seo-audit` uses it when a crawl stalls: `crawl_status.pages_crawled` does not grow for a long time.
- `domain_info.checks` has the site checks. A `false` value can be a problem. See the audit checks list.
- `test_www_redirect: false` is not a problem when `www_redirect_status_code` is 301 or 308. The check expects 301. Some hosts, for example Framer, use 308.
- `test_canonicalization` is a test of the IP address of the server, not of canonical tags. The crawler opens the site by its IP address. The value is `true` only when `canonicalization_status_code` is 301 (documentation, checked on 2026-12-05). In 4 crawls on 2026-12-04, the value was `false` with status 200 or 403. Behind Cloudflare and on shared hosts, 403 is normal. Status 4xx is not a problem. Status 200 means that the IP address shows the site as a second host. That is a low problem.
- The site checks `test_https_redirect`, `test_www_redirect`, `test_canonicalization`, `test_page_not_found`, `test_directory_browsing` and `test_hidden_server_signature` can be missing in the full response, and their `*_status_code` fields are then `null`. Tested on 2026-12-04: 3 of 7 crawls of 1,000 pages had none of them, although the task had `enable_www_redirect_check: true`. A 30-page crawl of one of these sites had them. The documentation does not say when they are missing. A missing site check is not "no problem". Do the checks by hand (next section).

### Pages not checked

The crawl can fetch copies of a page (`/path` and `/path/`, parameters, collection copies) and miss real pages. Count the sitemap pages that the crawl did not fetch:

1. Make the list of the sitemap URLs. Read all sitemaps of the site: the ones in robots.txt and `/sitemap.xml`.
2. Count each page one time. These forms are one page: with and without the slash at the end, with and without `www.`, `http` and `https`. The result is the number of unique sitemap pages.
3. Send O3 with `noAiMode: true`, `limit: 1` and the filter `[["url", "in", [<up to 150 URLs of the list>]]]`. Write each URL in the form of the sitemap. Read `total_items_count`: the number of these URLs that the crawl fetched. AI mode does not show `total_items_count`. Tested on 2026-12-06: a filter with 150 URLs worked. The call has no cost.
4. Do step 3 for each group of 150 URLs. Add the counts.
5. Pages not checked = unique sitemap pages − the sum of the counts. The number is never negative.
6. A page that the crawl fetched only in another form (for example without the slash) counts as not checked. Its checks ran on a copy.
7. For a sitemap with more than 1,500 unique pages, do steps 3 to 5 for one random group of 150. Multiply the share of the group by the number of unique pages, and write "approximately".

### Site checks by hand

Use these checks when a site check is missing or `null` in the full O2 response. They cost nothing. Write "checked by hand" in the report.

1. HTTP to HTTPS. Request `http://<domain>/`. Expected: status 301 or 308, and `location` starts with `https://`.
2. The other host form. If the site uses `www.`, request `https://<domain>/`. Else request `https://www.<domain>/`. Expected: status 301 or 308 to the main host. A 404, a certificate error or the same page with status 200 is a problem.
3. A page that does not exist. Request `https://<main host>/miracle-check-<6 random letters>/`. Expected: status 404 or 410. Status 200 is a soft 404. Then read the `<title>` of the page and write it as evidence. A 301 to the home page is also a soft 404.

Also do these checks on each site. They find copies and hosts that O2 does not show:

4. Canonical tags. Count the `<link rel="canonical">` tags in the HTML of the home page and one priority page. O6 shows only one canonical, also when the HTML has two (tested on 2026-12-05 on a Webflow site with a custom-code canonical). Two tags with different URLs are a high problem: `multiple_canonicals`.
5. Slash copies. Request one inner page with and without the slash at the end. Read the canonical link of each form. If both return 200, it is a medium problem: `trailing_slash_duplicates`. It is low when both forms have a canonical link to the same main form, and the links and the sitemap use that form. See the row in `checks.md` of `seo-audit`.
6. Hosts of the CMS. Look in L13 and in the HTML for a host of the CMS or a test host, for example `*.webflow.io`, `*.myshopify.com`, `wf.<domain>`, `staging.<domain>`. Request its home page. Status 200 with ranked keywords in L13 is a medium problem: `cms_origin_indexed`.
7. Two sitemaps. If robots.txt names a sitemap and `/sitemap.xml` is a different file, count the URLs of each. More than 5% of URLs in only one of them (Miracle SEO rule) is a medium problem: `sitemap_conflict`. More than one sitemap is allowed (Google). The problem is different URL forms of the same page. Fix: "Use the final URL form of each page in all sitemaps. Name each sitemap in robots.txt. Remove a sitemap that is an old copy."
8. Proxy paths. Signs of a proxy: `data-wf-domain` of Webflow is not the public host, or the `server` header names a proxy. Then request 5 sitemap URLs of different folders. A 404 for a URL in the sitemap is a high problem of the proxy rewrite rules: `proxy_rewrite_404`. Report it with the folder.
9. robots.txt status. Request `https://<main host>/robots.txt` without following redirects. Write the status and the time (`%{time_total}`). Google rules (robots.txt documentation, checked on 2026-12-07):
   - Status 200: Google uses the rules.
   - Status 4xx (not 429): Google crawls as if the file does not exist. That is not an error.
   - Status 5xx or 429: Google stops crawling the site for the first 12 hours. Then it can use the last good copy for up to 30 days.
   - Timeout or network error: Google generally stops crawling the site until the file answers.
   - Redirects: Google follows at least 5 hops. After that, it treats the file as 404.
   - Google ignores the content after the first 500 KiB of the file. Read `%{size_download}`.
   - A server error, a timeout or a network error is `robots_txt_error`.
10. Sitemap content. Google recommends only canonical URLs in a sitemap. A redirect or an error page is not a canonical URL. Use the sitemap list of "Pages not checked". Send O3 with `noAiMode: true`, `limit: 3`, `["url", "in", [<up to 150 sitemap URLs>]]` and one more filter: `["status_code", "<>", 200]` or `["checks.canonical", "=", false]`. Read `total_items_count` and the 3 examples. Compare the list with the `noindex` rows of O5 too. Also check the sitemap files (Google, checked on 2026-12-07). A sitemap has a maximum of 50,000 URLs and 50 MB uncompressed. A sitemap index cannot list another sitemap index. The audit skill gives the threshold and the severity.
11. Phone and desktop HTML. Google indexes the phone version of a page, and most Googlebot requests use the phone crawler (Google). Request the home page and one priority page 2 times: with a phone user agent and with a desktop user agent. Compare the title, the H1, the robots meta tag, the canonical link and the length of the HTML. Without a shell, send O6 two times with `custom_user_agent` and the `custom_js` of "Read tags with custom_js" (one basic page check each, tested on 2026-12-07).
12. `X-Robots-Tag` header. The crawl data has no field for this header. Request each priority page with `curl -s -D - -o /dev/null` and read the `x-robots-tag` lines. The header can have the same rules as the robots meta tag (Google).

With a shell, use one `curl` command for each URL. It does not follow redirects:

```bash
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' --max-time 15 -A 'Mozilla/5.0' 'http://example.com/'
```

For check 9, add the time and the size: `-w '%{http_code} %{redirect_url} %{time_total} %{size_download}\n'`. For check 11, use these user agents and compare the two files:

```bash
curl -sL --max-time 20 -A 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36' -o phone.html '<url>'
curl -sL --max-time 20 -A 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' -o desktop.html '<url>'
```

A bot protection can block `curl` (status 403 or a challenge page). Then the result does not show what Googlebot gets. Use O6, or tell the user to test the page with the URL Inspection tool in Search Console.

Without a shell, use your web fetch tool and read the status and the `Location` header. If the tool follows redirects and does not show them, send recipe O6 for the URL (one basic page check) and read `status_code` and `location`.
- `page_metrics.checks` has the number of pages for each check. In AI mode, checks with 0 pages are not in the response.
- Some checks in `page_metrics.checks` are good signs, for example `is_https`, `canonical`, `seo_friendly_url` and `has_html_doctype`. Do not report them as problems.
- 4 checks are not in `page_metrics.checks`: `duplicate_title`, `duplicate_description`, `duplicate_content` and `broken_links`. Their counts are in `page_metrics`.
- `broken_links` also counts links to `/cdn-cgi/` URLs of Cloudflare, for example `/cdn-cgi/l/email-protection` (the address that Cloudflare puts in place of an email link). They are not broken pages. Remove them before you report the check. See "Do not report" in `checks.md` of `seo-audit`. Tested on 2026-12-07: the only 404 of 5 pages was the `/cdn-cgi/` URL.
- `page_metrics.non_indexable` counts all URLs that search engines cannot index, also files and API addresses.

## O3. Get example pages for one check

`POST pages`

```json
[{ "id": "<task_id>", "filters": [["checks.no_description", "=", true]], "limit": 5 }]
```

Keep: `url`, `status_code`, `meta.title`, `meta.description`, `meta.htags.h1`, `click_depth`, `checks`.

- `is_http` counts the `http://` URLs that the crawler found. Most of them redirect to `https://`. Add `["checks.is_redirect", "=", false]` to the filter to get only the `http://` pages that do not redirect. Tested on 2026-12-04: the 6 `is_http` URLs of a Shopify site were all redirects, and this filter gave 0 rows.
- `duplicate_content` is true for many pages when the template adds the same long text to each page (menus, product grids, hidden policy texts). Check 3 example pages with recipe O8 before you report it.
- Redirect rows have `resource_type: redirect`, the redirect `status_code` (for example 301) and the target in `location`. To count the temporary redirects, send `[["checks.is_redirect", "=", true], "and", ["status_code", "in", [302, 303, 307]]]` with `noAiMode: true` and `limit: 1`, and read `total_items_count` (tested on 2026-12-07). Google treats 301 and 308 as permanent. It treats 302, 303 and 307 as temporary, a weak signal for the target (Google).

- To count pages without reading them, send O3 with `noAiMode: true` and `limit: 1`. Read `total_items_count`. AI mode does not show it. The call has no cost. Tested on 2026-12-06 on a crawl of 1,000 pages: `[["checks.canonical", "=", true], "and", ["status_code", "=", 200]]` gave 500 (the real pages).
- `page_metrics.checks.canonical` of O2 is the number of pages whose canonical tag points to the page itself.
- Do not use `checks.from_sitemap`. It was `false` on all pages of a test crawl of a site with a sitemap (2026-12-06).

`duplicate_title`, `duplicate_description`, `duplicate_content` and `broken_links` are top-level fields of a page, not fields in `checks`. Filter them without the prefix: `[["duplicate_content", "=", true]]`. With the prefix, the call fails with status 40501 (tested on 2026-12-04).

## O4. Get the data of selected pages

`POST pages`

```json
[{ "id": "<task_id>", "filters": [["url", "in", ["https://example.com/", "https://example.com/shoes"]]], "limit": 5 }]
```

Use the exact URLs from the crawl, with `https://` and the correct `www.` form. Keep the same fields as in O3, and `meta.content.plain_text_word_count`, `meta.inbound_links_count`, `meta.canonical`, `page_timing.duration_time`, `onpage_score`, `size`.

### HTML size

Googlebot reads only the first 2 MB of an HTML file. The limit applies to the uncompressed file (Google, Googlebot documentation, checked on 2026-12-07). The crawl has 3 size fields:

| Field | Meaning |
|---|---|
| `size` | the uncompressed HTML in bytes. Use this field for the 2 MB rule. |
| `encoded_size` | the size as sent by the server (compressed with gzip or br) |
| `total_transfer_size` | the compressed size of the transfer |

Tested on 2026-12-07 on a Shopify page with `content_encoding: br`: `size` 387,242, `encoded_size` 55,035. `size` was equal to `total_dom_size`. With `enable_javascript: true`, `size` is the size of the rendered page: on a test page it was 92,112 with JavaScript and 77,202 without.

- The check `size_greater_than_3mb` uses 3 MB, and `large_page_size` uses 1 MB. These are DataForSEO thresholds, not Google limits.
- To find the HTML pages above 2 MB in the crawl, send O3 with `[["resource_type", "=", "html"], "and", ["size", ">", 2000000]]`, `noAiMode: true` and `limit: 1`. Read `total_items_count`. The filter on `size` works (tested on 2026-12-07).

## O5. Get the non-indexable pages

`POST non_indexable`. Approximately 0.2 KB for each row.

```json
[{ "id": "<task_id>", "limit": 100,
   "filters": [["reason", "in", ["meta_tag", "http_header", "too_many_redirects"]], "and",
               ["url", "not_like", "%wp-json%"], "and", ["url", "not_like", "%add-to-cart=%"], "and",
               ["url", "not_like", "%?s=%"]] }]
```

Keep: `url`, `reason`.

- The possible values of `reason` are `robots_txt`, `meta_tag`, `http_header`, `attribute` and `too_many_redirects`. The filter keeps the reasons that a site owner sets on purpose.
- `robots_txt` rows can be thousands and hide the real `noindex` pages. Do not read all of them. Send a second call only for the pages that must rank: the priority pages and the target pages of the keyword map.

```json
[{ "id": "<task_id>", "limit": 100,
   "filters": [["reason", "=", "robots_txt"], "and",
               ["url", "in", ["https://example.com/", "https://example.com/shoes"]]] }]
```

- Tested on 2026-12-07: this filter returned the blocked URL of the list and no other rows. Use the URL form of the crawl.
- Google cannot crawl a page that robots.txt blocks. It also cannot see the `noindex` or the canonical link of that page (Google). A blocked page can still be in Google's index with no text. A page that must rank and is in this result is a problem.
- The rows also include the URLs that your `custom_robots_txt` blocks (recipe O1). Ignore a row when one of your own `Disallow` lines matches its URL.
- The documentation does not explain `attribute`. In a test on 2026-12-04, `attribute` rows were affiliate short links and also normal articles without a robots meta tag. Do not report an `attribute` row as `noindex` before you check the page HTML.
- Ignore URLs that are not pages: feed files, API addresses, search results (`?s=`) and cart links (`?add-to-cart=`). Also ignore sort, filter and language parameters (`?orderby=`, `?filter_`, `?clang=`). On a WooCommerce site, all 100 rows of a test were such URLs.

## O6. Check one page now

`POST instant_pages`. The charge is for each page. JavaScript costs much more.

```json
[{ "url": "https://example.com/", "enable_javascript": true }]
```

Send `url` with `https://`. Omit `enable_javascript` for the test without JavaScript. Keep `meta.content.plain_text_word_count`, `meta.htags.h1`, `meta.internal_links_count`.

- With `enable_javascript: true`, compare the `url` of the result with the URL that you sent. If it is a different language folder (for example `/en/`) or the status is 4xx or 5xx, the site redirects by browser language. See "Sites that redirect by browser language".
- O6 also has `meta.canonical` (one canonical URL), `meta.title`, `meta.follow` (`false` when the robots meta tag has `nofollow`), `size`, `status_code` and `location`. It has no field for `noindex`, for the full robots meta tag or for the `X-Robots-Tag` header (documentation, checked on 2026-12-07).

### Read tags with custom_js

`custom_js` runs your script on the page and returns the value of the variable `meta` in `custom_js_response`. Use it to read the tags that O6 has no field for. The script must run in 700 ms or less.

```json
[{ "url": "https://example.com/",
   "custom_js": "let r=document.querySelector('meta[name=robots]');meta={robots:r?r.content:null,canonicals:Array.from(document.querySelectorAll('link[rel=canonical]')).map(x=>x.href),a_href:document.querySelectorAll('a[href]').length,nosnippet:document.querySelectorAll('[data-nosnippet]').length,hreflang:Array.from(document.querySelectorAll('link[rel=alternate][hreflang]')).map(x=>x.hreflang+' '+x.href)};" }]
```

Tested on 2026-12-07 on a WordPress site:
- Without `enable_javascript`, `custom_js` also ran. It read the HTML from the server, before scripts change it. This is the basic cost.
- With `enable_javascript: true`, it read the rendered page. JavaScript costs much more.
- AI mode removed the empty `hreflang` list. A missing key means an empty list.
- `meta.internal_links_count` (21) was smaller than the `a[href]` count (56). The field counts the links in another way. Compare the same field in both calls. Do not compare one field with the other.

### Raw HTML compared with the rendered page

Use this test when the crawl needs JavaScript. Send O6 two times for the same URL with the `custom_js` above: without JavaScript, and with `enable_javascript: true`. Compare:

| Value | Raw HTML | Rendered page |
|---|---|---|
| Robots meta tag | `custom_js_response.robots` | `custom_js_response.robots` |
| Canonical links | `custom_js_response.canonicals` | `custom_js_response.canonicals` |
| Title, H1 | `meta.title`, `meta.htags.h1` | same fields |
| Links | `custom_js_response.a_href`, `meta.internal_links_count` | same fields |
| Text | `meta.content.plain_text_word_count` | same field |

Google rules for this test (JavaScript SEO basics, checked on 2026-12-07):
- Google can skip the rendering of a page that has `noindex` in the HTML from the server. A script cannot remove that `noindex`.
- Google can skip the rendering of a page with a status that is not 200.
- A script must not change the canonical URL of the HTML. The page must have only one canonical link.
- Google finds links only in `<a>` elements with an `href` attribute.

To save the full HTML of a page, add `"store_raw_html": true` to O6. Then send `POST raw_html` with the `id` of the O6 task (no `url` needed, no cost). Tested on 2026-12-07: the response was approximately 60 KB. Save it to a file. Do not read it inline.

### Sites that redirect by browser language

Some translation plugins (for example GTranslate, Weglot and similar) send a visitor to another language version when the browser language is not the main language. A script in the page does it, so the `Accept-Language` header does not stop it.

- Tested on 2026-12-04 on a WooCommerce site with GTranslate: O6 with `enable_javascript: true` gave `url: https://<site>/en/` and status 402. The same call with `"accept_language": "pl-PL"` gave the same result. Lighthouse (O7) gave status 50301, with `finalUrl` in the `/en/` folder.
- No field changes the browser language. O6 has `accept_language` (a header only). Lighthouse has `language_code` and `language_name`, which set the language of the Lighthouse report (documentation, checked on 2026-12-05). In the test, `language_code: "pl"` gave a Polish report and the same redirect.
- The crawl without JavaScript is not affected. Keep it. Do not turn on `enable_javascript` for this site.
- Do not send Lighthouse again for this site. Write the problem as a finding of the audit: visitors with another browser language get another language version or an error page. Tell the user that speed data is not available for this site.

## O7. Lighthouse lab test of one page

`POST lighthouse/live/json`. One charge for each page.

```json
[{ "url": "https://example.com/", "for_mobile": true,
   "audits": ["metrics/largest-contentful-paint", "metrics/cumulative-layout-shift", "metrics/total-blocking-time"] }]
```

Keep: `audits.largest-contentful-paint.numericValue` (ms), `audits.cumulative-layout-shift.numericValue`, `audits.total-blocking-time.numericValue` (ms), `categories.performance.score` (0 to 1).

- Use AI mode. If `cumulative-layout-shift` or `total-blocking-time` is missing, its value is 0: AI mode removes 0 values. Sometimes the 0 is in the response. Do not send the call again with `noAiMode: true`. In tests on 2026-12-04, full mode returned `result: [{}]` and still had the full charge.
- Status 50301 with a `finalUrl` that is not the `requestedUrl`: the site redirects the test browser (see "Sites that redirect by browser language"). Do not send it again. Status 50301 without a redirect: wait some minutes and try one more time (`basics.md`).
- Status 50000 for one page: skip that page. Test the next page of the same type. Tested on 2026-12-04: 1 of 6 pages returned 50000.

- Send only these 3 audits. The full report is very large.
- The response with 3 audits is approximately 8 KB (`stackPacks` and `configSettings` text). 10 pages are approximately 80 KB.
- These are lab values from one test. They are not field data from real users. Tell the user this in the report.
- Lighthouse has no lab value for INP. Total blocking time is the nearest lab signal. It is not a Core Web Vital.

### Field data

Google uses field data for Core Web Vitals (Google). These are LCP, INP and CLS of real Chrome users, at the 75th percentile, for phones and desktops apart. Lab data does not replace field data.

- DataForSEO has no endpoint for field data (Chrome UX Report). The OnPage overview and the Lighthouse overview list no such endpoint (checked on 2026-12-07).
- `enable_browser_rendering` in O1 and O6 gives LCP and CLS from one emulated browser load. These are lab values too.
- Get field data from the Core Web Vitals report of Search Console when the user connected it.
- Do not ask the user for a CrUX API key. Do not store keys.
- Without field data, write "lab test only" for each speed result.

## O8. Find the pages with almost the same content as one page

`POST duplicate_content`. No cost.

```json
[{ "id": "<task_id>", "url": "https://example.com/page", "limit": 2 }]
```

Keep for each item: `url`, `similarity`.

- Each similar page comes with its full page data, approximately 11 to 12 KB (tested on 2026-12-04). `limit: 2` keeps the response below 30 KB. 0 items means no similar page. 2 items means "2 or more": send the call again with `offset: 2` only when you need the full list.

- The result has the pages whose content is similar to `url`. The default `similarity` threshold is 6 (documentation). A higher number means more similar content.
- Tested on 2026-12-04: a site had `duplicate_content: true` on 79% of its pages. At the default threshold, two example pages had 1 and 0 similar pages. The cause was the shared template, not copied text.
- A shared template can also give `similarity: 8` for pages about different topics. Tested on 2026-12-04 on a WordPress blog: a city guide and a country hub had 8. Compare the titles and H1 headings before you call two pages copies.

## O9. Get the hreflang links of the site or of one page

`POST links`. No cost.

```json
[{ "id": "<task_id>", "page_from": "/en/pricing",
   "filters": [["type", "=", "alternate"], "and", ["hreflang", "<>", ""]], "limit": 20 }]
```

Keep for each item: `link_from`, `link_to`, `hreflang`, `is_valid_hreflang`, `page_to_status_code`.

- Leave out `page_from` to get the hreflang links of all crawled pages (use `limit: 1000`). With `page_from` (a relative URL), you get the links of one page.
- Without the `hreflang` filter, the result also has feed and API links with `rel="alternate"`.
- The crawler reads the hreflang links in the HTML of the page. It does not read the hreflang links in the XML sitemap. Check the sitemap with your web fetch tool.
- To check that two pages list each other, send O9 for each page. A page must also list itself.
- Tested on 2026-12-04 on a site with 2 language versions: the home page gave `uk` (itself) and `ru` with `is_valid_hreflang: true`.
- `x-default`: find it with the filter `["hreflang", "=", "x-default"]`. Google uses it as the fallback page when no language version matches the visitor, for example a language selector page.
- Alternate that is not canonical: send O4 for the `link_to` URLs and compare `meta.canonical` with the URL. Link hreflang only to the canonical URL of each version (common practice). Google prefers the URLs of an hreflang group when it selects a canonical URL (Google). A canonical link to another URL gives a mixed signal.
- Code rules (Google, checked on 2026-12-07): the first part is an ISO 639-1 language code. An optional script (ISO 15924, for example `zh-Hant`) or region (ISO 3166-1 Alpha 2, for example `en-GB`) can follow. A region code alone is not valid. `UK` and `EU` have no effect: use `GB`. `es-419` is not supported. Check these codes yourself, also when `is_valid_hreflang` is `true`.
- Google uses hreflang links in the HTML, in the HTTP header and in the sitemap in the same way. Google does not use `<html lang>` to find the language of a page.

## O10. Get the redirect chains of the crawl

`POST redirect_chains`. No cost. Approximately 1.3 KB for each chain of 2 hops in full mode.

```json
[{ "id": "<task_id>", "limit": 20 }]
```

Keep for each item: `is_redirect_loop`, and for each hop in `chain`: `link_from`, `link_to`, `page_to_status_code`.

- A chain has 2 or more redirects. The number of hops is the number of items in `chain`.
- Tested on 2026-12-07 on a crawl of 640 pages: `total_items_count` was 14. The first item of `chain` was the last hop, and the last item was the first hop. Put the hops in order before you show them: the `link_to` of one hop is the `link_from` of the next hop.
- `page_to_status_code` is in the response but not in the documentation. It was 200 for the final page and 301 for a page that redirects again.
- Add `"url": "<absolute URL>"` to get only the chains that contain that URL.
- The only filter is `is_redirect_loop`, for example `[["is_redirect_loop", "=", true]]`.
- Google rules (checked on 2026-12-07): Googlebot follows up to 10 redirect hops. For a site move, Google recommends no more than 3 hops, and fewer than 5. Redirect each old URL directly to the final URL.
