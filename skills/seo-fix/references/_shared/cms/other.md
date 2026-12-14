<!-- Generated from shared/cms/other.md of the Miracle project. Do not edit this copy. -->

# CMS guide: other systems

Use this guide when `cms` has no guide of its own, for example `other`, `custom` or `unknown`. Also use it for a site builder or a shop system that the other guides do not name.

## What the agent can change

This guide knows no write method. All changes are manual. Use preview mode:
- Read the `before` values from the live page (recipe O6 or your web fetch tool).
- Give the user the manual changes list with the steps below.
- If a developer runs the site (`custom`), write the list for the developer. Name the template or the data field when you know it.

Before you give the list, ask the user one time which system the site uses. Search the help pages of that system for the field names. Write the names that you found in the list, and the date that you checked them.

## Custom code (no CMS found)

`seo-setup` writes `cms: custom` when the HTML has no signal of a known system and the asset paths are the site's own. A developer or an agency then makes each change in the code or in a database.
- Write the manual changes list for the developer. For each change, give the URL, the field (for example the `<title>` tag or the H1), the old value, the new value and the reason.
- Group the changes by template when many pages have the same problem. One template change fixes all of them.
- Ask the user who changes the site and how they want the list: a file, an issue in their tracker, or an email text. Do not send it yourself.

## Managed platforms (only the provider can change the site)

Some site builders are rented with a service contract. The provider builds and hosts the site and owns the template. Examples: Duda-based builders (Hibu and others), and sites that an agency or a directory company builds and hosts. `seo-setup` writes "managed site builder: <provider>; changes by <owner in the editor | provider support>" in the body of `business.md`.

1. If the body of `business.md` does not say who makes the changes, ask the user one time. Ask which fields the owner can change in the editor (often the page text, the SEO title and the description). Save the answer.
2. Make 2 lists:
   - Changes that the owner makes in the editor. Use the steps of "Find each field".
   - A list for the support of the provider. Template changes always go to this list. Examples: scripts and their speed, the header, the footer, redirects and canonical links. Markup on all pages (for example the `LocalBusiness` type) also goes to this list.
3. The owner must be able to send each item of the provider list as it is. Give the page URL, the current value, the new value and the reason in one sentence. Put the most important changes first.
4. Tell the owner that a template fix can take time, or the provider can refuse it. The provider controls the template for all its customers.
5. Speed problems that come from scripts of the provider (ads, tracking, chat) are not in the control of the owner. Say this in the report, and name the scripts. If the provider cannot fix an important problem, the owner can ask for a quote. The owner can also compare it with a site that they control (common practice). Do not tell the owner to leave the provider. Give the facts.
6. After the provider says a change is done, check the live page (see "Check a change").

The basis of this section is common practice.

## Magento (Adobe Commerce)

The suite has no write method for Magento. Use preview mode. Field names checked in the Adobe Commerce documentation on 2026-12-07:
- Products and categories: the **Search Engine Optimization** section of the product or category settings has `Meta Title` and `Meta Description`. The documentation says that the meta description field accepts up to 255 characters.
- Canonical links for products and categories: **Stores** > **Settings** > **Configuration** > **Catalog** > **Catalog** > **Search Engine Optimization**. The 2 settings are "Use Canonical Link Meta Tag for Categories" and "Use Canonical Link Meta Tag for Products". This changes all pages. Recommend it only after approval.
- Redirects: **Marketing** > **SEO & Search** > **URL Rewrites**, then **Add URL Rewrite**. A rewrite can change the URL of a product, a category or a content page, or add a permanent (301) redirect.
- A theme or an agency module can add other SEO fields. Read the live HTML after a change.

## Find each field

Most systems have the same fields with different names. Tell the user to look for these names.

| Change | Where to look | Typical names |
|---|---|---|
| SEO title | The settings of the page, often a tab or a box "SEO" | SEO title, meta title, title tag, page title (search) |
| Meta description | The same place as the SEO title | Meta description, SEO description, search description |
| H1 | The first heading in the page editor. Many systems use the page name as the H1. | Heading 1, H1, page title, headline |
| Image alt text | The settings of the image in the page editor or in the media library | Alt text, alternative text, image description |
| Internal links | Select the text in the page editor. Use the link button. | Link, hyperlink |
| Redirect | The site settings, an SEO module or the server | Redirects, URL redirects, URL mappings, 301 |
| Canonical | The SEO settings of the page, or the template | Canonical URL |
| New page | Copy a page of the same type, then change the copy | Duplicate, copy, clone |

If the system has no field for a change, the change needs a developer. Put it in the recommendations list.

## Rules for redirects, canonical links and structured data in all systems

The other CMS guides use these rules too. Google pages checked on 2026-12-07.

Redirects:
- Redirect an old URL to the page with the same content, with `301` or `308` (Google). Go directly to the final URL, with no chain.
- Do not redirect many old URLs to the home page or to an unrelated page. Google can treat it as a soft 404 (Google). If a page is gone and has no equivalent, let it return 404 or 410.
- After a move, keep the redirects for at least 1 year (Google). Change the internal links, the canonical links and the sitemap to the new URL.

Canonical links:
- Use an absolute URL with `https://` and the host (Google).
- Put the canonical link in the `<head>`. Google ignores it in the `<body>` (Google).
- A page must have only one canonical link (Google). Themes, SEO plugins and custom code can each add one. Read the live HTML before you add one.
- Do not use `noindex` or a robots.txt block to select a canonical URL (Google).

Structured data:
- Many themes and SEO plugins add JSON-LD. Read the JSON-LD of the live page before you recommend markup. Do not recommend a second copy of the same type.
- Recommend only types in the Google search gallery (Google). The gallery has no `FAQPage` and no `HowTo` (checked on 2026-12-07). Do not recommend them for rich results.
- Mark up only content that is visible on the page (Google).
- A business must not add reviews or `aggregateRating` about itself to its own `LocalBusiness` or `Organization` markup. Google does not show review stars for such self-serving reviews (Google).
- Do not invent facts in markup: no made-up authors, ratings, prices or addresses.
- Tell the user to test the page with the Rich Results Test after the change.

## Proxy in front of the CMS

A proxy can serve the site from a CMS on another host, for example Netlify, Vercel or Cloudflare Workers in front of Webflow or WordPress. Signs: the `server` header names the proxy, the HTML names another host of the CMS, or some pages have no markers of the CMS.
- Read the CMS guide of the origin system for the pages that it makes.
- Pages that a different system makes (no markers of the CMS) are changes for the developer.
- Redirects, sitemaps, path rules and head code can come from the proxy. Recommend changes to them with the exact path.
- The origin host must redirect to the public host or have `noindex`.

## Title suffix

Many systems add the site name or a brand to each title tag. The SEO title field then holds only a part of the title. Examples: a "title format" setting, a template such as `%title% | %sitename%`, or a theme that adds the brand. `seo-write` also counts this part in new titles.

1. Read the `<title>` of the live page.
2. Compare it with the SEO title field or with the page name. Find the part that the system adds.
3. Subtract the length of that part from the title length in the field rules of `seo-fix`. The title length is a display guide (common practice), not a Google limit.
4. If the added part makes most titles too long, recommend a shorter format. It changes all pages, so do not change it without approval.

## Check a change

1. After the user makes a change, read the live page again.
2. A cache can show the old value for some time. If the value is old, check again after 10 minutes.
3. If the live page has the new value, set the change to `published`.

## Draft before publish

Ask the user if the system has drafts or hidden pages. Make a new page visible only after approval. A page that is only removed from the menu is often still public. Search engines can find it.

## Undo

The `before` value in the change log is the only record for most systems. Write it back by hand.
