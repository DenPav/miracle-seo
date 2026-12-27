# Priority pages

Priority pages get the detailed check (recipe O4), the speed test (recipe O7) and a higher severity for their problems.

## Select the pages

Take the pages that make money first. Then fill the list to 20 pages with the pages that bring traffic.

1. The home page.
2. The main conversion page: the demo, contact, booking, signup or checkout start page that the main button of the home page links to.
   - The button can have no link in the HTML, for example a `<button>` of a JavaScript site. Then use a page with one of these words in the URL: "pricing", "signup", "register", "demo", "trial", "booking", "contact".
   - If the conversion page is on another host (for example `app.example.com`), `priority_urls` cannot take it. Skip it and say so in the report.
   - A `publisher` has no conversion page. Skip item 2.
3. The pages in `offers` in `business.md`. For a shop, these are the main category or collection pages. For a `publisher`, take at most 5 topic hubs: its pages that make money are the top articles of item 5.
4. The target pages of the 10 clusters with the highest `current_value` (the pages with the most to lose) in `seo/keyword-map.csv`, if the file exists.
5. The pages with the highest `metrics.organic.etv` from recipe L8 in `labs.md`. Use the cached result of `seo-setup` if it is less than 30 days old. Else send L8 with `limit: 20`. For an `ecommerce` site, take the product and category pages of L8 before its blog pages.

Stop at 20 pages. Items 1 to 3 always get a place.

Remove duplicates. Use the exact URL form of the site (`https://`, with or without `www.`, with or without the end slash).

Check that each page is live before you use it. Request it without following redirects (`curl -s -o /dev/null -w '%{http_code} %{redirect_url}' <url>`). URLs from L8, the sitemap or `keyword-map.csv` can be dead. Tested on 2026-12-05: a priority page from L8 and the sitemap returned 404. The live page had another path.
- 200: use the page.
- A redirect: use the final URL if it is on the same host and returns 200.
- 404 or 410: do not use it. Write one `high` row `is_4xx_code-<url-slug>` (`category: crawl`) with the status in `evidence`. The severity is a Miracle SEO rule. If a page with the same content is live, write its URL in `fix` as the 301 target. If no such page exists, the fix is to keep the 404 and remove the links to it. Do not suggest the home page. It is a severe row.

Do not select these pages:
- Legal pages: terms, privacy, cookies, imprint, refund policy.
- Pages with `etv` below 1 in L8. This rule does not apply to items 1 to 3.
- Pages in the folder of a language that is not a market in `business.md`.

The crawl gets the priority pages first: put them in `priority_urls` of recipe O1. The limit is 20 URLs, all on the domain of `target`. Checked against the documentation on 2026-12-04.

## Page types for the speed test

Select one page for each type that the site has, up to 10 pages: home, category, product, service, article, location, pricing, landing page. Use the URL path and the title to find the type.

## Value of a page

For the estimated value of an issue, use `metrics.organic.estimated_paid_traffic_cost` of the page from L8. It is the monthly cost of the same traffic with ads, in USD. If the page is not in the L8 result, leave `est_value` empty.

- If the cached L8 result has no `estimated_paid_traffic_cost`, send L8 again with `limit: 20`. Do not leave all values empty.
- A `publisher` does not use ad prices. Use `metrics.organic.etv` × the value of one visit. See "Value of one visit" in `methods.md`: the page RPM, and the affiliate RPM for pages with affiliate links. Then the audit values and the plan values have the same scale.
