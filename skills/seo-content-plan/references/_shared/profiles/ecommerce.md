<!-- Generated from shared/profiles/ecommerce.md of the Miracle project. Do not edit this copy. -->

# Profile: e-commerce

Use this profile when `business_types` has `ecommerce`.

## Pages that bring the most value

1. Category pages. They match most commercial and transactional keywords. On Shopify, a category page is a collection. On WooCommerce, it is a product category.
2. Product pages. They match model names and "buy" keywords.
3. Buying guides and "best" lists. They match commercial research keywords (common practice). Google uses the same core ranking systems for AI Overviews. No page type gets a special place in AI features.
4. Comparison pages ("A vs B").

## Priorities

- Fix category pages before blog posts (Miracle SEO rule).
- Do not make a blog post for a keyword with transactional intent. Use a category or product page.
- A new category page is a new collection or product category with products, not a text page. It needs the products of the shop.
- Category text: 150 to 300 words above or below the product grid (common practice; a guide, not a target). Count only this text, not the product grid.
- Image alt text is important, because image search brings product traffic (Google: alt text helps Google understand the image).
- Out-of-stock products: keep the page with a note and links to similar products. Do not delete it while it has traffic or links (common practice).
- Google Merchant Center free listings. With a product feed in Merchant Center, products can show at no cost in Google Search, the Shopping tab, Google Images and Maps. Google does not guarantee that they show. Normal search results do not need Merchant Center, but the Shopping tab does (Google). `merchant_center` in `business.md` has the answer of the owner. If it is `no` or `unknown`, and the SERPs of the shop's keywords have `popular_products` or shopping items, give it as advice (basis `google`).
- Product and category pages are made from one template. Judge their quality as a group, not one page at a time (common practice). Sample pages of each template. Look for thin or copied text, empty grids and the same description on many products.
- Claims must agree on all pages: origin ("made in"), materials, certifications, prices and delivery terms. A product page that says "Made in Portugal" next to a banner "100% made in Normandy" damages trust. Report each contradiction (common practice).

## Typical risks

- Faceted navigation (filters) makes many URLs with the same products. Check canonical links and `noindex` on filter pages.
- Product variants on separate URLs compete with each other (common practice).
- Empty collections (the H1 or the text says "No products found") and many near-copy collections (Shopify `-loop`, `-shop-now`, `-deals` copies).
- Parameter URLs in the crawl (`?add-to-cart=`, `?orderby=`, `?filter_`). They are not pages.
- Retailers that sell the same brand look like competitors in the data.
- A multi-brand shop ranks for the brands and models that it sells. These are not competitor brand terms. `partner_brands` in `business.md` lists them.
- Parameter and path copies of products in the crawl (Shopify `?variant=` and `/collections/<collection>/products/<product>`, WooCommerce `?add-to-cart=`, `?orderby=`, filter parameters). They fill the crawl limit.
- WooCommerce attribute archives (`/<attribute>/<term>/`, for example `/plec/damskie/`) are public when the attribute has archives on. They often show the same empty template. Check them for near copies.

## What this profile changes in each skill

| Skill | Change |
|---|---|
| `seo-setup` | Remove resellers and the shop's own country sites from the competitors. Ask about large retailers and department stores that sell their own products of the shop's type: they can be competitors. Ask for the brands that the shop bought ("Own other sites"). Ask which brands the shop sells, and write all of them to `partner_brands` (Shopify: the `vendor` values). Stores with their own website are "Own other sites", not locations. Ask if the shop uses Google Merchant Center (question 9). |
| `seo-keywords` | A well-known brand fills the site keywords with brand terms. Get more pages with a brand filter. A multi-brand shop keeps the keywords of `partner_brands`, and of brands with a product or brand page on the site. A category SERP needs a category page, not one product page. City keywords ("bike parts <town>") are only for towns where the shop has a location. A place in a product name (Rioja, Parma) is not a town keyword. |
| `seo-audit` | Check empty and near-copy collections. Do not report parameter URLs as pages. Check the product and category templates as a group. Report claims that do not agree. |
| `seo-report` | If `merchant_center` is `no` or `unknown`, add the free-listings advice. |
| `seo-competitors` | Category and product page types matter most. |
| `seo-content-plan` | A transactional keyword gets a category or product item, not a blog post. |
| `seo-pages` | A new category page is a collection (Shopify) or a product category (WooCommerce). |
| `seo-write` | Use the product photos of the shop. Do not make AI images of real products. Do not invent prices, reviews, ratings or test claims. |
