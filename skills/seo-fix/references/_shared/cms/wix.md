<!-- Generated from shared/cms/wix.md of the Miracle project. Do not edit this copy. -->

# CMS guide: Wix

Checked against dev.wix.com on 2026-12-03. The Wix MCP runs Wix REST API calls on a site.

## What the agent can change

| Field | Static page | Blog post | Store product |
|---|---|---|---|
| SEO title, meta description, canonical | Item SEO Tags API, `Set Item SEO Tags`, item type `STATIC_PAGE` | same, `BLOG_POST` | same, `STORES_PRODUCT` |
| Title (H1) | No API. Recommend it only. | `Update Draft Post`, `title` | `Update Product`, `name` (80 characters or fewer) |
| Image alt text | No API. Recommend it only. | `heroImage.altText` and image nodes in `richContent` | `media.itemsInfo.items[].altText` |
| Internal links | No API. Recommend it only. | `richContent` of the draft post | `description` |
| New page | No API for static pages | a new draft post | — |

Limits:
- `Set Item SEO Tags` replaces all tags of the item. Read all tags first. Send them back with only the changed tag.
- Only the primary language can be written.

## Manual changes in the Wix Editor

For the fields without an API, give the user these steps. Checked against the Wix Help Center on 2026-12-04. The Studio Editor and the Harmony Editor can use other menu names.

| Change | Steps |
|---|---|
| SEO title and meta description | **Pages & Menu**, then **More Actions** (⋯) next to the page, then **SEO basics**. Type the title tag and the meta description. Publish. |
| Heading level (H1) | Select the text. Click **Edit Text**. In **SEO & accessibility**, select the tag in **Choose HTML tag**. Publish. |
| Image alt text | Select the image. Click **Settings** (gear icon). Type the text in **What's in the image?**. Publish. |
| Gallery images | The image title is the alt text by default. Change it in **Manage Media**. |

- Use one H1 for each page, in the page body (common practice). An H1 in the site header shows on all pages.
- Empty lines with the H1 text style make empty H1 tags. Remove them.

## Read a Wix page

Tested on 2026-12-04: Wix sites returned status 403 with a challenge page to `curl`. Some web fetch tools get the page but remove the HTML head (meta tags, JSON-LD).
- Do not try again with other headers.
- Send recipe O6 for the page (one basic page check). `meta.generator` shows `Wix.com Website Builder`.
- If you cannot read the head, say which checks you could not do. Do not report them as missing.

## Redirects, canonical links and structured data

Follow "Rules for redirects, canonical links and structured data in all systems" in `other.md`.

## Draft before publish

- Static page SEO tags: saved as a draft unless `publish` is `true`. Publish after approval.
- Blog posts: `Update Draft Post` changes only the draft. Publish with `UPDATE_PUBLISH` after approval.
- Products: each change is live at once.

## Undo

Write the `before` value back. For SEO tags, send the full old tag set.
