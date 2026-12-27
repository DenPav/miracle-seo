# Clusters

## Method

Two keywords are in one cluster when their top 10 results share 3 or more URLs. Compare the normalized URLs. SERP overlap is common practice. The threshold of 3 URLs is a Miracle SEO rule.

The script `scripts/cluster.mjs` uses the hub method:

1. Sort the keywords with SERP data by `search_volume`, highest first.
2. The first keyword without a cluster becomes a hub. It makes a new cluster.
3. Each keyword without a cluster that shares 3 or more URLs with the hub joins that cluster.
4. Do this again until each keyword has a cluster.
5. The hub keyword is the primary keyword of the cluster.

Shared URLs that do not count (Miracle SEO rule):
- URLs on the domains of `--ignore-domains`: directories, review sites, marketplaces and other platforms. A directory page (Yelp, Angi, a marketplace category) shows for many different services. Tested on 2026-12-07 with a heating contractor in Denver: with these URLs, 4 different searches became one cluster of 42 keywords. They were "furnace repair", "hvac contractor", "ac repair denver" and the brand.
- Generic winners, when the run has 30 or more SERPs. A home page in more than 1 of 5 SERPs does not count. Local results often show the same strong competitor home pages for all services. The summary lists these URLs in `generic_urls`.

Keywords with `status: failed` in the SERP work list get no cluster. List them in the report.

Before you run the script, do the check "Check a batch for poisoned results" in `serp.md`. It uses only the signals of each row (number of organic URLs, titles). Clusters from poisoned results are wrong: near-duplicate keywords then share 0 URLs. Do not change the method or the threshold to correct this. Post the batch again.

Many clusters with one keyword are normal when the SERPs pass the check. A catalogue of different products, or a list of places, gives many clusters with one keyword. Do not post the batch again for this reason.

## Manual method

Use it only if you cannot run Node.js. Work in groups of 50 keywords, in the sequence of the hub method. Write the result after each group.

## Page status

The script sets the first status. Check it.

| Status | Meaning | Action |
|---|---|---|
| `exists` | One page of the site ranks for the cluster | `keep` only when the primary keyword ranks 1 to 3. When the primary keyword ranks 4 to 20 or not in the top 20, `optimize`, also when a smaller keyword of the cluster ranks 1 to 3 (Miracle SEO rule). Example: "christmas hampers" (33,100 searches) at rank 7 and a small keyword of the cluster at rank 2 is `optimize`. |
| `missing` | No page of the site ranks in the top 20 for the cluster | Do the page check below. If a page exists, write it in `target_url`, set `page_status: exists` and `action: optimize`. Else `create`. |
| `cannibalized` | 2 or more pages of the site rank for the cluster | see `cannibalization.md` |
| `wrong_intent` | The page type does not match the results | `create` a page of the correct type, or `optimize` |

## Page check for `missing` clusters

Look for a page on the topic in the crawl of `seo-audit` (the On-Page cache) and in the XML sitemaps. A simple text match of the keyword and the URL often fails. Compare in these ways:

1. The page title and the H1 from the crawl. This is the best match, because the slug can be in a different form or language.
2. The URL slug in all usual forms of special letters. The general rule: remove the accents and write each special letter as its base Latin letter, and also try the long form of the language. Examples:
   - German: ä, ö, ü, ß → a, o, u, ss and → ae, oe, ue, ss ("kündigung" → `kundigung` and `kuendigung`).
   - Polish: ą → a, ć → c, ę → e, ł → l, ń → n. Also ó → o, ś → s, ź → z, ż → z. Example: "siodełko" → `siodelko`.
   - Czech and Slovak: remove the accents (č → c, ř → r, ů → u, ľ → l).
   - Spanish, Portuguese, French: remove the accents, ñ → n ("almería" → `almeria`, "año" → `ano`).
   - Cyrillic and other scripts: the transliteration in Latin letters ("кава" → `kava`). A slug can also be a translation ("кава" → `cofe`, `coffee`).
   - Percent codes: decode them first (`%D0%BA` → `к`).
3. Word forms: singular and plural, and grammatical cases. Compare word stems, not full words. Category slugs are often plural: `kaski-rowerowe` for "kask rowerowy", `siodelka` for "siodełko".
4. Synonyms. Two kinds:
   - Synonyms of the page type. Examples: alternative = alternatives = competitors = vs; maker = generator = creator; app = software = tool.
   - Synonyms of the offer and of the customer. Examples for a gift shop: gift = present = hamper = basket = box; baby = new parent; him = men = dad. A category name of the site often uses a different word than the keyword ("new parent" for "baby hamper").
   Write them in the market language. Give them to `cluster.mjs` with `--synonyms <file>`, one group on each line, separated by commas. Then `probable_url` uses them too. Take the words from the offers, the category names and the menu of the site. Do not put words with a different meaning in one group. Example: "hamper" and "basket" are one group for a gift shop. They are not one group for a shop that sells empty picnic baskets. Tested on 2026-12-07: without synonyms, the page check missed 7 category pages of a hamper shop (baby → `/new-parent`, gifts → `/hampers/...`).
5. All sitemaps, also the category sitemaps: `product_cat-sitemap.xml` on WooCommerce, `/collections/` on Shopify. Categories that do not rank are not in the Labs or SERP data.
6. If several pages match, prefer the general page of the topic, for example the travel guide of a city. A page about one part of the topic (free things, restaurants) comes second. If you are not sure, ask the user.

A URL that returns 200 is not a proof that the page exists. Some sites return 200 for any URL (a soft 404). Check the title and the H1. "Not found", "404", or the title of a made-up URL of the site means that the page does not exist.

If you find a page only with a weak match, write it in the report as "check". Do not change the status.

A match of one general word is not a match for an informational keyword. Example: `/hampers` for "what is a hamper". A definition or a guide needs its own page or a section of a guide.

`probable_url` of `cluster.mjs` follows these rules (Miracle SEO rules). Know them when you check its marks:
- Slug words that are in 20% or more of the slugs of the site (town names, brand words) do not count as extra words. Then `/furnace-installation-denver` matches "furnace installation".
- Common verbs and "best" ("add", "get", "make", "use") do not count. The script knows them in some languages (en, de, fr, es, pt, it, nl, pl, ru, uk). For a different language, check its marks by hand.
- A page in the sitemap wins over a page that is only in the crawl. A folder with no sitemap page and 10 or more crawl pages (user pages such as `/p/<user>/`) gives no match.

Also look at the `current_url` of the cluster keywords in `keywords.csv`. A Labs rank lower than 20, or an old Labs rank that the SERP does not show, still names an own page about the topic. In a test on 2026-12-05, 17 of 33 `missing` clusters had a live page.

`cluster.mjs` lists these clusters in `missing_with_own_url` of its summary. Check them first. If the own page is live (see "Live target"), the cluster has an existing page that ranks below 20: set `page_status: exists` and `action: optimize`, not `create`.

Slugs and IDs use different rules. Rule 10 of the workspace contract (`ü` → `ue`) is for IDs and file names only. A Shopify handle drops the mark (`olivenöl` → `olivenol`). Other CMSs often use the long form (`olivenoele`). Try both forms.

### Live target

A URL from Labs, the SERP or a sitemap can be dead. Before you write a page as `target_url` or as a page that exists:

1. Find its status code in the crawl of `seo-audit`. If the crawl does not have the URL, send one HEAD request without redirects (for example `curl -sI <url>`).
2. 200: the page can be the target. Then do the soft 404 check above.
3. 404 or 410: the page is not the target. Look in the crawl for a page with the same title or the same last part of the slug (for example `/resources/free-rota-template` for `/free-rota-template/`). Use the live page. Write one `high` row `is_4xx_code-<url-slug>` to `issues.csv` (`category: crawl`, `source: seo-keywords`), with the live page in `fix`. If `seo-audit` already has a row for the URL, do not write a second row.
4. A redirect (301, 302, 307, 308): use the final URL if it returns 200 and is on the site.

After a change from `missing` to `exists`, the value changes too: a page that exists has a different click rate. Run `cluster.mjs` again, or recalculate the 3 values with "Estimated search value" in methods.md.

## Pages that are not the target

- The own brand: for a cluster with `intent: navigational` and the name of the business, the target is the home page. Ask the user if a different page must be the target.
- A brand cluster can also get generic keywords, when the home page ranks 1 for them (for a local business: "vet near me"). The action `keep` is correct. Name the cluster "<brand> and <main service>", and show the volume of the brand keywords and of the other keywords separately. Then the user does not read all the volume as brand searches.
- Language versions: `language_paths` in `business.md` lists the folders of other language versions. A page in such a folder (for example `/ru/` or `/en/`) is not the target for a keyword of the primary language. Write the page of the primary language in `target_url`. If only the other-language page ranks, write an `international` issue: check hreflang and the internal links.
- Feed URLs (for example a path that ends in `/feed`) are not pages. Use the page of the post.

## Wrong intent

Look at the top 10 URLs of the primary keyword. Matching the page type to the top results is common practice:

- Most results are category or product pages, but the target page is a blog post: `wrong_intent`.
- Most results are guides or lists, but the target page is a product page: `wrong_intent`.
- Most results are category pages, but the target page is one product page (`ecommerce`): `wrong_intent`. Use or create a category or collection.
- Most results are lists of alternatives ("best X alternatives"), but the target page is a landing page about one vendor: `wrong_intent`. See the comparison page rule in the `b2b_saas` profile.
- Most results are local pages or maps, but the target page is a general page: `wrong_intent`.

Use the URL path and the title of the target page to find its type. If you are not sure, keep the status and write a note in the report.
