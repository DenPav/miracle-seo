# Audit checks

The table gives the base severity, the category and the fix for each check in the crawl summary (recipe O2).

The `Basis` column tells where the rule comes from: `google`, `practice` or `miracle` (see "Basis of rules" in `methods.md`). All severities are Miracle SEO rules. Google does not give severities. "google" in a row means that Google documents the problem and the fix.

## Severity

| Severity | Meaning |
|---|---|
| `blocker` | Search engines cannot read or trust the site or a priority page. Fix it first. |
| `high` | It removes pages from search or loses much traffic. |
| `medium` | It makes pages weaker in search. |
| `low` | Small effect, or good practice. |

Rules (Miracle SEO rules):
1. If a page check affects a priority page, raise the severity one level. `low` becomes `medium`, `medium` becomes `high`. Do not raise to `blocker`, except for the checks marked "blocker on a priority page". Do not raise `title_too_long`, `title_too_short`, `no_description` and `no_image_alt`: they are small text changes.
2. On an e-commerce site, `no_image_alt` is `medium`, because image search can bring traffic to products (common practice). Google uses alt text to understand images.
3. If a page check is true on all priority pages, it comes from the template. Write one site-wide row, not one row for each page. Do the same when the check is true on all priority pages of one page type, for example all product pages. Write one row for the template.
4. Before you write a `high` or `blocker` row, read the false-alarm rules in "Check the examples". Lower the severity when a rule applies.
5. Do not use legal pages (terms, privacy, cookies, imprint) as priority pages. Their problems keep the base severity.

4 checks are not in `page_metrics.checks`: `duplicate_title`, `duplicate_description`, `duplicate_content` and `broken_links`. Read their counts from `page_metrics`. In recipe O3, filter them without the `checks.` prefix.

## Site checks (from `domain_info`)

| Check | Problem when | Severity | Category | Fix | Basis |
|---|---|---|---|---|---|
| `extended_crawl_status` | not `no_errors` | blocker | crawl | Find the reason in the value. Remove the block for search engines. | google |
| `ssl_info.valid_certificate` | `false` | blocker | crawl | Renew or install the SSL certificate. | practice |
| `ssl_info.certificate_expiration_date` | less than 30 days from today | high | crawl | Renew the SSL certificate. | practice |
| `checks.ssl` | `false` | blocker | crawl | Move the site to HTTPS. | google + miracle |
| `checks.test_https_redirect` | `false` | high | crawl | Redirect all HTTP addresses to HTTPS with a 301 or 308 redirect. | google |
| `checks.test_www_redirect` | `false`, and `www_redirect_status_code` is not 301 or 308 | medium | crawl | Redirect the www or non-www form to the main form with a 301 redirect. | google |
| `checks.test_page_not_found` | `false` | medium; high for a soft 404 on a site with more than 100 pages | indexation | Return status 404 for pages that do not exist. First do the soft 404 check in "Site checks by hand". | google + miracle |
| `checks.test_canonicalization` | `false` and `canonicalization_status_code` is 200 | low | crawl | The server shows the site at its IP address. Redirect the IP address to the main domain with a 301 redirect. | practice |
| `checks.sitemap` | `false` | low for a site with 500 pages or fewer and no `is_orphan_page` pages; else medium | indexation | Make an XML sitemap with the canonical URLs. Name it in robots.txt and submit it in Search Console. | google |
| `checks.robots_txt` | `false` | low | crawl | Optional. Without robots.txt, Google crawls all pages. Add a file to name the sitemap and to block URLs that you do not want crawled. | google |

`checks.ssl` is `blocker` by a Miracle SEO rule. Google can index an HTTP site. But browsers mark it "not secure", and Google prefers HTTPS URLs as canonical. HTTPS is part of page experience.

Google says that a site with approximately 500 pages or fewer, with all important pages linked, possibly does not need a sitemap. This is why a missing sitemap is `low` on a small site.

`test_canonicalization` checks the answer of the server when the crawler opens the site by its IP address. It is `true` only when the status is 301 (documentation, checked on 2026-12-05). A 4xx status is also correct: the IP address shows no copy of the site. Do not report it.

### Site checks by hand

Sometimes the full summary (O2 with `noAiMode: true`) has no `test_https_redirect`, `test_www_redirect`, `test_canonicalization` or `test_page_not_found`, or their `*_status_code` is `null`. A missing check is not a pass. Do the 3 checks in "Site checks by hand" of recipe O2 in `onpage.md` (HTTP to HTTPS, the other host form, a made-up URL). They cost nothing.

1. Use the rows of the table above for the result: `test_https_redirect`, `test_www_redirect`, `test_page_not_found`.
2. Write "checked by hand" and the status codes in `evidence` and in the audit report.
3. If `curl` is blocked (for example status 403 from a bot protection), send recipe O6 for each URL (1 call for each URL). If that also fails, write "not tested" in the report. Do not write an issue.

Bot protection: a 403 from a bot protection (for example Cloudflare) shows what the crawler gets, not what Googlebot gets. Do not report it as a block for Google. Tell the user to test one page with URL Inspection in Search Console (common practice).

Do the made-up URL check also when `test_page_not_found` is `false`. If the URL gives status 200 or a redirect to the home page, it is a soft 404. Write the title of that page in `evidence`. A soft 404 page gives status 200, so a page check with the HTTP status alone can think that a page exists.

### More site checks by hand (no cost)

Do these checks on each audit. The crawl does not report them. Use `curl` or your web fetch tool. Read the raw HTML: some fetch tools remove the `<head>`.

| Check | How | Problem when | Severity | Category | Fix | Basis |
|---|---|---|---|---|---|---|
| `robots_txt_error-site` | Request `/robots.txt` without following redirects. Write the status and the response time. | status 5xx or 429, or a timeout or DNS error | blocker | crawl | Make `/robots.txt` return status 200, or 404 if you want no rules. While robots.txt returns a server error or does not answer, Google stops crawling the site. After more than 5 redirects, Google ignores the file. | google |
| `robots_too_large-site` | Size of robots.txt | more than 500 KiB | low | crawl | Make robots.txt shorter. Google ignores the rules after 500 KiB. | google |
| `robots_blocks_resources-site` | Read the `Disallow` lines of robots.txt. Compare them with the CSS and JS paths in the HTML of the home page. | a rule blocks CSS or JS files of the theme | medium | crawl | Let Googlebot crawl the CSS and JS files. Google needs them to render the page. | google |
| `multiple_canonicals-site` | Count the `<link rel="canonical"` tags in the HTML of the home page and of one priority page of each type | more than 1 tag on a page | high when the tags point to different URLs; else low | indexation | Keep one canonical tag. Often the CMS adds one and custom head code adds a second. Remove the custom one. | google |
| `trailing_slash_duplicates-site` | Request one inner page with and without the end slash. Read the canonical link of each form. | both forms return 200 | medium; low when both forms have a canonical link to the same main form, and the internal links and the sitemap use that form | indexation | Redirect one form to the other with a 301 redirect. Use the same form in links, canonical tags and the sitemap. | google + miracle |
| `cms_origin_indexed-site` | Find the hosts of the CMS or the host company: the subdomains of `seo-setup` (L13), and HTML values such as `data-wf-domain`, `*.webflow.io`, `*.myshopify.com`, `*.wixsite.com`, `*.framer.website`, `*.netlify.app`, `*.vercel.app`, `*.pages.dev`, `*.wpengine.com` or `*.kinsta.cloud`. Request the home page of each host. | status 200, no redirect to the public host and no `noindex` (meta tag or `X-Robots-Tag`) | medium; high when L13 shows ranked keywords for the host | indexation | Redirect the host to the public host with a 301 redirect, or set `noindex`. A `Disallow` in robots.txt alone does not remove pages that Google already has. See the CMS guide. | google |
| `proxy_rewrite_404-site` | See "Proxy and origin hosts" below | sitemap pages return 404 on the public host and 200 on the origin host | high | crawl | Add the missing path rules to the proxy, or remove the URLs from the sitemap. | google + miracle |
| `robots_sitemap_line-site` | See step 7 of "Count the URLs" in [crawl size](crawl-size.md) | a sitemap URL without the `Sitemap:` prefix | low | crawl | Write the line as `Sitemap: <full URL>`. | google |
| `mobile_parity-site` | Request the home page and one priority page with a phone user agent and with a desktop user agent (`curl -A`). Compare the word count, the H1, the title, the robots meta tag and the canonical link. See check 11 in "Site checks by hand" of `onpage.md` for the commands. | the mobile HTML has much less text, other headings, another robots meta tag or canonical, or a redirect to one mobile home page | high | indexation | Show the same main content, headings and meta tags on mobile. Google indexes the mobile version of the page. | google |
| `snippet_blocked-<url-slug>` | Read the robots meta tags and the `X-Robots-Tag` header of each priority page. See check 12 (X-Robots-Tag) and the `custom_js` of O6 (robots meta, `data-nosnippet` count) in `onpage.md`. | `nosnippet`, `max-snippet:0`, `none` or `noimageindex` on a page that must rank, or `data-nosnippet` around the main text | medium | indexation | Remove the rule if it is not on purpose. With `nosnippet`, Google shows no text snippet and does not use the page as a direct input for AI Overviews and AI Mode. | google |
| `temporary_redirects-site` | Send O3 with `[["checks.is_redirect", "=", true], "and", ["status_code", "in", [302, 303, 307]]]`, `noAiMode: true` and `limit: 3`. Read `total_items_count` and the examples (see O3 in `onpage.md`). | an old URL that moved for good returns 302 or 307 | low | crawl | Use 301 or 308 for a permanent move. Google treats 302 and 307 as temporary. | google |
| `pagination_canonical-site` | Open page 2 of one category or blog list | its canonical link points to page 1 | medium | indexation | Give each page of a list its own canonical URL. Google does not use `rel="next"` and `rel="prev"`. | google |
| `lcp_image_lazy-site` | Find the main image of one page of each priority page type: the largest image near the H1, not a logo or an author photo | it has `loading="lazy"`, a placeholder in `src` with the real file in `data-src` (JavaScript loads it), or it is a CSS background. Or `fetchpriority="high"` is on another image | low; medium on e-commerce product pages, and when the lab LCP of the page is more than 4,000 ms | performance | Load the first visible image directly: no `loading="lazy"`, no `data-src`. Exclude it in the lazy-loading plugin. Put `fetchpriority="high"` on this image only. Use an `<img>` element with `src` for images that must appear in image search. Google does not index CSS background images. | google + miracle |
| `interstitial-site` | Open the home page and one priority page in a phone-size browser, if your tool can show the page | a pop-up covers the main content before the user can read it. A legal notice (cookies, age) that is required is not a problem. | low | performance | Use a small banner, not a full-screen pop-up. Google recommends against intrusive pop-ups. | google + miracle |
| `js_placeholder_numbers-site` | Read the raw HTML of the home page and of one priority page (O6 without JavaScript, or `curl`). Look at the numbers that the page shows to customers: years in business, jobs done, ratings, review counts, prices. | the raw HTML has `0`, `0+`, `0.0` or an empty value, and JavaScript writes the real number later (a counter animation) | low | content | Put the real numbers in the HTML from the server. Let the animation start from the real value. Google renders JavaScript, but many other crawlers and AI tools read only the raw HTML. | practice |
| `back_button_hijack-site` | Open the home page and one priority page in a browser, if your tool can. Come from another page, wait 5 seconds, scroll, and go back. Without a browser, look in the inline scripts for `history.pushState` together with a `popstate` listener. Then ask the owner to test it. | the back button does not return to the page before: the site stays, or shows an offer or another page. Normal use of `pushState` in a web app is not a problem. | high; no row when you only saw the script | crawl | Remove or turn off the script. Often it comes from an ad network or a pop-up tool. Google's spam policies forbid it since 2026-06-15, and pages can get a manual action. | google |
| `redirect_to_blocked-site` | Take the redirects of the crawl (up to 10) and compare their final URLs with the `Disallow` lines of the target host | a redirect ends on a URL that robots.txt blocks | medium | crawl | Let Google crawl the final URL, or redirect to a page that is not blocked. | google |
| `fragment_urls-site` | Read the `href` values of the menu and of one list page | pages with their own content have addresses with `#`, for example `/#/prices` | high | indexation | Give each page a real path. Use the History API, not `#`. Google does not index such addresses as separate pages. | google |
| `weak_anchor_text-site` | Read the links in the main content of 3 priority pages | links to important pages have no text, or only "read more", "click here" or the same words in the market language. For a linked image, the `alt` is empty. Do not count an empty link next to a link with text to the same URL. | low | links | Write a link text that describes the target page. | google |
| `old_year_title-<url-slug>` | Read the title and the H1 of the priority pages | a past year in the title of a page that is not about that year | low; medium for a "best" list or a guide | content | Update the content, then the year. Do not change only the year. | google + miracle |
| `preview_image-site` | Read `og:image`, the schema.org `image` and the robots meta tag. If your tool saves responses to a file: O3 with `[["checks.canonical", "=", true]]`, `noAiMode: true` and `limit: 500` gives `meta.social_media_tags` of each page, with `og:image` and `og:image:width` (no cost, tested on 2026-12-31). Count with a script. Else read the 10 pages with the most visits. | no `og:image` and no `image` in the markup, or the image is the logo. For a `publisher` also: the image is less than 1,200 pixels wide, or `max-image-preview:large` is missing | low; medium for a `publisher` | content | Name one large, relevant image for each page. Google uses it as a signal for the image in Search and Discover. | google + miracle |
| `video_not_loadable-site` | Only when important pages have a video. Read the rendered HTML of one of them (O6 with JavaScript, or a browser). A player that a script adds without a click is correct. | the player loads only after a click, or the thumbnail has no stable URL | low | content | Put the player in the HTML, with a thumbnail that has a stable URL. Only a page whose main purpose is one video can show as a video result. | google |
| `structured_data_missing-<page-type>` | Read the JSON-LD of one priority page of each type. Types: `Product`, `Article` or `BlogPosting`, `LocalBusiness` (office page), `SoftwareApplication`, `Event`, `JobPosting`, `Recipe`. Also `Organization` on the home page. | a product, article, location, software, event, job or recipe page has no markup of its type | low; medium for products | schema | Add the markup of Google's search gallery in the template. It makes the page eligible for rich results. It is not necessary for AI features and is not a ranking promise. | google + miracle |
| `controls_not_semantic-site` | Read the HTML of the main form: the cart, the booking step, the contact form or the newsletter form | buttons are `<div>` or `<span>` without `role`, or form fields have no label | low | content | Use `<button>`, `<a href>` and `<label for>`. Screen readers and browser agents need them. It is a web.dev guide, not a rule for ranking. | google + miracle |
| `image_sitemap-site` | Only for `ecommerce` and `publisher`. Look at the image URLs of one product page or article. | most main images load with JavaScript or come from another domain (CDN), and the sitemap has no `image:image` entries | low | indexation | Add the images to an image sitemap. It helps Google find images that it cannot find in the HTML. | google + miracle |

`sitemap_conflict-site`, `sitemap_dirty-site`, `sitemap_limits-site` and `canonical_copies-site` come from [crawl size](crawl-size.md). The count of pages that the crawl did not check also comes from there. It uses one method only: the list comparison of "Pages not checked" in [On-Page recipes](_shared/dataforseo/onpage.md).

### Proxy and origin hosts

Some sites put a proxy or a second system in front of the CMS. Examples: Netlify, Vercel or Cloudflare Workers in front of Webflow or WordPress, or a shop under a path of another site. Signs:
- The `server` header names the proxy (for example `Netlify`), but the HTML has the markers of a CMS.
- The CMS host in the HTML is not the public host, for example `data-wf-domain="wf.example.com"` on `example.com`.
- Some pages have no CMS markers. A different system makes them.

If you see a sign:
1. Write the proxy and the origin host in the audit report. `seo-fix` reads it.
2. Take up to 5 sitemap URLs that return 4xx in the crawl. Request each one on the public host and on the origin host.
3. 404 on the public host and 200 on the origin host: the proxy does not forward this path. Write one `proxy_rewrite_404-site` row. Put the path folders in `evidence`.
4. Do the `cms_origin_indexed-site` check for the origin host.

## Page checks (from `page_metrics`)

| Check | Severity | Category | Fix | Basis |
|---|---|---|---|---|
| `is_5xx_code` | high; blocker on a priority page | crawl | Find the server error. Repair the page. | google |
| `is_4xx_code`, `is_broken` | high; a severe row when the examples are product, category or service pages | crawl | If the page moved, redirect it with a 301 to the page with the same content. If the page is gone, keep the 404 or 410. Do not redirect it to the home page or to an unrelated page: Google treats that as a soft 404. Remove the internal links and the sitemap entries to it. | google |
| `redirect_loop` | high | crawl | Change the redirects so that they end on a live page. | google |
| `canonical_to_broken` | high | indexation | Point the canonical link to a live page. | google |
| `recursive_canonical` | high | indexation | Point the canonical links of both pages to the same main page. | google |
| `size_greater_than_3mb` | high | indexation | Googlebot reads only the first 2 MB of the HTML. It does not index the text after 2 MB. Remove inline data, inline images and hidden text from the HTML. | google |
| `no_title` | high | content | Add a unique title. | google |
| `lorem_ipsum` | high | content | Replace the placeholder text. | practice |
| `duplicate_content` | medium; high only after the check in "Check the examples" | content | Make the text of each page unique, or merge the pages. Add a canonical link only for real copies. | google + miracle |
| `is_http` | high only for `http://` pages with status 200 on an HTTPS site | crawl | Redirect each `http://` address to HTTPS with a 301 redirect. | google |
| `duplicate_title` | medium | content | Write a unique title for each page. | google |
| `duplicate_description` | medium | content | Write a unique meta description for each page. | google |
| `no_description` | medium | content | Write a meta description. | google |
| `no_h1_tag` | medium | content | Add one H1 heading with the main topic. | practice |
| `duplicate_title_tag` | medium | content | Keep one title tag. | practice |
| `title_too_long` | medium | content | Make the title 65 characters or shorter. Google cuts titles by screen width, not by a character count. | practice |
| `irrelevant_title` | medium | content | Write a title that matches the page content. | google |
| `low_character_count` | medium | content | Add useful text, or merge the page with a related page. Google has no minimum word count. | practice |
| `canonical_to_redirect` | medium | indexation | Point the canonical link to the final address. | google |
| `canonical_chain` | medium | indexation | Point the canonical link directly to the main page. | google |
| `redirect_chain` | medium; high when a chain has more than 5 hops | crawl | Change internal links that start a redirect chain to the final address. Make each redirect go directly to the final URL. Googlebot follows a maximum of 10 hops. Get the number of hops with recipe O10 (`redirect_chains`, no cost): the number of items in `chain`. | google + miracle |
| `broken_links` | medium | links | Repair or remove the links to broken pages. | practice |
| `broken_resources` | medium | crawl | Repair or remove the broken images and files. | practice |
| `is_orphan_page` | medium | links | Add internal links from related pages, or remove the page. | google |
| `has_meta_refresh_redirect` | medium | crawl | Replace the meta refresh with a 301 redirect. Google follows an instant meta refresh, but a server redirect is better. | google + miracle |
| `high_loading_time` | medium | performance | Make the page load faster. See the Lighthouse results. | practice |
| `high_waiting_time` | medium | performance | Make the server respond faster, for example with caching. | practice |
| `no_content_encoding` | medium | performance | Turn on compression (gzip or brotli) on the server. Do not report it for redirect responses (`is_redirect` is `true`). | practice |
| `title_too_short` | low | content | Make the title longer and more specific. | practice |
| `no_image_alt` | low (medium for e-commerce) | content | Add a short alt text that describes each image. | google |
| `has_links_to_redirects` | low | links | Change internal links to the final address. | practice |
| `is_link_relation_conflict` | low | links | Use the same `rel` value for all internal links to a page. | practice |
| `duplicate_meta_tags` | low | content | Keep one meta tag of each type. | practice |
| `https_to_http_links` | low | links | Change the links to HTTPS. | google |
| `large_page_size` | low | performance | Make the HTML smaller. | practice |
| `has_render_blocking_resources` | low | performance | Load scripts and styles later, or inline the critical styles. | practice |
| `irrelevant_description` | low | content | Write a description that matches the page. | practice |
| `low_readability_rate` | low; only for English pages | content | Use shorter sentences and simpler words. | practice |
| `deprecated_html_tags`, `frame`, `flash`, `no_doctype`, `no_encoding_meta_tag`, `meta_charset_consistency`, `no_favicon`, `small_page_size`, `high_character_count` | low | crawl | Repair it when you change the template. | practice |

The thresholds of the page checks (for example 65 characters for a title, 1 MB for `large_page_size`) come from DataForSEO, not from Google.

`size_greater_than_3mb` misses pages between 2 and 3 MB. Read `size` (the page size in bytes, documentation checked on 2026-12-07) of the priority pages in O4. If `size` is more than 2,000,000, write a `high` row `html_over_2mb-<url-slug>` (`category: indexation`) with the fix of `size_greater_than_3mb` (google). To check all crawled pages, send O3 with `[["resource_type", "=", "html"], "and", ["size", ">", 2000000]]`, `noAiMode: true` and `limit: 3` (see "HTML size" in `onpage.md`). `size` is the uncompressed HTML (tested on 2026-12-07).

## Check the examples

Some checks are often true on pages that have no real problem. Use the O3 examples to decide.

| Check | False alarm when | Then |
|---|---|---|
| `is_http` | All examples have status 301 or 308 and go to the `https://` form | Do not report it. `https_to_http_links` covers the internal links. |
| `duplicate_content` | It is true on more than 50% of the pages, or on location pages, service pages or category pages with the same template | Send recipe O8 for 3 example pages (below). If no page has a `similarity` of 8 or more, write one `low` row: the template or hidden text makes the pages similar. |
| `duplicate_content` | The word count is almost the same on all pages, and it is much more than the visible text | The theme puts the same hidden text on each page, for example policy text in a pop-up. Write one site-wide `medium` row: "Load the policy texts only on their own pages." |
| `low_readability_rate` | The site language is not English | Do not report it. The check uses the English Flesch-Kincaid formula. |
| any check | The example URLs have shop, search or tracking parameters, for example `?add-to-cart=`, `?orderby=`, `?filter_`, `?min_price=`, `?s=`, `?clang=`, Shopify `?variant=`, `?_pos=`, `?_sid=`, `?pr_prod_strat=`, or `?utm_` | Do not count these URLs. If most URLs of the check have them, write one `low` row `parameter_urls-site` (`category: crawl`). Fix: "Block the filter, sort and tracking parameters with `Disallow` lines in robots.txt. A `nofollow` on links works only when all links to the URL have it. If Google already indexed these URLs, keep them crawlable with a canonical link or `noindex` until they drop out. Then block them. If filter pages must rank, use `&` between parameters and return 404 for filter combinations without results." (google) |
| `frame` | The frame is a Google Maps map or a video embed (YouTube, Vimeo). Local sites often have a map on each page. | Do not report it. |
| `duplicate_meta_tags` | Read the `<head>` of 1 example page (the `custom_js` of O6, or `curl`). The only repeated tags are `theme-color` tags with different `media` values (for example `(prefers-color-scheme: light)` and `(prefers-color-scheme: dark)`), or Open Graph properties that can have more than one value (`og:image`, `og:locale:alternate`, `article:tag`) | Do not report it. This is correct markup (practice). Report only repeated tags such as `description`, `robots` or `viewport`. |
| `broken_links` | All examples are links to a page fragment, for example the skip link to `#MainContent` ("Skip to content", "Zum Inhalt springen"), on pages with a query string | Read the HTML of one page. If the `href` is only a fragment, do not report it. |
| `duplicate_content`, `low_character_count`, `no_h1_tag` | The examples are WooCommerce attribute archives (`/<attribute>/<term>/`, for example `/gender/women/`) or other filter archives with the same thin product list | Check one with recipe O8. If the archives are near copies, write one `medium` row `attribute_archives-site` (`category: indexation`): "Set `noindex` on the attribute archives in the SEO plugin, or turn off the archives." `seo-fix` has the steps in its WordPress guide. |
| `no_image_alt` | Read the HTML of 1 example page. The images have `alt=""` (an empty alt for a decorative image), or they are icons, logos in a slider or tracking pixels | An empty alt is correct for decorative images (common practice). Count only the content images (products, photos in the text) without an `alt` attribute. If none, do not report it. |
| `title_too_long` | Most titles end with the same added part, for example ` — Studio Name` from a title format | The CMS adds the site name. Write one row for the title format. See the field rules of `seo-fix`. |
| `title_too_long`, `title_too_short` | The site is in Japanese, Chinese or Korean | Use the limits for these languages in `seo-fix`: title 35 characters or fewer. The check counts 30 to 65 characters. |

### Similar content check

Recipe O8 in `onpage.md`, with `similarity: 8` and `limit: 2`. No cost. Checked against the documentation on 2026-12-04.

```json
[{ "id": "<task_id>", "url": "https://example.com/page", "similarity": 8, "limit": 2 }]
```

- `similarity` is a score from 0 (not similar) to 10 (identical). The crawl marks a page as duplicate at 6 or more.
- Each item in `pages` is a full page row of approximately 11 to 12 KB. `limit: 2` keeps the response below 30 KB. 2 items means "2 or more". Keep `url`, `similarity`, `meta.title` and `meta.htags.h1` of each page.
- With `similarity: 8`, the result has fewer pages. But a shared template can still give 8 to pages about different topics. Tested on 2026-12-04 on a WordPress blog: a city guide and a country hub. Compare the titles and the H1 headings. Report only pages with the same main topic.
- A `high` row needs 2 pages with a score of 8 or more and the same main topic. Name both pages in `evidence`.

## Do not report

These values in the summary are good signs or have no SEO effect:

`canonical`, `is_https`, `is_www`, `is_redirect`, `has_html_doctype`, `seo_friendly_url` and all `seo_friendly_url_*` checks, `no_image_title`, `irrelevant_meta_keywords`, `low_content_rate`, `high_content_rate`, `links_internal`, `links_external`, `onpage_score`.

URLs under `/cdn-cgi/` (Cloudflare features, for example email protection). They are not broken pages. A link to `/cdn-cgi/l/email-protection` is the address that Cloudflare puts in place of an email link. It is not a broken link.

Before you write a `broken_links` row, remove these targets. Send `POST links` (the endpoint of recipe O9, no cost) with the crawl task ID and `limit: 3`. Use `"filters": [["is_broken", "=", true], "and", ["link_to", "not_like", "%/cdn-cgi/%"]]`. The filter fields and `not_like` are in the documentation (checked on 2026-12-07). Read `total_items_count`. If it is 0, all broken links go to `/cdn-cgi/` URLs: do not report `broken_links`. Else use the count and the examples of this call in the row.

`low_content_rate` was `true` on all 20 test pages of a normal site. It measures the text-to-HTML ratio and is not a useful signal.

`low_readability_rate` on a site that is not in English.

## International (only when the site has more than one language)

Do these checks when `markets` in `business.md` has more than one language, or the crawl has language folders such as `/en/` or `/ru/`.

Get the hreflang links of the crawl with recipe O9 in `onpage.md`, without `page_from`. No cost. Tested on 2026-12-04.

```json
[{ "id": "<task_id>", "filters": [["type", "=", "alternate"], "and", ["hreflang", "<>", ""]], "limit": 1000 }]
```

- Each item is one hreflang link: `link_from` (the page), `link_to` (the alternate), `hreflang`, `is_valid_hreflang` and `page_to_status_code`.
- The filter `hreflang <> ""` removes other `alternate` links, for example RSS feeds.
- Save the response to a file. Read it with `jq`. Use `offset` for more than 1,000 links.

| Check | Problem when | Severity | Fix | Basis |
|---|---|---|---|---|
| hreflang missing | The site has more than one language, the crawl has no hreflang links, and the XML sitemap has no `xhtml:link` entries | medium | Add hreflang links for each language version of each page. | google |
| hreflang only in the sitemap | The XML sitemap has `xhtml:link` entries, and the HTML has none | none | Google accepts this method. Do not report it. | google |
| One-way hreflang | Page A links to B, but B has no hreflang link back to A | medium | Each language version links to all versions, also to itself. | google |
| No self link | A page with hreflang links has no link to itself | low | Add a hreflang link from each page to itself. | google |
| Invalid code | `is_valid_hreflang` is `false`, or the code is a country only, `en-UK` or `es-419` | medium | Use an ISO 639-1 language code. Add an optional script (ISO 15924, for example `zh-Hant`) or region (ISO 3166-1 Alpha 2, for example `en-GB`, not `en-UK`). Or use `x-default`. | google |
| No x-default | The site has a language selector or a home page that redirects by language, and no `x-default` link | low | Add `hreflang="x-default"` to the selector page or to the default version. | google |
| Alternate is not canonical | The `link_to` page has a canonical link to another URL | medium | Link hreflang only to the canonical URL of each language version. | google |
| Alternate is not live | `page_to_status_code` is not 200 | high | Link only to live pages of the other language. | google |
| HTML and sitemap differ | The HTML and the sitemap give different alternates for the same page | low | Keep one method, or make both the same. | google |
| Language switcher to a missing page | `is_4xx_code` pages are in a language folder | high | Translate the page, or hide the switcher link on pages without a translation. | google |
| Wrong page language | The `<html lang>` of a page in a language folder is the primary language, not the language of the folder. Read 1 page of each folder with your web fetch tool. | low | Set `lang` to the language of the page. Google does not use `lang` to find the language, but screen readers and other search engines use it. | practice |
| Language redirect | The site sends a visitor to another language version by browser language. See "Language redirect" below. | high | Do not redirect by browser language. Show a language switcher or a banner. Search engines must reach each language version at its own URL. | google |
| Page in the wrong language ranks | In `seo/keyword-map.csv`, a target page of the primary language is in the folder of a different language | medium | Check the hreflang links and the internal links of both versions. | practice |

Write each problem with `category: international`. Write one summary row for a check that is true on many pages.

### Language redirect

Language plugins (for example GTranslate, Weglot) and some servers redirect a visitor by the browser language. Crawlers and Lighthouse use an English browser. Then they test the wrong page. Signs:
- O6 with `enable_javascript: true` returns a `url` in a language folder (for example `/en/`) or a 4xx or 5xx status. O6 without JavaScript returns the requested page.
- Lighthouse (O7) returns status 50301, or its `finalUrl` is not its `requestedUrl`.
- `curl -s -o /dev/null -w '%{http_code} %{redirect_url}' -H 'Accept-Language: en-US' https://example.com/` gives a redirect to a language folder.

If you see a sign:
1. Do not send the call again. Do not use JavaScript for the crawl.
2. Write one `high` row `language_redirect-site`. Put the requested URL, the final URL and its status in `evidence`.
3. Lighthouse has no language setting: `language_code` changes only the language of the report (documentation, checked on 2026-12-05). If the primary language is in a folder (for example `/pl/`), test that URL. Else write "speed not tested: language redirect" in the report.
4. Send the crawl with `accept_language` of the primary market (for example `pl-PL`). The header can stop a server redirect. A JavaScript redirect reads the browser language, so the header does not stop it.

## Groups of similar pages

Many sites have large groups of pages from one template: products, categories, locations, service + town pages, form or document templates, integrations, glossary terms, tags. One template problem then affects hundreds of pages. Check each large group as a unit (Miracle SEO rule). Do it on each audit, for all business types.

1. Group the sitemap URLs by the first folder of the path, for example `/templates/`, `/products/`, `/locations/`. Also group flat URLs with the same pattern, for example `/<service>-<town>/`. Use the crawl URLs when the sitemap is not complete. Pages that are not in the sitemap can be user pages: do the check in "User pages on the main host" below.
2. Keep the groups with 20 or more pages, or with more than half of the real pages of the site. Check the 3 largest groups and each group with a priority page.
3. For each group, measure:
   - Pages with search traffic: send L8 in `labs.md` with the main-host filter for the folder, for example `"filters": [["page_address", "regex", "^https?://(www\\.)?example\\.com/templates/"]]` and `limit: 1`. Read `result[0].total_count`: the number of pages of the group that rank for 1 or more keywords. Tested on 2026-12-07: 63 of approximately 380 template pages of a SaaS site. A flat URL pattern needs a regex for the pattern.
   - Similar text: send O8 (no cost) for 2 pages of the group with different topics. Compare the titles and the H1 headings with the `similarity` score.
   - Own text: read 3 pages of the group with your web fetch tool. Estimate the words that are not in the template (the text that changes from page to page). Compare it with the text that is the same on all 3 pages.
4. Write one row `page_group_quality-<folder-slug>` (`category: content`) when one of these is true:
   - Fewer than 20% of the pages of a group with 50 or more pages rank for any keyword (Miracle SEO rule).
   - 2 pages with different topics have a `similarity` of 8 or more, and only a name changes (a town, a product option, a form name). Google calls substantially similar pages that are closer to search results than to a browsable structure doorway abuse.
   - The own text of the sample pages is only a few sentences, and the template text is most of the page. Google calls many pages that are made to rank and give no value to users scaled content abuse.
5. Severity: `medium`. `high` when the group has more than half of the real pages and the second or third condition is true (Miracle SEO rule).
6. In `evidence`, write the group, the page count, the pages with traffic (`total_count`), the O8 score and the sample URLs.
7. Fix: "Improve the group as one program. Start with the pages with the most search value. Add facts that only this page has: data, photos, prices, local details, examples, answers to real questions. Merge or set `noindex` on pages with no own value and no traffic. Keep a clear category structure with links between the pages of the group." (google + miracle)

Basis: Google spam policies (doorway abuse, scaled content abuse). The thresholds are Miracle SEO rules. `seo-content-plan` makes one update item for the group.

### User pages on the main host

Some sites let users or customers publish pages on the main host: profiles, testimonial walls, portfolios, shared documents, forum threads, seller pages. Examples of folders: `/p/`, `/u/`, `/@<name>/`, `/profile/`, `/community/`. Google shows these pages under the name of the site, but the owner does not write them. Do this check on each audit, for all business types (Miracle SEO rule).

1. Find the folders. Group by the first folder of the path the URLs that are not in `cache/audit/sitemap-urls.txt`. Take them from these sources:
   - The L8 rows of the main host (see "Priority pages"). Send L8 with `limit: 100` when you do not have 100 rows.
   - The `Disallow` lines of robots.txt. A rule for a pattern inside a folder (for example `/p/*casino*`) shows that the owner already fights spam in that folder.
   - The links on the home page and on 3 sample pages.
   Count the crawl pages of each folder: O3 with `[["url", "like", "%/<folder>/%"]]`, `noAiMode: true` and `limit: 1`. Read `total_items_count`. No cost.
2. A folder is a user-page folder when most of its pages are not in the sitemap and users make the pages. Signs: the slug has a user or company name, or the page has a "made with <site>" mark. Read 3 pages with your web fetch tool to decide.
3. For each user-page folder, send L4 in `labs.md` for the site with the main-host filter, `["ranked_serp_element.serp_item.relative_url", "like", "/<folder>/%"]` and `limit: 10`. Read `total_count` and the keywords. Tested on 2026-12-07 on a testimonial SaaS site with `/p/%`: 33 keywords. The first 3 were the names of other businesses ("fiveable", 18,100 searches, rank 6).
4. Write one row `page_group_quality-<folder-slug>` (`category: content`, as for the other groups) when the pages are indexable (no `noindex`) and one of these is true:
   - The pages rank for names of other businesses, people or products that the site does not sell. These visitors look for another business (see sign 5 "Wrong visitors" in "Main problem" of `methods.md`).
   - The pages show spam. Examples: titles or text about casinos, loans, medicines, adult content or free films. Many outbound links to unrelated sites. Rules in robots.txt against spam patterns in the folder.
5. Severity: `medium`. `high` when they show spam, or when the folder has 20% or more of the `etv` of the main host in L8 (Miracle SEO rule).
6. In `evidence`, write the folder, the page count, `total_count` of L4, the 3 top keywords with their volume, and the spam signs.
7. Fix: "Decide which user pages are for Google Search. Set `noindex` on user pages by default. Let a user or your team make a page indexable only when it has real own content. Add `rel="ugc"` or `rel="nofollow"` to links in user content. Check new pages for spam, block accounts that make spam, and watch the folder in Search Console. Do not block the folder in robots.txt before Google sees the `noindex`." (google)

Basis: the Google spam policy "User-generated spam". Also the rule "Only index content meant for Search" in Google's guide against abuse of public areas (read on 2026-12-07). Do not call it "site reputation abuse". Google's site reputation policy says that sites designed for user-generated content are not a problem by themselves. The thresholds are Miracle SEO rules.

## Claims that do not agree

Facts on one site that do not agree with each other reduce the trust of customers (common practice). Examples:
- "Made in Portugal" on a product page and "made in Normandy" in the site banner.
- "Open 24/7" in the text, and office hours Monday to Friday in the footer and the profile.
- "Since 1923" on one page and "since 1986" on another.
- A free plan with 10 forms on one page and 3 forms on the pricing page.

1. While you read the priority pages (O4, O6 or your web fetch tool), write down the business facts. Examples: origin or place of manufacture, founding year, hours, "24/7" or "emergency" promises, phones, addresses, guarantees, delivery times, plan limits, prices, certifications.
2. Compare them across the pages and with `business.md`. Use the same words in the market language.
3. If 2 values of one fact do not agree, write one row `conflicting_claims-<fact-slug>` (`category: content`, for example `conflicting_claims-origin`). Put both values and both URLs in `evidence`.
4. Severity: `medium`. `high` when the fact is about origin, health, safety, a legal statement, a price or opening hours, because customers act on it (Miracle SEO rule).
5. Fix: "Ask the owner which value is true. Correct the other pages. If the hours are limited, do not promise 24/7 service, or name the after-hours phone." (practice)

Do not decide which value is true. The owner decides. `seo-local` also compares the site, the Business Profile and directories (name, address, phone, hours). `seo-write` reports conflicts that it finds while it writes.

## Brand result (no cost)

If `seo/serp-queue.csv` has the brand name of the site as a keyword, read its row. The site normally ranks at position 1 for its own brand.

1. If the site is not in `top_urls`, first check that the SERP data is clean. Poisoned SERP data has fewer than 8 organic URLs on most rows of the run, or titles that are equal to the URL.
2. If the data is not clean, do not write an issue. Tell the user to send the SERP batch again.
3. If the data is clean, write one `high` row (common practice): `issue_id: brand_serp_missing-site`, `category: indexation`. Fix: "Check Search Console: Pages, Manual actions and Security issues. Find look-alike domains in the result."


## Speed

Google measures Core Web Vitals with field data from real Chrome users: the 75th percentile, for phones and desktops apart. The Core Web Vitals are LCP, INP and CLS. Lighthouse (recipe O7) gives lab data from one test. Lab data does not replace field data. Lighthouse cannot measure INP. Total blocking time (TBT) is a lab signal that is related to INP. It is not a Core Web Vital.

### Field data (Search Console)

1. If `own_data` in `business.md` has `gsc`, read the Core Web Vitals report of Search Console for phones. Use the tool that the user connected. Do not write a tool name that you did not test.
2. Write the URL groups with the status "Poor" or "Need improvement", and their example URLs.
3. Field data is more important than lab data. If field data and lab data do not agree, use the field data for the severity.
4. DataForSEO has no endpoint for field data. The OnPage and Lighthouse documentation lists none (checked on 2026-12-07). Do not ask the user for a CrUX API key. Do not store keys.
5. Without Search Console, each speed result is "lab test only". Write this in the report.
6. Start the `evidence` of each speed row with the data type: `field (Search Console)` or `lab (Lighthouse)`.

| Metric (field, 75th percentile) | Good | Poor | Basis |
|---|---|---|---|
| LCP | 2,500 ms or less | more than 4,000 ms | google |
| INP | 200 ms or less | more than 500 ms | google |
| CLS | 0.1 or less | more than 0.25 | google |

### Lab data (recipe O7)

| Metric | Good | Problem | Severity of a problem | Basis |
|---|---|---|---|---|
| Largest contentful paint | 2,500 ms or less | more than 4,000 ms | high on a priority page | google + miracle |
| Cumulative layout shift | 0.1 or less | more than 0.25 | medium | google + miracle |
| Total blocking time | 200 ms or less | more than 600 ms | medium | google + miracle |

The lab thresholds for LCP and CLS are the field thresholds of Google. The TBT thresholds come from the Lighthouse score for phones. The severities are Miracle SEO rules.

Between "good" and "problem", report `low`.

An LCP of more than 10,000 ms is a severe row (Miracle SEO rule). It is `high` on each tested page, also on a page that is not a priority page. If one Lighthouse call returns status 50000, skip that page and test the next page of the same type.

Good Core Web Vitals do not guarantee a high rank. Google ranks the most relevant page first.

## Severe rows

Some problems lose much more traffic or sales than a text problem (Miracle SEO rule). In each severity, put these rows first in `issues.csv` and in the reports:
1. `blocker` rows, `is_5xx_code` and `robots_blocked-<url-slug>`.
2. `is_4xx_code` or `is_broken` when the examples are product, category or service pages, pages in the sitemap, or target pages in `keyword-map.csv`. Also `proxy_rewrite_404-site`.
3. An LCP of more than 10,000 ms.
4. `noindex` on a page with traffic or a page in `offers`.
5. `language_redirect-site` and a soft 404.

Put the rows for `title_too_long`, `title_too_short`, `no_description` and `no_image_alt` last in their severity.

If the site shows ads (for example a `publisher`), say that ad scripts often cause a slow LCP and a high total blocking time. Recommend lazy loading for ads below the first screen (common practice). Recommend a check of the ad provider settings. Do not recommend removing the ads.
