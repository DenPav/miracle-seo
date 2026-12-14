<!-- Generated from shared/cms/webflow.md of the Miracle project. Do not edit this copy. -->

# CMS guide: Webflow

Checked against developers.webflow.com on 2026-12-03. The data tools do not need an open Designer.

## What the agent can change

| Field | Static page | CMS item |
|---|---|---|
| SEO title, meta description | `data_pages_tool`: `update_page_settings` or `bulk_update_pages` (1 to 100 pages) | `data_cms_tool`: `update_collection_items` on the SEO fields of the collection |
| H1 | `data_element_tool`: `set_text` | the name or title field |
| Image alt text | `data_assets_tool`: `update_asset`. It changes the image on all pages. | same |
| Internal links | `data_element_tool`: `set_link` | rich text field with `update_collection_items` |
| Canonical | Not found in the tools. Give the steps in the manual changes list (see "Canonical tags and hosts"). | same |
| New page | Use a CMS collection item for repeated page types | `update_collection_items` / create items |

## Find the object from the live page

Seen in the live HTML of a Webflow site on 2026-12-04:
- `data-wf-page` on the `<html>` tag is the page ID.
- If `<html>` also has `data-wf-collection` and `data-wf-item-slug`, the page is an item of that CMS collection. Change its fields with `update_collection_items`, not with the page tools.
- In preview mode, write these values to `object_type` and `object_id` in the change log: `page` with the `data-wf-page` value, or `collection_item` with `<data-wf-collection>/<data-wf-item-slug>`.
- If `<html>` has `data-wf-experiences`, Webflow Optimize can show a different text to some visitors. Read the `before` value in Webflow, not on the live page.

## Canonical tags and hosts

Names of the settings (Webflow Help Center and University, checked with a web search on 2026-12-06). The Webflow interface changes. If a name is different, check the current name in Webflow.
- **Site settings > SEO > Global canonical tag URL**: the base URL of the site, for example `https://www.example.com`, without an end slash. Webflow then adds a canonical tag with the slug of each page.
- **Site settings > SEO > Indexing**: the setting that stops the indexing of the `<site>.webflow.io` subdomain. It needs a Site plan or a paid Workspace. Check the current name of the toggle in Webflow.
- **Site settings > SEO > Sitemap**: the **Auto-generate sitemap** toggle, or a custom sitemap. The automatic sitemap changes each time you publish the site.
- Publish the site after each change of these settings.

Problems:
- Two canonical tags: the global canonical setting adds one tag to each page. Custom code in the site head or the page head can add a second tag. Google Tag Manager can do the same. The second tag often has a different end slash (seen on 2026-12-05). Keep one (Google: a page must have only one canonical link). Remove the tag in the custom code, or clear the global setting.
- Staging host: each site also has a `<site>.webflow.io` address. If it returns pages without `noindex`, turn off its indexing in the **Indexing** section. Then publish. Forum users report that this setting blocks the subdomain in robots.txt. A robots.txt block does not remove pages that Google already has. It also hides a `noindex` tag: Google cannot crawl the page, so it cannot see the tag (Google). If L13 shows ranked keywords for the subdomain, the pages must first drop out of Google. Google must see a `noindex` tag or a redirect to the public host, and the robots.txt block must not stop it. The Removals tool in Search Console (the "Removals and SafeSearch reports tool") hides URLs for approximately 6 months only (Google, checked on 2026-12-07). It is not the permanent fix.
- Webflow makes `/sitemap.xml` itself when **Auto-generate sitemap** is on. If robots.txt names a different sitemap, the two sitemaps can list different URL forms of the same page. Make them use the same final URLs, or remove the old one. More than one sitemap is allowed (Google).

## Webflow behind a proxy

If `data-wf-domain` on `<html>` is not the public host (for example `wf.example.com` on `example.com`), a proxy serves the site. Signs: the `server` header names the proxy, for example `Netlify` (seen on 2026-12-05).
- Pages without `data-wf-page` are not Webflow pages. Put their changes in the manual changes list for the developer.
- Redirects, the sitemap, path rules and extra head code can come from the proxy. Recommend changes to them. Do not change them in Webflow.
- A page that returns 404 on the public host and 200 on the Webflow host has no path rule in the proxy. Recommend the rule to the developer.
- The Webflow host must redirect to the public host or have `noindex`. Else Google can index it as a copy of the site.

## Redirects, canonical links and structured data

Follow "Rules for redirects, canonical links and structured data in all systems" in `other.md`.

## Localization

With Webflow Localization, one page serves all locales. The primary locale has no path prefix. Secondary locales have a prefix, for example `/en/`. Checked against developers.webflow.com on 2026-12-04:
- To change the SEO title and description of a secondary locale, send `PUT /v2/pages/{page_id}?localeId=<secondary locale ID>`. Without `localeId`, the change goes to the primary locale.
- Get the locale IDs from the Get Site endpoint (`locales.secondary`).
- A slug change of a secondary locale needs a localization plan that allows it.
- CMS items also have a value for each locale. Send the locale ID with the item change.

## Draft before publish

- CMS items: changes are saved as drafts. They go live with `publish_collection_items`. This is the approval step.
- Static pages: changes go live with `data_sites_tool` `publish_site`. The documentation does not say if an edit is visible before that. Publish only after approval.
- Page branches with a staging domain need an Enterprise plan.

## Undo

Write the `before` value back. Then publish again.
