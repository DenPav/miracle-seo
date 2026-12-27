# Broken backlinks

Other sites link to pages of the site that do not work now. A redirect to an equivalent live page can make these links useful again. This is link reclamation (common practice). The user gets the links without outreach.

## When

Do this check when B1 of the site gives `broken_backlinks` of 10 or more (Miracle SEO rule). `broken_backlinks` is the number of links to pages that respond with a 4xx or 5xx status code. `broken_pages` is the number of such target pages (documentation of `backlinks/domain_pages`, checked on 2026-12-07).

## Get the broken target pages

Send one call to `backlinks/domain_pages/live`:

```json
[{ "target": "example.com",
   "filters": ["page_summary.broken_backlinks", ">", 0],
   "order_by": ["page_summary.referring_main_domains,desc"],
   "internal_list_limit": 1, "limit": 100 }]
```

Tested on 2026-12-07: each row has `page`, `status_code` and `page_summary` with `broken_backlinks`, `referring_main_domains` and `rank`. The rows are pages of the domain and its subdomains. A 403 row can be a bot block, not a broken page (a test site had `app.` with 403). The call is part of the cost estimate of the skill.

## Check each page

1. Use only pages with 2 or more `referring_main_domains`, or with a linking domain that is a good prospect (Miracle SEO rule).
2. Check the status now: the crawl of `seo-audit`, or one HEAD request without redirects. A page that loads now (200, or a redirect to an equivalent page) needs no action.
3. Skip pages that the site does not control as content:
   - user pages, customer pages and temporary pages (for example `/p/<user>/`, `/u/`, review request links);
   - pages of the app or the login (`app.`, `/login`, `/account`);
   - links that a product of the site puts on the customer's site (a widget, a form, a "powered by" credit). The customer must fix them.
4. For each other page, find the equivalent live page: the same product, topic or offer. Use the old slug and the page title in the crawl, the sitemap and the Wayback Machine if necessary. If no equivalent page exists, do nothing. A redirect to the home page or to an unrelated page is a soft 404 (Google).

## Write

Write one issue for each page with an equivalent live page: `broken_backlinks-<url-slug>`, `category: links`, `severity: medium` (`high` when the page has 10 or more referring main domains). Evidence: the status, the number of referring main domains, and 2 linking domains. Fix: "Redirect <old URL> to <live URL> with a 301." `seo-fix` recommends the redirects with source and target. The user makes them.

In the links report, write a table: old URL, status, referring main domains, live URL, action. Round 10 evidence (2026-12-07): a SaaS site had 878 broken backlinks. Most went to deleted customer pages, but some went to old product pages.
