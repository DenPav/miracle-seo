<!-- Generated from shared/cms/wordpress.md of the Miracle project. Do not edit this copy. -->

# CMS guide: WordPress

Checked against the official sources and the plugin source code on 2026-12-03.

Versions: WordPress 7.1.5, Yoast SEO 29.0, Rank Math 1.0.283, All in One SEO 5.0.6.1, SEOPress 10.4.

## Connection

See `connections.md` in the CMS guides: the MCP Adapter plugin and an application password.

The MCP Adapter shows only the abilities that plugins register as public. The agent finds them with `mcp-adapter-discover-abilities`, reads one with `mcp-adapter-get-ability-info` and runs one with `mcp-adapter-execute-ability`.

WordPress core 7.1 has only read abilities for the site, the user and the environment. **Core has no ability that edits posts or pages.**

## What the agent can change

| Field | Method | Draft before publish |
|---|---|---|
| SEO title, meta description, canonical: Yoast SEO | ability `yoast-seo/update-post-seo-data` (`seo_title`, `meta_description`, `canonical`). Read first with `yoast-seo/get-post-seo-data`. | No. The change is live at once. |
| Same fields: All in One SEO | ability `aioseo-posts/seo-data-update` (`title`, `description`, `canonical_url`). Read with `seo-data-get`. | No |
| Same fields: SEOPress | ability `seopress/update-post-title-description`. Canonical with `seopress/update-post-robots-settings`. An admin must turn on the abilities in the SEOPress settings first. | No |
| Same fields: Rank Math | No ability for one post. Give the user a list of changes. | — |
| Same fields: SmartCrawl, The SEO Framework, Slim SEO and other SEO plugins | No known ability. Give the user a list of changes. | — |
| Post title (often the H1), body text, internal links | No official ability. Give the user a list of changes. | — |
| Image alt text | No official ability. Give the user a list of changes. | — |
| New pages (`seo-pages`) | No official ability. Give the user the page content and the steps. | — |

Rules:
- Send only the fields that change. Yoast: an empty value deletes the field.
- The SEO plugins do not save SEO fields in revisions. The change log is the only record for undo.
- Before a batch, run `mcp-adapter-discover-abilities`. Plugins can add new abilities. If an ability for a field exists, read its schema and use it.

## Title suffix

The SEO plugins add a part to each title tag with a title template. The Yoast default for posts and pages is the title, the separator and the site name, for example ` - Site Name`. The SEO title field holds only the title. Read the `<title>` of a live post of the same type to find the added part. Subtract it from the title length in the field rules of `seo-fix`. The title length is a display guide (common practice), not a Google limit. It helps to prevent cut titles. The template is in the plugin settings (Yoast: **Settings**, **Content types**). It changes all pages, so recommend a change to it only.

## Redirects, canonical links and structured data

Follow "Rules for redirects, canonical links and structured data in all systems" in `other.md`.

## Undo

Write the `before` value back with the same ability.

## Risks

- A caching plugin can show the old title for some time. Check again after 10 minutes.
- The theme decides if the post title is the H1.
- Page builders keep the H1, the body text and the layout in their own data. Examples: Elementor, Divi, WPBakery, Beaver Builder, and UX Builder of the Flatsome theme. The normal editor does not show them. In the manual changes list, write "Open the page with <builder>" and the widget to change. The SEO plugin box is inside the builder panel. A page can have 2 H1 tags: one from the theme and one from a builder widget.
- Rank Math has no ability for the SEO fields of one post. Give the user a list of changes: open the post, then the Rank Math box, then **Edit Snippet**.
- Rank Math: the titles of category and tag archives come from one pattern in **Rank Math**, **Titles & Meta**, **Categories** (or **Tags**). The term edit screen can replace the pattern for one term.
- SmartCrawl (WPMU DEV): the HTML has the comment `SEO meta tags powered by SmartCrawl`. In the post editor, open the SmartCrawl icon in the top toolbar. Tab **SEO**, button **Edit Meta**: SEO title and description. Archive titles are in **Title & Meta**, **Taxonomies** or **Archives**. Checked against the WPMU DEV documentation on 2026-12-05.
- A missing H1 on all category or shop pages usually comes from the theme, for example Flatsome. It is a template change. Recommend it only.
- Headless WordPress: the HTML has signals of a JavaScript front end, for example `/_next/` or `__NEXT_DATA__` of Next.js. `wp-content` is only in image URLs or on another host. The front end reads the data from WordPress. It can cache the values, or it can ignore some SEO plugin fields. After a change, read the live page. If the old value stays after the cache time, tell the user that a developer must check the front end.
- Language plugins that redirect by browser language, for example GTranslate with `detect_browser_language` in `gtranslateSettings`, can send a crawler or a visitor to another language folder. See the language redirect check of `seo-audit`.
- WooCommerce attribute archives (`/<attribute>/<term>/`, for example `/gender/women/`) are public when the attribute has **Enable archives**. They often show the same thin product list without an H1 or a description. Check one with recipe O8. Recommend `noindex` in the SEO plugin for them, or turn off the archives of the attribute.
- WooCommerce, WPML and filter plugins make many URLs with parameters, for example `?add-to-cart=`, `?orderby=`, `?filter_`, `?min_price=`, `?s=` and `?clang=`. Do not report them as problem pages in a crawl. Recommend to block them in `robots.txt` or to remove the links to them.
- A host company or a proxy can show the site on a second host, for example `*.wpengine.com`, `*.kinsta.cloud` or a staging subdomain. If it returns pages with status 200 and without `noindex`, see the `cms_origin_indexed-site` check of `seo-audit`.
