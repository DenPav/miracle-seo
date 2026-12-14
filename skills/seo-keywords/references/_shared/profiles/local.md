<!-- Generated from shared/profiles/local.md of the Miracle project. Do not edit this copy. -->

# Profile: local business

Use this profile when `business_types` has `local`.

## Pages that bring the most value

1. One page for each location, with the address, phone, opening hours and a map.
2. One page for each main service.
3. Service plus town pages, only for towns that the business really serves and only with real local content (see "Typical risks").
4. The Google Business Profile. `seo-local` handles it.

## Priorities

- Local keywords come first: a service with the town name, "near me", or the same words in the market language (common practice).
- Google uses the location of the searcher for "near me" searches. Do not put "near me" in titles, headings or slugs (common practice). Make the address, the area served and the services clear on the page.
- National search volume is not the volume in the service area. Use the local volume of the town, also for keywords with a town name: the name can be a bigger place in another region. A suburb uses the volume of its city. A town too small for Google Ads data uses its county or the nearest city (Miracle SEO rule).
- The name, address and phone number must be the same on the site and in the Google Business Profile. This is common practice. Google asks for the real-world name and accurate information. A different phone on the profile can be a call-tracking number. Ask the user before you report it.
- Do not make town pages for places without a location or a real service area.
- A town page needs real local content for that town. Examples: the team that works there, jobs done in the town, reviews from the town, local prices or travel times. If a town has no such content, list it on one "areas we serve" page. Do not make a separate page.
- A town page without an office does not get `LocalBusiness` markup with an address in that town. `LocalBusiness` needs the real address of a location.
- Google says that the Business Profile can help a business to be visible in AI responses and in other Google Search results. Keep the name, the categories, the hours and the phone in the profile correct. `seo-local` checks them.
- Many town names repeat in other regions (Hudson, Greenport, Madison). Use the town of the postal address with its region in each location name. Businesses with the same name in other towns are not competitors.
- Citations: the name, address and phone of the business on other sites. Examples: Facebook, Yelp, Apple Maps, Bing Places, the main directories of the market and the trade. Google says that prominence uses information such as links to the business and reviews. Same details everywhere is common practice: a different phone or address confuses customers and search engines. Compare the profile, the site and the directories that the agent can read. Report each difference with the URL, and ask the owner if a different phone is a tracking number. Example from a test on 2026-12-07: the Facebook page showed a different phone than the site and the profile.
- Location and service-area pages are made from one template. Judge them as a group (common practice): the same text with only the town name changed is a risk (see "Typical risks").
- The site, the profile and the hours must agree. A text such as "around the clock" with office hours of Monday to Friday is a contradiction. Report it, and ask the owner which is true.
- Reviews and local links are important (Google: they add to prominence). `seo-local` and `seo-links` handle them. Some review problems are issues, not only notes in the local report (Miracle SEO rule). Examples: unanswered low ratings (also old ones), a low reply rate, a recent rating far below the competitors.

## Typical risks

- Many town pages with the same text and only the town name changed. Google's spam policies call pages for cities or regions that send users to one page doorway abuse. This is also true for towns that the business really serves. Each town page needs its own useful content.
- Many town pages made in bulk with generated text. Google calls many pages made mainly to rank, with little value for users, scaled content abuse. Do not make bulk AI pages.
- Keywords for other towns from chain competitors.
- Directories (Yelp, Yell, local listings) look like competitors in the data. They are not.
- An online-first shop with some stores is not a local business in this sense. See the local rule in `seo-setup`.
- Stores with their own website belong to the project of that website, not to this one.

## What this profile changes in each skill

| Skill | Change |
|---|---|
| `seo-setup` | Read the addresses of the locations from the site. Find local competitors with Google Maps (recipe M3): only places of the same category. Remove businesses with the same name in other towns. |
| `seo-keywords` | Check town names that other places share. Seed terms with the town names, and "<main service> near me". Local volume for each keyword in each town, with the national CPC when the town has none. More locations for a service area must not contain the office town or each other (no state, DMA region or county of the town). Give the directories of the run to `--other-type-domains` and `--ignore-domains`, and give `--local` and `--towns` to `cluster.mjs` (no head-term sign for small local volumes). Remove duplicate Google Ads groups after the local volume step: forms of one search only, not all rows with the same numbers. SERP tasks for the town, not the country. Record the local pack rank. Remove keywords for other towns and other businesses. |
| `seo-competitors` | Local competitors have few pages and few keywords. Use the small competitor step. A page type is a gap when the competitor has 3 or more pages of it with traffic (Miracle SEO rule). Gap keywords get their local volume from K1. |
| `seo-local` | Uses the local keywords of `keywords.csv`. Remove the town name before the grid, because the grid point sets the place. Checks the citations (name, address and phone) on the directories that it can read. |
| `seo-content-plan` | Location pages and service plus town pages come first (Miracle SEO rule). A service plus town page is a candidate only when the town has real local content. Else make one "areas we serve" item. |
| `seo-write`, `seo-pages` | Each location page shows the address, the local phone and the hours (Google: accurate information). A map is common practice. A service-area town page shows the nearest office and the local content of the town. It does not show a made-up address. |
