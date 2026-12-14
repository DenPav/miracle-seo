<!-- Generated from shared/cms/shopify.md of the Miracle project. Do not edit this copy. -->

# CMS guide: Shopify

Checked against shopify.dev on 2026-12-03. The CLI path was tested on a development store with Shopify CLI 5.2.0.

## Connection

See `connections.md` in the CMS guides. With the Shopify CLI connector, each change uses:

```bash
shopify store execute --store <store>.myshopify.com --query '<mutation>' --variables '<json>' --allow-mutations
```

## What the agent can change

| Field | Product | Collection | Page | Article |
|---|---|---|---|---|
| SEO title | `productUpdate`, `seo.title` (tested) | `collectionUpdate`, `seo.title` | metafield `global.title_tag` | metafield `global.title_tag` |
| Meta description | `productUpdate`, `seo.description` (tested) | `collectionUpdate`, `seo.description` | metafield `global.description_tag` | metafield `global.description_tag` |
| Title (H1) | `productUpdate`, `title` | `collectionUpdate`, `title` | `pageUpdate`, `title` | `articleUpdate`, `title` |
| Image alt text | `fileUpdate`, `alt` with the `MediaImage` ID (tested) | `image.altText` | in the `body` HTML | `image.altText`; body images in the `body` HTML |
| Internal links | `descriptionHtml` | `descriptionHtml` | `body` | `body` |
| Canonical | Not in the API. The theme makes it. Recommend it only. | same | same | same |
| New page | `pageCreate` with `isPublished: false` (tested) | | | |
| New category | | `collectionCreate` (not tested) | | |

The SEO metafields have the namespace `global` and the type `single_line_text_field`.

## New category pages are collections

In a content plan for a shop, `page_type: category` means a collection. A Shopify page cannot list products. Checked against shopify.dev on 2026-12-04:
- `collectionCreate` makes the collection. It needs the scope `write_products`. The input can have `title`, `descriptionHtml`, `handle`, `seo { title description }` and `image` with `altText`.
- Rules select the products of a smart collection, for example a product tag. For a manual collection, select each product. Ask the user which products go in it.
- A new collection is not published. `publishablePublish` makes it visible in a sales channel, for example the Online Store. Send it only after the user approves the collection.
- Without a connection, give the user the steps: **Products**, then **Collections**, then **Create collection**.

## Title suffix

Most themes add the store name to each title tag, for example ` – Store Name` (seen on 2026-12-05: ` – Mitte Meer Onlineshop`, 24 characters). `seo.title` holds only the part before it. Read the `<title>` of a live product or collection page. Subtract the added part from the title length in the field rules of `seo-fix`. The title length is a display guide (common practice), not a Google limit. The theme setting changes all pages, so recommend a change to it only.

## Copies of pages

- Many themes link products inside a collection: `/collections/<collection>/products/<product>`. The canonical link points to `/products/<product>`. A crawl spends most pages on these copies (tested on 2026-12-05: 874 of 1,000 pages). Block them in the crawl with `Disallow: /collections/*/products/`. Recommend that the theme links to `/products/<product>`.
- Brand pages are `/collections/vendors?q=<brand>`. Type pages are `/collections/types?q=<type>`. The `q` value is part of the page address. Do not remove it.
- Shopify can return status 429 after a few page requests in a short time. Then stop requests for 2 minutes. Use recipe O6 or the crawl data for the other pages.
- The `<store>.myshopify.com` host normally redirects to the main domain. If it returns pages with status 200, see the `cms_origin_indexed-site` check of `seo-audit`.

## Redirects, canonical links and structured data

Follow "Rules for redirects, canonical links and structured data in all systems" in `other.md`.

## Draft before publish

Shopify has no draft for a change to a live product, collection or page. A change is live at once. `status: DRAFT` or `isPublished: false` hides the whole item. Do not use them for a field change.

## Undo

Shopify keeps no history of these fields. Read the current value before each change. Write it back to undo. Tested on 2026-12-03.

## Risks

- The CLI can also change the live theme. Change only themes with `role: UNPUBLISHED`.
- An empty `seo.description` makes Shopify use the start of the description.
- The product title is also the product name in the sales channels, for example the Google Shopping feed. New orders and order e-mails use it too. Do not change a product title for SEO. Change `seo.title`, and recommend a title change to the user.
- A collection title also shows in menus and filters. Tell the user before a change.
