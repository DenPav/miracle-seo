# CMS detection

## Method 1: read the home page (no cost)

Get the HTML of the home page with your web fetch tool. Look for these signals.

- Fetch the main host. Follow redirects. If the domain without `www.` gives an error, try `www.`.
- If your tool can set headers, send `Accept: text/html` and `Accept-Language`. Wait 10 seconds between two pages of the same site. Shopify stores can return 429 after 5 or 6 pages also with this wait (test on 2026-12-05). Then do not request more pages of the site for 2 minutes, and use recipe O6 in [On-Page recipes](_shared/dataforseo/onpage.md) or the crawl data.
- Some fetch tools give Markdown, not HTML. Then the `<head>` (generator, `theme-color`, JSON-LD) is missing. Use method 2.
- If the site returns 403 or 429, or a challenge page (for example `cf-mitigated: challenge`), do not try again with other headers. Use method 2. Wix sites often block simple fetch tools in this way.

| Signal in the HTML | CMS |
|---|---|
| `/wp-content/` or `/wp-includes/` or `<meta name="generator" content="WordPress` | WordPress |
| `woocommerce` in class names or paths | WordPress with WooCommerce |
| `cdn.shopify.com` or `Shopify.theme` | Shopify |
| `data-wf-site` or `website-files.com` or `assets.website-files.com` | Webflow |
| `static.wixstatic.com` or `wix-code` or `<meta name="generator" content="Wix` | Wix |
| `framerusercontent.com` or `<meta name="generator" content="Framer` | Framer |
| `/_next/` or `__NEXT_DATA__` | Next.js (custom code) |
| `squarespace.com` in asset paths, `static1.squarespace.com`, or the comment `<!-- This is Squarespace. -->` | Squarespace (no write method: manual changes) |
| `Joomla!`, `Drupal`, `PrestaShop` and other names in `<meta name="generator">` | a CMS without a guide: `other` |
| `/static/version<number>/frontend/<Vendor>/<theme>/` in asset paths, `text/x-magento-init`, `data-mage-init` or `Magento_` module names | Magento (Adobe Commerce): `other`, "Magento" in the body. Magento 2 has no generator tag. Tested on 2026-12-07 on a Magento 2 shop. Guide: "Magento (Adobe Commerce)" in `other.md`. |
| `irp.cdn-website.com` or `static.cdn-website.com` in asset paths, or the class names `dmBody`, `dmNewParagraph` and `data-dm-` attributes | Duda: `other`, "managed site builder" (see "Managed platforms" below). Tested on 2026-12-07 on 2 Duda sites. |
| `hibuwebsites.com` or `websites.hibu.com`, with the Duda class names | Hibu (a Duda-based managed builder): `other`, "managed site builder". Tested on 2026-12-07 on a Hibu site. |
| An agency or a directory company builds and hosts the site: its name in the footer ("Website by <provider>", "Powered by <provider>"), or its name in the asset host | a managed site builder of that provider: `other`, "managed site builder". Examples are Scorpion, Thryv and Yodle (not tested). Ask the user who changes the site. |
| HTML that you read, with none of the signals above and with asset paths on the site's own host (for example `/assets/build/`, `/static/`, `/dist/`) | `custom` (own code; guide: "Custom code (no CMS found)" in `other.md`). Do not send methods 2 and 3: they cost money, and they cannot name an own stack. Ask the user to confirm: "Did a developer build the site, or do you use a website builder?" Tested on 2026-12-07 on a custom site (only `/assets/build/` files). |

A link or a text with a CMS name is not a signal. Example: a link "Webflow" to an integration page on a form-builder site. Use only asset paths, script paths, class names and the generator tag.

Headless sites: the HTML can have Next.js (or Nuxt, Gatsby) signals and WordPress signals at the same time. Example: `wp-content` only in image URLs on a different host. Then the site is a headless WordPress. Write `cms: wordpress` and "headless, front end <framework>" in the body of `business.md`. Changes in WordPress reach the site only through the front end. Tell the user to check the live page after the cache refresh.

Also check:
- `/wp-json/`: a JSON response confirms WordPress. A redirect is not a proof. Then use the HTML signals.
- `/products.json`: a JSON response with a `products` array confirms Shopify. Some stores block this address or limit the number of requests. If you get no JSON, use the HTML signals.

## Method 2: On-Page check of the home page (1 paid call)

Use it when method 1 gives no HTML, for example when the site blocks your fetch tool. Do not use it when method 1 gave the HTML and found no signal: then the result is `custom` (see the table).

`POST /v3/on_page/instant_pages` (recipe O6 without JavaScript)

```json
[{ "url": "https://www.example.com/" }]
```

Read `meta.generator`. Tested on 2026-12-04: a Wix site that returned 403 to a plain fetch gave `"generator": "Wix.com Website Builder"`. Use the table above for the value. Also read `meta.title` and `meta.social_media_tags`.

If `meta.generator` is empty, read the `server` response header (O6) or `domain_info.server` (O2). `Squarespace` there confirms Squarespace. If it gives no CMS, use method 3.

## Method 3: DataForSEO technologies (1 paid call, more expensive than method 2)

Use it only when methods 1 and 2 give no result.

`POST /v3/domain_analytics/technologies/domain_technologies/live`

```json
[{ "target": "example.com" }]
```

The `technologies` object has groups and subgroups. Example: `"sales": { "ecommerce": ["Shopify"] }`. Look in all subgroups for one of the CMS names in the table above. The response also gives `content_language_code`. Use it to check the language.

A module in this list is not a proof of a function. Example: "Wix eCommerce" was in the list of a clinic with no shop.

## Result

Write the CMS to `business.md`, field `cms`. Use one value: `wordpress`, `shopify`, `webflow`, `wix`, `framer`, `squarespace`, `custom`, `other`, `unknown`.

- `custom`: own code made by a developer (for example Next.js without a CMS).
- `other`: a known CMS that has no guide in this suite (for example Joomla, Drupal, PrestaShop, Magento, Ghost), or a managed site builder (Duda, Hibu). Write its name in the body of `business.md`.
- `unknown`: no HTML and no result from methods 2 and 3.

### Managed platforms

On a managed site builder, a provider (Hibu, an agency, a directory company) owns the template, and often the scripts, the footer and the markup. The owner can change only some fields in the editor, or no field. Do this:

1. Ask the user one question: "Who makes changes on your site: you in an editor, or the provider's support?"
2. Write the answer in the body of `business.md`: "managed site builder: <provider>; changes by <owner in the editor | provider support>".
3. Tell the user now: the fixes become a list for the provider. Template changes (scripts, speed, footer, markup on all pages) always go to the provider. See "Managed platforms (only the provider can change the site)" in `references/_shared/cms/other.md`. `seo-fix` and `seo-pages` read the note in `business.md`.

The basis is `practice`: the split of control depends on the contract with the provider.

`squarespace`, `custom` and `other` have no write method. Tell the user that the skills can still make the audit, plan and drafts. Changes on the site are manual, made by the user or a developer. The skills give the steps of `references/_shared/cms/squarespace.md`, or of the general guide `references/_shared/cms/other.md`.

For a CMS with a guide, read it in `references/_shared/cms/<cms>.md`. For all other values, read `references/_shared/cms/other.md`. Tell the user which changes the skills can make and which changes are manual. See Step 5 in the skill.

## Other signals to write in `business.md`

| Signal | Note in the body |
|---|---|
| WooCommerce | The shop has product category pages. Parameter URLs (`?add-to-cart=`, `?orderby=`) are not pages. |
| WPML, Polylang, Weglot, GTranslate (`gtranslateSettings` with `url_structure: sub_directory`) or Webflow Localization | The site has language versions. Write the language folders to `language_paths`, for example `{en: /en/, ru: /ru/}`. |
| Elementor, Divi, WPBakery or Beaver Builder (`fl-builder`, `bb-plugin`) | The H1 and the body text are in the page builder. Manual changes happen in the page builder. |

## SEO plugins on WordPress

Look for these signals. Yoast can turn off its comment, so no signal does not prove that no plugin is installed. Write the result in the body of `business.md`. The fix skills need it to change titles and meta descriptions.

| Signal | Plugin |
|---|---|
| `<!-- This site is optimized with the Yoast SEO` | Yoast SEO |
| `<!-- Search Engine Optimization by Rank Math` | Rank Math |
| `All in One SEO` in a comment | All in One SEO |
| `seopress-` in an `id` or `class`, for example `id="seopress-schema-graph"` | SEOPress (it does not add an HTML comment) |
| `<!-- SEO meta tags powered by SmartCrawl` | SmartCrawl. No known write method: the fixes are manual. |
