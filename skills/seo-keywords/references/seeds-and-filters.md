# Seeds and filters

## Sources

| Source | Recipe | Rows | Calls |
|---|---|---|---|
| Keywords of the site | L4 with the main-host filter, `target` = domain, pages with `offset` 0, 100, 200 | up to 300 | 1 call for each page of 100 rows |
| Keywords of each competitor | L4 with the brand filters of the competitor, `target` = competitor domain | up to 100 each | 1 call for each competitor |
| Search Console | the GSC MCP tool: queries of the last 3 months, sorted by impressions | up to 1,000 | no DataForSEO cost |
| Keyword suggestions | `keyword_suggestions` (L5), one call for each offer term, `limit: 50` | up to 50 each | 1 call for each offer term |
| Keyword ideas (only when suggestions give fewer than 50 new keywords) | `keyword_ideas` (L5) with the offer terms | up to 100 | 1 call |
| Comparison and integration terms (`b2b_saas` and `app` only) | one L10 call with the terms in "Comparison terms" and "Integration terms" below | the terms with data | 1 call, plus a part for each row |
| Local volume (`local` only) | K1, one call for each location | up to 1,000 each | 1 call for each location |

Search Console does not give the volume, the CPC or the difficulty. Get them with recipe L10, 100 queries in each call.

Write `source` in `keywords.csv`: `labs_site`, `labs_competitor`, `gsc`, `labs_ideas` (from `keyword_ideas`) or `labs_offers` (from `keyword_suggestions` and from the comparison terms).

For `labs_competitor` rows, leave `current_rank` and `current_url` empty. They are the competitor's values. Fill them only from L4 for the user's domain or from the SERP fields `site_url` and `site_rank`.

Use the main-host filter of L4 for the site, so that the response has no rows on subdomains that are not in `subdomains` in `business.md`. If rows on other hosts are still in the data (for example from Search Console), remove them.

### Brand rows

- A well-known brand fills the first L4 page of the site with brand terms. If more than half of the first 100 rows contain the brand, get pages 2 and 3 with a `not_like` filter for the brand. See the brand filter example in L4.
- A competitor with `path` in `business.md` is one section of a large domain (for example `nytimes.com` with `/wirecutter/`). Add the path filter of L4 in `labs.md`. Without it, the rows are about all topics of the domain.
- A `publisher` competitor with many topics (a news or recipe site) gives mostly other topics. In a test on 2026-12-05, 10 to 22 of 100 rows were on topic. Add up to 3 `like` conditions with the words of the main `offers` (for example `%cookware%`, `%knife%`), joined by `"or"` in one filter group. Check the share of on-topic rows after the first call.
- For a competitor, add `not_like` filters for its brand and its main product-line names. Ask the user for the product-line names of well-known competitors (for example "cloud" for On). The maximum is 8 filter conditions in one call.
- After the call, remove the brand rows that the filters did not catch. Examples: misspellings ("carway" for Caraway), "<brand> coupon", "<brand> discount", other endings ("teamworks"). Also remove rows whose URL is the home page, status page or support subdomain of the competitor. A brand can have 2 words, and the first word can be a common word ("centrum rowerowe"). Then the first word alone is not a brand term. Keep it if it passes the other filters.

### Comparison terms

Do this only when `business_types` has `b2b_saas` or `app`.

1. Make the brand list:
   - The competitors in `business.md`, by `priority`.
   - The brands in the slugs of the site's own comparison pages. These are sitemap URLs with "alternative", "-vs-", "compare" or "competitors" (or the same words in the market language). The site already has these pages. Their keywords show if the pages work.
2. For each brand, write the comparison terms in the market language. Examples:
   - English: `<brand> alternative`, `<brand> alternatives`, `<brand> competitors`, `<brand> vs <own brand>`, `<brand> vs <other competitor>`.
   - German: `<brand> alternative`, `<brand> alternativen`, `<brand> vergleich`.
   - French: `alternative à <brand>`, `<brand> comparatif`.
   - Spanish: `alternativa a <brand>`, `alternativas a <brand>`, `<brand> vs <own brand>`.
3. Send all terms in one L10 call. Use 100 terms or fewer.
4. Keep the rows that have data. Filter 3 keeps comparison terms. In round-4 tests, `<brand> vs <own brand>` often had no data; the "alternative" forms had data.

A comparison term names a brand: a competitor, a product of another company or the own brand. "X vs Y" with 2 common nouns ("rota vs roster") is a question about words, not a comparison term. It does not always stay, and it does not count for the comparison item of the plan.

### Integration terms

Do this only when `business_types` has `b2b_saas` or `app`, and the site has integration pages.

1. Find the integration pages: sitemap URLs or menu links with "integration", "integrations", "connect", "apps" or "marketplace", for example `/integrations/xero/`. Use the same words in the market language. Take the partner name from the slug or the title.
2. For each partner, write these terms in the market language: `<partner> integration`, `<partner> <main offer>` (for example "xero rota"), `<own brand> <partner>`.
3. Send them in the same L10 call as the comparison terms. Use 100 terms or fewer for both lists. If you have more, take the partners with an own page first.
4. Keep the rows that have data. Filter 3 keeps integration terms when the site has a page for that partner. Write `source: labs_offers`.

### Seed terms

- Write the seed terms in the language and the spelling of the market. Examples: "colour" for the UK, "color" for the US.
- For a publisher, the `offers` are the main topics. Write terms that a reader types, for example "que ver en <place>" or "<place> travel guide", not the bare place name.
- Use 10 seed terms or fewer. If you have more, use this sequence: the main service without a town, the main service with each town (local only), the other offers.
- The main category term of each offer must be in the list. Examples: "testimonial software" for a testimonial tool, "christmas hampers" for a hamper shop. `keyword_suggestions` does not always return the seed term itself. After Step 2, look for each seed term in the rows. Send the missing seed terms to L10 (in the comparison call of `b2b_saas` and `app`, or in one call). If a main term has no data, tell the user and ask for the words that customers use (Miracle SEO rule). In a test on 2026-12-07, the list of a testimonial tool had no row for "testimonial software".

### Core seed terms

The Miracle Core skills write `core/icp.md` and `core/jtbd.md`. Read them with [read Core files](_shared/core/read-core.md). They have the words of the customers. These words can find searches that the offer names do not find (Miracle SEO rule).

1. Take the segments with priority 1 to 3 and the main job of each one. Skip `outdated` items.
2. Read `words` of each segment, and `situation`, `forces.push`, `forces.anxiety` and `desired_outcomes` of each job.
3. Write up to 6 candidate terms in the market language, 1 to 4 words each. Prefer a thing in a situation, a trigger or a question: "kitchen too small", "zero hours holiday", "tekst condoleancekaart". Do not use a feeling alone ("relax after work"). Customers say feelings, but they seldom search them (Miracle SEO rule).
4. Do not use full sentences or brand names. Do not repeat a seed term of the offers or a form of it. A term can contain an offer word when it adds a job word, for example "tekst geboortekaartje".
5. Write 2 search forms of each candidate, for example "zero hours holiday" and "holiday pay zero hours". The short form can have no data when a longer form has many searches. In a test on 2026-12-17 (UK), "zero hours holiday" had no row and "holiday pay zero hours" had 1,600 searches.
6. Send all forms in one L10 call (up to 12 terms). Rank each candidate by its form with the highest `keyword_info.search_volume`. Keep the 3 best candidates, and send that form of each to L5. Do not send a candidate without volume to L5. In a test on 2026-12-17 (France), "sport pour décompresser" and "sport pause déjeuner" had no volume in L10 and gave 0 rows in `keyword_suggestions`.
7. Health triggers (an injury, a pregnancy, an illness) bring medical questions. Skip a health candidate before the L10 call when the site has no page with expert review on that topic. Filter 4 removes the medical rows of the other terms that the business cannot answer.
8. A term from a confirmed item counts as confirmed, also when a draft item has the same words. A term only from draft items gets the note `core draft` in the report.
9. After filter 4, count the kept rows of each term. Name each term with fewer than 5 kept rows in the report. If all terms have fewer than 5, say that the customer words and the search words are different. This is also a finding for the Miracle Core skills.
10. Group 7 of "Keywords that always stay" in [keyword methods](_shared/methods.md) keeps the best Core rows in the keyword limit. Report the kept rows and the rows that got a place.

### Not the customer

`not_icp` in `core/icp.md` lists the groups that are not customers, each with its `words`. Example: students who search for free material.

1. Find the kept keywords that contain a word of a `not_icp` group, or a form of that word in the market language.
   - Also find the keywords with a sector or role word of the group name, for example "hospitality". Do not use a place word or an object word of the group name, for example "salle" (room).
   - Also find the keywords about the object and the need of the group together, for example "spinning bike" for a group of home-bike buyers. One generic word ("shift", "scheduling") is not enough. Show these keywords in a separate line "possible match".
   - Skip own brand terms.
   - Skip a keyword when the matched word is part of an own offer phrase in that keyword. Example: "gratis" in "gratis proefdruk" when the shop offers a free proof. Use the offers of `business.md` and the phrases of `words_to_use`. Also use other words for an own offer, for example "cours de vélo en salle" for an indoor cycling class.
   - Do not skip a keyword only because it also has a category word. Example: "gratis verjaardagskaart via whatsapp" stays a match, although "verjaardagskaart" is a word to use.
   - Mark a match of a one-word item (for example "free" or "gratis") as `one-word match`. The user then checks the meaning.
2. Show the matches to the user with the group name and the reason, maximum 20 keywords, highest volume first. If more match, add one line for each group with the count and 3 examples. The user can confirm a full group. Ask in the question of "Adjacent products".
3. Write the keywords that the user confirms to `keywords.csv` with `status: rejected` and the note `not_icp: <group>`.
4. Keep the keywords that the user does not confirm. A `draft` group never rejects a keyword without the user's answer.

### Partner brands

`partner_brands` in `business.md` lists the brands that a multi-brand shop sells and the brands that a publisher writes about or links to. Filter 3 keeps their brand, product and model keywords. If the field is empty for a multi-brand shop, read the brand list from the brand pages of the site. Examples: the `product_brand` sitemap on WooCommerce, a `/brands/` page, the `vendor` values of a Shopify shop (see question 2 in the `seo-setup` questionnaire). Show it to the user to confirm. Write it to `partner_brands`.

The list can be long (80 brands or more). A site can also rank for a brand that is not in the list. Keep such a keyword when the site has a product or brand page of that brand: `current_url`, a sitemap slug or a Shopify `/collections/vendors?q=<brand>` page.

### Adjacent products

Filter 4 removes keywords for products that the business does not sell. A broad business (API platform, marketplace, multi-brand shop) sells many products. Then compare with the product categories of the site, not only with `offers` (see filter 4 in [keyword methods](_shared/methods.md)).

Some keywords are for products next to the offers (for example "bike rack" for a bike shop). Do not remove them at once. Group them by product category. Ask the user one time: "Do you sell these products, or do you want to?" Show the categories with 3 example keywords each. Keep the categories that the user accepts. Mark the keywords of the other categories `status: rejected`.

## Local businesses

Use this section when `business_types` has `local`. National volume is not the volume in the service area. "plumber near me" had 1,000,000 searches in the United States, but 720 in Fort Wayne (tested on 2026-12-04). "madison dentist" had 5,400 in the United States, but 10 in Madison, Maine (tested on 2026-12-05). A town name can be the name of a bigger place in a different region.

### Seeds

1. Seed terms: see "Seed terms" above. With 3 towns and 6 services, you cannot use all pairs. Use the main service without a town, then the main service with each town, then the other services without a town.
2. If the town name also exists in a different region, write the seed with the town and the region, for example "dentist madison maine". Remove suggestions that name a different region or state ("augusta ga", "madison wi").
3. Always add "<main service> near me" in the market language to the local volume list, also when no seed returned it.
4. The L4 rows of a small local site often name other businesses and other towns with the same town word. Examples from a vet in Hudson, NY: "hudson animal hospital" (a clinic in Hudson, MA), "lyons ny vet". Before the review, remove the rows with the name of a different business (filter 3). Also remove the rows with a town outside the service area (filter 7). The national volume of the user's own brand can belong to a business with the same name in a different town. K1 gives the real local volume.

### Town names that other places share

Many town names exist in more than one region (Hudson, Greenport, Madison, Prospect). Do this check before K1 and before the SERP tasks:

1. Take the town from the postal address of the location or from the Google profile (`address_info.city` of recipe M3 or G1). Do not take it from the page titles. A page title can name a second municipality, for example "Greenport, NY" for a clinic in Hudson, NY. Greenport in the Google Ads list is a different place on Long Island.
2. Find the town in the location list of the API (K1: `/v3/keywords_data/google_ads/locations/<country>`; SERP: `/v3/serp/google/locations/<country>`; no cost). Select the row whose region (state, county or province) is the region of the address.
3. Always send the full form `<town>,<region>,<country>`.
4. If the list has no row for the town in the correct region, use the county or the nearest city of that region. Tell the user which location you used.
5. In seed terms and in the filters, a town name that other places share needs the region: "vet hudson ny", not "vet hudson". Remove suggestions that name a different region ("hudson oh", "hudson wi") or a different place with the same word ("hudson valley", "hudson street").

### Local volume

1. Select the location for each town. Do the check "Town names that other places share" first.
   - A town that is its own market: the town, as `<town>,<region>,<country>`.
   - A suburb or district inside a city (for example Prospect in Adelaide): the city. People in a suburb search like the people of the whole city. In a test on 2026-12-04, 71 keywords had a total of 560 searches in Prospect and 12,670 in Adelaide.
   - A town not in the Google Ads location list: the county or the nearest city.
   - A business that goes to the customers (a trade, a cleaner) and serves a whole county or region: the town of the office. Add more locations of the service area only if the user confirms the area (question 7 of the `seo-setup` questionnaire). See "More locations for a service area" below.

   **More locations for a service area** (Miracle SEO rule). The sum of step 4 is correct only when no location contains a different location of the call:
   - Never add a location that contains the office town. Examples: the state, the county of the town, or a DMA region (`"Denver, CO,Colorado,United States"` for an office in Denver). The sum then counts the searches of the town 2 times. Some cities are also a county with the same area (Denver and Denver County, Colorado). This is the same place: use one of them.
   - Never add a location that is inside a different location of the call (a suburb of the office city, a city inside an added county).
   - If the service area is mostly one county that contains the office town, use the county instead of the town (one location), not both.
   - Add the next largest places of the service area that are outside the office town: other cities (`"Aurora,Colorado,United States"`) or counties (`"Jefferson County,Colorado,United States"`). Use the location list of K1 (`location_type` `City` or `County`).
   - The location list does not show which county contains a town. Its `location_code_parent` is the state for cities, counties and DMA regions (tested on 2026-12-07, US list). Use the postal addresses and a map or a web search to find the county of each town.
   - The maximum is 3 locations in all (step 2). A metro service area often has more cities and counties. Then write in the report which places of the service area are not in the volume. Say that the local volume is lower than the real volume of the area.
   - Tell the user which locations you used.
2. Send all kept keywords of the list to recipe K1 (with `noAiMode: true`), one call for each location. Also send the keywords with a town name, the "near me" keywords and the keywords that are local only because of `local_pack`. One call costs the same for 1 or 1,000 keywords. Use a maximum of 3 locations: the 3 with the most reviews, or the 3 that the user selects.
3. Check if the town is too small for Google Ads data (see "Volume" in [keyword methods](_shared/methods.md)). Look only at the head terms: the 10 kept keywords with the highest national volume. If more than half of them have 10 or fewer searches (or `null`) in the town, the town is too small. Send the call again for the county or the nearest city, and use that result. Tell the user which location you used (Miracle SEO rule).
   - Do not judge by all keywords. Long-tail keywords have 10 or fewer searches in almost every town. Tested on 2026-12-07 in Spokane, WA, a city of approximately 230,000 people: 264 of 284 keywords had 10 or fewer. But "electrician spokane" had 590, "electrician near me" 480 and "electrician" 260. The county fallback changed only 5 more keywords. The rule of all keywords sent a fallback call that the city did not need.
   - Tested on 2026-12-05: Madison, Maine gave 10 or fewer for all 103 keywords, also for the head terms; `"Somerset County,Maine,United States"` gave real data.
4. For each keyword, write the sum of the local volumes of the locations to `search_volume`, and the highest local CPC to `cpc`. If no location has a `cpc`, keep the national Labs `cpc`: the price of a click does not depend on the town. Write `competition_index ÷ 100` to `competition`. K1 `competition` is text (`LOW`, `MEDIUM`, `HIGH`), and `competition_index` is a number from 0 to 100 (documentation, checked on 2026-12-06). Write the national volume in the report only.
5. Do filter 1 (duplicates) again with the local values. Use the rule in "Google Ads groups" below: the same local numbers alone do not make a group. Example: in a test on 2026-12-05, 4 forms of "vet near me" had 140 searches and a CPC of 4.47 in Columbia County, NY. Two of them were "veterinarian near me" and "nearest veterinarian to me". They are forms of one search, so they are one group. Keep one row, in the sequence of filter 1: the form with the site's best rank comes before a seed term. Copy the best `current_rank` and `current_url` of the group to the kept row. Set the other rows to `status: rejected` with the note `same Google Ads group`. Tested on 2026-12-07: a group of 6 forms (880 searches) kept the seed "electrician spokane" (no rank) and dropped "electricians spokane washington" (rank 4). The quick-win quota then lost the keyword.
6. Never keep the national volume of a keyword with a town name, a county or "near me".
7. A keyword with `search_volume: null` in all locations has no local data. Leave its volume empty. Its value is 0, so it comes after the keywords with data. Never use the national value. If the whole call has no local data, use the county or the nearest city (step 3).

### Order

1. Make 2 lists:
   - Local keywords: they contain a town, a county, a postal code or "near me" in the market language. Keywords with `local_pack` in `serp_features` are also local.
   - Generic keywords: all other keywords.
2. The local keywords with local volume stay first, up to the local quota (see "Limit"). Then fill the list to the limit with the other keywords by `added_value`.

K1 is recipe K1 in `labs.md`. One call is charged one time, for 1 to 1,000 keywords (tested on 2026-12-04). A fallback call for the county is one more call. K1 costs much more for each call than a Labs call.

## Estimated search value and filters

Use the rules in [keyword methods](_shared/methods.md). They give the estimated value, the currency, the 7 filters and the language rules.

These rules are only for `seo-keywords`:

- Filter 1 joins a Google Ads group only with the rule in "Google Ads groups" below.
- Filter 3 keeps the brands in `partner_brands` (see "Partner brands"). Filter 4 asks about adjacent products (see "Adjacent products").
- Own other brands: `own_other_sites` in `business.md` (in older files, the body section "Own other sites") can name brands that the business bought. Their names are own brand terms, not brands of a different company. Filter 3 keeps them. Give them to `cluster.mjs` with `--brand`.
- A keyword with `status: rejected` in `keywords.csv` stays rejected in the next run. Do not add it again, and do not add its word forms. Exception: a row with the note `same Google Ads group` or `duplicate of <keyword>` is a duplicate, not a "not about the business" decision. Its kept form stays `active`.
- Write each row that filter 1 removes to `keywords.csv` with `status: rejected` and the note (`same Google Ads group`, or `duplicate of <kept keyword>`). Do not leave it out of the file. Else `seo-competitors` finds it again as a gap (tested on 2026-12-07: "online form creator" came back as a quick win).
- Filter 5 (volume less than 10): if fewer than 50 keywords are left, send L4 and L5 again with `search_volume > 0`.
- Language: if `business.md` has a market for the second language, do not put its keywords in the SERP batch of the primary language. Do not mix two languages in one SERP batch.

### Google Ads groups

Google Ads gives one volume to a group of close searches. Labs and K1 then show the same numbers for each form of the search. But different searches can also have the same rounded numbers. So the same `search_volume` and `cpc` alone never make a group (Miracle SEO rule). Rows are one Google Ads group only when both conditions are true:

1. **The same numbers.** The same `search_volume` and the same `cpc` (not empty). When the rows have monthly data, also the same value in each month of `monthly_searches`.
2. **Forms of one search.** One of these is true:
   - The words are the same when you ignore the word order, word forms (singular and plural) and stop words. Also ignore a town or region name, and "near me" with its forms ("nearest ... to me"). Short forms and spellings of one word are the same word ("vet" and "veterinarian", "xmas" and "christmas", "a/c" and "ac").
   - The rows have the same `keyword_properties.core_keyword`, or one row is the `core_keyword` of the other. The value `keyword_metrics` in `synonym_clustering_algorithm` means that Labs grouped them by the numbers. Such a link counts when condition 1 is true with the monthly values. Without monthly data, the 2 keywords must also have one main word in common. Tested in L5 on 2026-12-07: "cheese hamper", "hamper of cheese" and "cheese for hamper" had the `core_keyword` "cheese hampers" with `keyword_metrics`.

Different words with the same numbers and no `core_keyword` link stay separate rows, also when all monthly values are the same. In one cluster, `cluster.mjs` counts the volume of a group one time (`equal_volume_cpc_rows_counted_once`). It uses the word rule of condition 2, with the `--towns` words as town names.

Evidence (tested on 2026-12-07):
- United Kingdom, L10: "cheese hamper", "cheese hampers" and "cheese food hampers" had 9,900 searches, CPC 1.57 and the same 12 monthly values. L10 gave "cheese hamper" and "cheese food hampers" the `core_keyword` "cheese hampers". They are one group.
- "letterbox gifts" also had 9,900 and CPC 1.57, but other monthly values and no `core_keyword`. It is a different search (an offer of the shop). The old rule of equal numbers removed it. Two more pairs had equal volume and CPC, but different monthly values: "cheese gift" and "hampers for men", "prosecco gift set" and "tea gift sets".
- Denver, K1: "hvac near me" and "heating and cooling near me" had the same volume, CPC and 12 monthly values. K1 has no `core_keyword`. In L10 (United States), "heating and cooling near me" had the `core_keyword` "hvac near me" (`keyword_metrics`), with the same 12 monthly values. So they are one group.

About `core_keyword`: it is "the main keyword in a group" of the Labs synonym clustering algorithm (documentation of `keyword_suggestions`, checked on 2026-12-07). The main keyword of the group itself has no `core_keyword`. Labs does not fill it in all recipes. On 2026-12-07, L10 gave a `core_keyword` for "cheese hamper", but L4 gave none for the same keyword. Also 0 of 100 L4 rows of the site had one. AI mode leaves out an empty value. So a missing `core_keyword` does not show that 2 rows are different searches. K1 has no `core_keyword`.

Rows with the same numbers and the same monthly values, but other words and no `core_keyword`, can still be one group. Send them to L10 and read `core_keyword` (100 keywords in each call; join them with a different L10 call of the run when you can). Tested on 2026-12-07 (United States, L10): "online form creator" had the `core_keyword` "online form builder". Both had 9,900 searches, CPC 23.43 and the same 12 monthly values. Without a `core_keyword` from L10, keep both rows.

In a real group, keep one row with the sequence of filter 1 in [keyword methods](_shared/methods.md). The form with the site's best rank comes before a seed term. Copy the best `current_rank` and `current_url` of the group to the kept row. Write the other rows with `status: rejected` and the note `same Google Ads group`.

## Fill the gaps

- Missing `keyword_difficulty` in rows from L4 or L5: the AI mode removes fields with the value 0. L7 has no data for these keywords either (tested in 4 markets on 2026-12-04). Write an empty cell. Do not send them to L7.
- Missing `keyword_difficulty` in rows from Search Console or L10: send 5 of them to L7 first. If all 5 return 0, do not send the rest. Labs has no difficulty for this market. Else send the rest in groups of up to 1,000. If L7 returns 0, write an empty cell. 0 means "no data".
- Missing `intent`: send the keywords to L6 in groups of up to 1,000.
- Missing `search_volume` or `cpc`: send the keywords to L10 in groups of 100.

`seo-content-plan` uses a difficulty of 50 for an empty cell.

## Limit

The SERP step takes 150 keywords. Select them in this sequence:

1. **Keywords that always stay.** Use the list "Keywords that always stay" in [keyword methods](_shared/methods.md). It has brand, comparison, integration and platform terms, quick wins (rank 4 to 20), and local terms. It also has the terms of `partner_brands` and won keywords (rank 1 to 3). Keep them also when their value is low. Each group has a maximum share of the limit (a quota). Fill the quotas in the sequence of methods.md: quick wins first. A quota that is not full goes to step 3. Never drop the brand name of the business and its spellings. The brand keyword of the business is necessary for the "Brand result" check of `seo-audit`.
   - `partner_brands`: take the term with the highest volume of each brand first. Then more brands get a place.
   - A local keyword with an empty local volume does not always stay. It goes to step 3, with a value of 0.
2. **Publisher.** Fill up to 50 places with keywords from the seed terms (`labs_offers`). One-word place, brand or entity names with very high volume are rarely winnable for a blog (common practice). The search value of the model already makes them smaller, but do not fill the list only with them.
3. **The rest.** Fill the list to 150 by `added_value`, highest first.

Calculate the values with "Estimated search value" in [keyword methods](_shared/methods.md). Do not use a different formula.

Use more than 150 only if the user asks. Each keyword costs approximately 6,000 to 16,000 agent tokens in the SERP step (4 tests on 2026-12-05). The S5 step of a local business is at the top of the range. If the user wants to use fewer tokens, use a limit of 100. Then make each quota 2/3 of its size, rounded down.

The keywords that passed the filters but did not get a place get `status: not_processed` in `keywords.csv`. They are real keywords without SERP data. A later run with a higher limit sets them to `active`. Write their count to the report. Also write the number of keywords of each group that did not get a place.

Keywords with `status: rejected` never go to the SERP step. Keywords with `status: not_processed` go to the SERP step only in a later run with a higher limit.

## Long search terms

Searchers use more long terms than before (`search-benchmarks.md`). A long term has 5 or more words. Rules (Miracle SEO rules):
1. With Search Console, also read the queries of 5 or more words with 10 or more impressions in 3 months. Most of them have no volume in Labs.
2. Do not make a cluster or a page for each long term. Give it to the page that already gets its impressions. `seo-write` uses it as a question or a section.
3. A long term needs its own page only when its top 10 shares fewer than 3 URLs with the main keyword.

Google says that separate pages for each variation of a search, made mainly to change the ranking or the AI answers, are scaled content abuse.
