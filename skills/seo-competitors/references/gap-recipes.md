# Gap recipes

Use the primary market from `business.md`. If the user wants gaps for another market too, do the recipes again for that market. Write `location_code` and `language_code` in each row. Do each recipe for each of the 3 competitors. A small local business uses fewer recipes: see Step 2 of the skill.

## Not competitors

These domains are not business competitors, also when they share many keywords with the site:

- Retailers and resellers that sell the user's products (for example a shoe store that sells the user's brand).
- Other sites and brands of the user, for example country shops (`brand.co.uk`, `brand.ca`) and brands that the user bought (`own_other_sites` in `business.md`). Their brand terms are own brand terms, not gaps.
- Marketplaces, directories and review platforms. See `platform-domains.md`.
- Government sites, law texts, unions, chambers and law firms.
- Integration partners of the user (for example a payroll tool that the software connects to).
- Other businesses with the same name in a different field.
- For a `local` business: businesses in other towns or regions, also with the same name and the same offers. Read the address on the site. Many town names repeat (a vet in Hudson, NY shared keywords with vets in Hudson NH, MA, OH and IA).

Exceptions. Ask the user about these domains. Do not remove them without a question (Miracle SEO rule):
- A large retailer or department store that sells its own products of the user's type, under its own name. Example: the own hampers of a department store, for a hamper shop. It competes for the same buyers.
- Review platforms and software directories (trustpilot.com, g2.com) when the user sells review, testimonial or survey software.

For a `publisher`, media sites and blogs about the same topics are the real competitors. Keep them. The affiliate partners of a publisher (shops, booking and tour sites in `partner_brands`) are not competitors.

If L3 gives only such domains, use recipe L12 in `labs.md` with non-brand keywords of the offers. For a `local` business, also use the first 3 other places of recipe M3 for the main service and the town. Ask the user to confirm the list.

## Filters

Use the filters in [keyword methods](_shared/methods.md) for each keyword gap, quick win and SERP feature row. `seo-keywords` uses the same filters.

Before the calls, add `not_like` filters for the brand and the main product lines of the competitor to L9 and L11. See the brand filter example in `labs.md`. Then you do not pay for brand rows.

After the calls:
- Remove the keywords with `status: rejected` in `keywords.csv`, and their word forms.
- Remove the keywords with `status: not_processed` in `keywords.csv`. They are not gaps: the keyword limit cut them, and `seo-content-plan` can use them.
- A short keyword (1 word) can have a different meaning when its CPC is more than 3 times the median CPC of the gaps. Example: "serp" with a CPC from a retirement plan. Send S4 for it, and keep it only if most of the top 10 are about the offers.

## Competitor sections and hosts

- A competitor with `path` in `business.md` is one section of a large domain (for example `/wirecutter/` of `nytimes.com`). Add the path filter of `labs.md` to L9 with the competitor as `target1` (`first_domain_serp_element.relative_url`) and to L8 (`page_address`). For the quick wins (competitor as `target2`), keep only the rows whose `second_domain_serp_element.url` contains the path. For L11, keep only the rows whose `ranked_serp_element.serp_item.url` contains the path. In a test on 2026-12-06, the L9 path filter returned only `/wirecutter/` URLs. Without it, most rows are about other topics of the domain.
- A `publisher` competitor with many topics and no `path`: add up to 3 `like` conditions with the words of the main `offers`. See "Brand rows" in the seeds and filters of `seo-keywords`.

## 1. Keyword gap

Recipe L9 with `target1` = competitor, `target2` = site, `intersections: false`, the filters in L9 and the brand filters. `limit: 100`.

Write one row for each keyword:
- `gap_type: keyword`
- `competitor_url`, `competitor_rank` from `first_domain_serp_element`
- `own_url`, `own_rank` empty
- `page_type`: find it from the competitor URL and title. See "Page types" below.

If 2 competitors have the same keyword, write one row with the competitor that has the better rank. Write the other competitor in the report.

Cost: 1 call for each competitor.

## 2. Quick wins

Recipe L9 with `target1` = site, `target2` = competitor, `intersections: true`, `limit: 100`, and these filters:

```json
"filters": [
  ["first_domain_serp_element.rank_group", ">=", 4], "and",
  ["first_domain_serp_element.rank_group", "<=", 20], "and",
  ["keyword_data.keyword_info.search_volume", ">", 20]
]
```

Keep only rows where `second_domain_serp_element.rank_group` is less than `first_domain_serp_element.rank_group`. The competitor is then above the site.

The default sort of L9 is `search_volume`, highest first (documentation, checked on 2026-12-05). If 2 competitors have the same quick win, write one row with the competitor that ranks higher.

Write: `gap_type: quick_win`, `own_url` and `own_rank` from the first domain, `competitor_url` and `competitor_rank` from the second domain.

Remove rows where `own_url` is on a subdomain that is not in `subdomains` in `business.md`. Remove rows where `own_url` is in the language folder of a different market (for example `/ru/` for a Ukrainian keyword).

Cost: 1 call for each competitor.

## 3. SERP feature gap

Recipe L11 for the competitor, two times:
1. `"item_types": ["ai_overview_reference"]`
2. `"item_types": ["featured_snippet"]`

Keep only keywords that are in `keywords.csv`, or keywords with intent and offers that match the business. Keep at most 20 rows for each competitor, by `added_value`. These keywords have no SERP data, so `seo-content-plan` cannot join their synonyms with the SERP rule. Many rows give near-duplicate plan items. Write `gap_type: serp_feature`. Put the feature name in the report: `ai_overview` or `featured_snippet`.

Send call 2 only when `serp_features` in `keywords.csv` has `featured_snippet` for 1 or more keywords. Google shows very few featured snippets now (0.4% of the results in August 2026, `search-benchmarks.md`). Send it for 1 competitor first. If it returns 0 rows, do not send it for the other competitors.

Cost: 1 call for each competitor (AI Overview), plus the featured snippet calls.

## Other sites in the results

Community, video and reference sites often rank for the keywords of a business. In the United States, `reddit.com` is in the top 10 for approximately 1 of 3 results (`search-benchmarks.md`).

1. Run the script. It needs `serp-queue.csv` and has no API cost:
   ```bash
   node <skill-folder>/scripts/other-sites.mjs --dir .marketing/seo [--market 2840:en] [--domains "<forums of the market, comma-separated>"]
   ```
   Without Node.js, count the domains in `top_urls` by hand.
2. Add with `--domains` the forums and communities that you see in the results, also in the language of the market.
3. Find the pages of the owner. The site links to its own channels in the header or the footer. Compare the video results with the video list of that channel. Run the script again with `--own "<names and video IDs, comma-separated>"`. Give the names of all channels: YouTube, Facebook, Instagram, TikTok, X. It lists these pages apart.
   An own video that ranks is a success, not a competitor. The action is: show the video on the page of this keyword, and link from the video description to the page.
4. Select up to 10 pages of other people (Miracle SEO rule). First take the keywords about an offer with the highest search volume. Then take the pages in `above` of the script: they are above the user's own page.
5. Read each page with your web fetch tool. Some sites block it. Then use the title and the description of the cached SERP response, and write "not read". Do not try to go around a block.
6. For each page, write the keyword, its monthly searches, the position and what people ask. Also write which competitors the page names, and if it names the user's brand.
7. Give one action for each page:

| What you find | Action |
|---|---|
| A community page asks a question that the business can answer | The owner answers it with the own account, says who they are and follows the rules of the community. A useful answer needs no link. |
| The page has a wrong fact about the business | The owner corrects it openly, with a source. |
| Videos rank for the keyword | Plan a video for the page of this keyword (see "Result types" in the brief method of `seo-write`). |
| A publisher or a list names competitors, but not the user | A prospect for `seo-links`: an editorial mention. |
| 6 or more of the 10 results are such sites | The keyword is hard for a business page. See "Page type" in "Click rate" of [keyword methods](_shared/methods.md). |

Never recommend fake accounts, hidden advertising, paid posts without a label or many posts with links. Google says that inauthentic mentions do not help, and its spam policies also apply to AI answers. The agent does not post anything.

## 4. Page-type gap

1. Send recipe L8 for the competitor with `limit: 20` and the main-host filter of the competitor, as for the site: `["page_address", "regex", "^https?://(www\\.)?competitor\\.com/"]`. Log-in, app, status, help and job subdomains are not page types. In a test on 2026-12-05, `once.deputy.com/my/login` had 66% of the competitor's `etv`. If the competitor has a `path`, use the path filter instead.
2. Get the page list of the site. Use the page list of the crawl (`seo-audit`) if it exists. Else send recipe L8 for the site with the main-host filter and `limit: 50`. Use the cached result if it is less than 30 days old. With only 20 rows, the site can seem to have no page of a type, and the gap is false.
3. Give each page a page type. See "Page types".
4. For each page type, add the `metrics.organic.etv` of the pages.
5. A page type is a gap when the site has no page of this type, and one of these is true. Both thresholds are Miracle SEO rules:
   - The competitor gets 10% or more of its traffic from it.
   - The competitor has 3 or more pages of this type with traffic. This finds the service pages of a small local competitor, whose home page gets most of the traffic.
6. Do not count competitor pages about topics that the business does not sell. Example: profile pages about adult or spam domains on an SEO tool site.
7. Do not count `location` pages for an online-first business with fewer than 3 locations (Miracle SEO rule). Also do not count them when the locations have their own website (`own_other_sites` in `business.md`). City pages of a chain are not a gap for an online shop. A `location` gap is a real location or a town with real local content. It is never a set of town pages with the same text (Google: doorway abuse).
8. `b2b_saas` and `app`: also look for comparison pages of all confirmed competitors, not only the 3 selected. Read their L4 rows in the cache of `seo-keywords`. A URL in the top 20 with "-vs-", "alternative", "compare" or "competitors" is a comparison page. Use the same words in the market language. A competitor with 2 or more such pages gives one `page_type` row `comparison`, if the site has no comparison page. Comparison terms often have a volume below 20, so the volume filter of L9 removes them. In a test on 2026-12-05, most UK comparison terms had a volume of 10.

Write one row for each missing page type with `gap_type: page_type` and the `page_type`. In `competitor_url`, write the competitor page of that type with the most traffic. In `est_value`, write the sum of `metrics.organic.estimated_paid_traffic_cost` of the competitor pages of that type. This is the competitor's value, not a value for the site. Write the sum of `etv` in the report, and say that it is the competitor's traffic.

Cost: 1 call for each competitor with `limit: 20`, and 1 call for the site with `limit: 50`. Labs charges a part for each row.

## Page types

Use the URL path and the title. The signals are in English. Use the same words in the market language. The table gives German (de), French (fr), Spanish (es) and Polish (pl) examples.

The title wins over the slug. A title that starts with "best", "top" or a number of products ("9 free invoice generators") makes the page a `guide`. This is true also when the slug has a tool word. A `tool` page has a working tool, a calculator or a template to download on the page.

| Page type | Signals |
|---|---|
| `product` | `/product/`, `/p/`, `/products/`, a price, "buy" (de "kaufen", fr "acheter", es "comprar", pl "kup"). For SaaS: `/apis/`, `/product/`, a path that ends in `-api`, `-app` or `-software`. |
| `category` | `/category/`, `/collections/`, `/c/`, `/product-category/`, a plural product name. On Shopify, a category page is a collection. |
| `comparison` | "vs", "versus", "alternative", "compare", "competitors" (de "vergleich", "alternative"; fr "comparatif", "alternative à"; es "comparativa", "alternativa", "mejor ... para"; pl "porównanie", "alternatywa") |
| `guide` | "how to", "guide", "best", "tips", `/blog/` with a list title (de "ratgeber", "anleitung", "tipps", "lexikon", "wissen"; fr "guide", "comment"; es "guía", "qué ver", "qué hacer", "consejos", "dónde comer", "cómo llegar"; pl "poradnik", "jak", "ranking") |
| `review` | "review", "is ... legit", "worth it" (de "test", "erfahrungen"; fr "avis"; es "opiniones", "análisis", "merece la pena"; pl "opinie", "recenzja", "test") |
| `deals` | "offers", "deals", "vouchers", "discount codes", "sale dates", "this week" (de "angebote", "gutschein"; fr "promo", "bons plans"; es "descuento", "código", "cupón", "oferta"; pl "promocja", "kod rabatowy") |
| `news` | `/news/`, a date in the path or the title, a news category |
| `location` | a city or region name, "near me", `/locations/` |
| `tool` | "calculator", "checker", "generator", "template", "tool", "checklist" (de "rechner", "vorlage", "generator", "checkliste"; fr "calculateur", "modèle"; es "calculadora", "plantilla"; pl "kalkulator", "szablon") |
| `profile` | one page for each entity: `/website/<domain>/`, `/company/<name>/`, `/tool/<name>/` |
| `landing` | a service or a use case page, `/solutions/`, `/features/`, `/services/`, a service page of a local business |
| `post` | `/blog/` or a date in the path, and none of the types above |
| `other` | none of the above |

`review`, `deals` and `news` are mostly for publishers. Write them in `gaps.csv` as they are. They are values of the workspace contract.

## gap_id

Use the form of the workspace contract:

- `<gap_type>-<competitor-slug>-<keyword-slug>`, for example `keyword-clockodo-de-time-tracking-app`.
- For `serp_feature`: `serp_feature-<feature>-<competitor-slug>-<keyword-slug>`, where `<feature>` is `ai_overview` or `featured_snippet`.
- For `page_type`: `page_type-<competitor-slug>-<page_type>`.

Make the slugs with rule 10 of the workspace contract (lower-case ASCII, transliterate ä → ae, ß → ss, к → k).

## Value

Use "Estimated search value" in [keyword methods](_shared/methods.md). It gives the click rate, the empty `cpc` rule, the publisher value and the upper limit. The values are in USD.

Local business: the volume of a Labs gap is national. Use the local `search_volume` of the same keyword (or word form) in `keywords.csv`. If the keyword is not there, get it with one K1 call (Step 4.3 of the skill). If K1 has no data, leave `search_volume`, `est_value` and `added_value` empty. Never use the national volume (see "Volume" in methods.md).

For `page_type` rows, use the sum of `metrics.organic.estimated_paid_traffic_cost` of the competitor pages of that type.

## Total calls for 3 competitors

3 × 4 calls (keyword gap, quick wins, AI Overview, page type) + 1 site page-type call = 13 Labs calls. Add 1 to 3 calls when the keywords have featured snippets. Recipe L12 adds 1 call. One M3 call adds 1 call. Multiply by the current prices in [costs](_shared/dataforseo/costs.md).
