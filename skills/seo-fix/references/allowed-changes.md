# Allowed changes

The user selected these change types on 2026-12-03. Change this file only when the user changes the choice.

## The agent can change and publish after approval

| Change | Fixes these checks |
|---|---|
| SEO title | `no_title`, `title_too_long`, `title_too_short`, `duplicate_title`, `irrelevant_title` |
| Meta description | `no_description`, `duplicate_description`, `irrelevant_description` |
| H1 heading | `no_h1_tag` |
| Image alt text | `no_image_alt` |
| Internal links in the page content | `is_orphan_page`, `broken_links`, `has_links_to_redirects`, `https_to_http_links`, cannibalization `differentiate` |
| Canonical link | `canonical_to_broken`, `canonical_to_redirect`, `canonical_chain`, `recursive_canonical`; `duplicate_content` only after the duplicate check below |
| Page text from an approved `seo-write` update | content items with `action: update` |

Some CMS guides have no write method for a field in this table, for example the canonical link on Webflow or Shopify. The change is still allowed. Put it in the manual changes list with the steps of the guide. If only a developer can make it (theme or template code), put it in the recommendations list.

Image alt text inside a rich text field or the body HTML is part of the content. Change it with the content field of the page (`field: content`), and save the full old content first.

## Owner of an issue

One issue has one owner skill, so that one change is not made two times (Miracle SEO rule). The same rule is in the issue rows of `seo-audit` and in the candidates of `seo-content-plan`.
- The checks in the first table of this file are field fixes. `seo-fix` owns them.
- Fixes that need new or rewritten text (thin content, `page_group_quality-*`, `conflicting_claims-*`, cannibalization, local page text) belong to the content plan.
- Exception: the plan can have an `update` item for the same page. Then the item names the `issue_id` in `source_id`, and `seo-write` applies the field fix in the draft. Then `seo-fix` skips the issue. It publishes the approved draft of the item instead.

## Duplicate check before a canonical link

A canonical link to a different page tells Google to show the other page. Google can then drop this page from its results. The crawl check `duplicate_content` is often true for pages with the same template. So, before you add a canonical link for `duplicate_content`:

1. Send this call with the crawl task ID from `research-log.jsonl`. No cost. `similarity` is a score from 0 (not similar) to 10 (identical). Checked against the documentation on 2026-12-04.
   ```json
   [{ "id": "<task_id>", "url": "<page URL>", "similarity": 8, "limit": 2 }]
   ```
   `POST /v3/on_page/duplicate_content`. Keep `url` and `similarity` of each page in `pages`. Each page in `pages` is a full page row of approximately 11 to 12 KB, so ask for 2 pages.
2. Add the canonical link only when both are true (Miracle SEO rule):
   - The other page has a `similarity` of 8 or more.
   - Both pages have the same primary keyword in `keyword-map.csv`, or the same main topic.
3. Never add a canonical link to a different page on these pages:
   - Location pages and service + city pages (Miracle SEO rule).
   - Product variants and category pages with the same template (Miracle SEO rule). Google allows a canonical between variants, but the agent does not choose it alone.
   - Language versions of a page. Google says that a canonical link must point to a page in the same language.
4. In all other cases, put the issue in the recommendations list: "Make the text of each page unique."

## The agent only recommends

| Change | Write in the recommendations list |
|---|---|
| 301 redirect | the source URL, the target URL and the reason. Redirect each old URL to the page with the same content, not to the home page. If no such page exists, keep the 404 or 410. Go directly to the final URL (no chain). Keep the redirect for at least 1 year. Then update the internal links, canonical links, hreflang links and the sitemap to the new URL. For a move to a new domain, also use the Change of Address tool in Search Console, for each verified variant of the old domain (with and without `www`, and subdomains). |
| Merge of pages | the page to keep, the page to merge, the content to move, then the redirect |
| Server, SSL, speed and template problems | the issue and the fix from `seo-audit` |
| Structured data | the schema type and the page. Recommend only types in the current Google search gallery. Use JSON-LD. Mark up only content that is visible on the page. Test it with the Rich Results Test. Do not recommend `FAQPage` or `HowTo` for rich results: Google does not show them. Do not add `aggregateRating` or `review` about the business to its own `LocalBusiness` or `Organization` markup. Use `LocalBusiness` only on a page with the real address of the location. |

## Not allowed

Deleting pages, products, images or files. Changing the live theme. Changing settings of the CMS, the domain or payments.
