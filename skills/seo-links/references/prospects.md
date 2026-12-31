# Prospects

## Collect

For 3 competitors A, B and C, send recipe B3 three times: A+B, A+C, B+C. Put the site in `exclude_targets` each time.

Join the results by the linking domain. Count in how many calls each domain is. Each row of one call links to 2 competitors. A domain in 2 or 3 calls links to all 3.

In B3, `1.rank` is the rank that the linking domain passes to target 1. It is not the rank of the linking domain (documentation, checked on 2026-12-04). Use it only to sort the B3 rows. Use the rank from B4 for the score.

## Remove

These rules are Miracle SEO rules for a useful list, except where a Google policy is named.

- Domains with a spam score of 30 or more (Miracle SEO rule; the spam score is a DataForSEO metric).
- Domains in the platform domains list ([platform domains](_shared/dataforseo/platform-domains.md)).
- The user's competitors (`competitors` in `business.md`) and the user's own domains. The site itself can be in the result as a linking domain, also when it is in `exclude_targets`. Remove it.
- Customers of a competitor's product. The competitor's product puts the link on the customer's site. Examples: a "powered by" or "made with" credit, an embedded form, widget, booking page, chat or review box. An agency or a site builder can add a "site by" credit. The user cannot get such a link by outreach, so it is not an editorial prospect. Find them with "Product-link check" below. Round 8 evidence (2026-12-07): for a form builder, most B3 domains linked to the competitors only through hosted forms. Examples were a bank, a football club, a donation platform and a dog blog.
- Domains of products that compete with the user. Example: for an app, other apps in the same category. Keep one only if the user wants a listing on its "alternatives" page.
- Link services and redirect hosts, for example deep-link domains of apps (`app.link`, `onelink.me`), URL shorteners and app stores.
- Podcast and app directories that list a podcast or an app of the competitor, for example `snipd.com`, `pocketcasts.com`, `player.fm`, `libsyn.com`, `podimo.com`. They list each podcast automatically, so the user cannot get a link by outreach. Keep one only if the user has a podcast.
- Service vendors of the competitor (email, shop or analytics tools, for example `klaviyo.com`). Their link is a customer story or an app listing, not an editorial link. Exception: keep the app marketplace or partner directory of a tool that the site integrates with (an integration page on the site). The user can get a listing there.
- Domains that sell links or are only link directories. Google's spam policies call bought links and low-quality directory links link spam.
- Domains where the linking page is in a third-party section that is not about the topic of the domain. Examples: a "best casinos" or coupon section on a news or school site. Google calls this site reputation abuse. A link from it can be risky.
- AI-made directories and list sites. They list each submitted tool, site or business with a generated text, so a link from them has no editorial value. Signs: the domain name has words such as "directory", "list", "tools", "launch", "submit", "alternatives", "top", "best" or "ai". The site has many pages of the same form and no author or editorial pages. Open the home page of a domain when you are not sure. Tested in round 6 (2026-12-05): for a UK B2B SaaS site, most prospects with a high score were AI-made SaaS directories.
- Automatic pages about domains: status checkers ("is it down"), website value and traffic estimators, WHOIS and SEO statistics sites, and job boards. They make a page for each domain or job without an editor.
- Domains outside the markets of the business. B3 gives no language field. Use the country top-level domain and the domain name. Example: a `.pl` domain for a site that sells only in Germany. Keep it if the user wants links from that country.

## Product-link check

Do this check when a competitor sells a product that customers put on their own site, or that adds a credit link. Examples: form, survey, booking, chat, review, payment, shop or site builders, themes, plugins, and web agencies. Most SaaS and agency competitors are such products. A local business or a shop that sells goods usually is not.

1. For each competitor, send one call to `backlinks/backlinks/live` with the prospect domains that link to it:
   ```json
   [{ "target": "competitor-a.com", "custom_mode": { "field": "domain_from", "value": 10 }, "rank_scale": "one_hundred",
      "filters": [["domain_from", "in", ["prospect-1.com", "prospect-2.com"]]], "limit": 100 }]
   ```
   Tested on 2026-12-07: the `in` filter on `domain_from` with 4 domains returned one row for each domain that had a live link. Each row has `url_to`, `anchor`, `text_pre`, `text_post` and `semantic_location`. `one_per_domain` gives only one link of each domain, so it cannot show an editorial link next to a product link. `custom_mode` gives up to 10 links of each domain, and `mode` is then ignored (documentation, checked on 2026-12-07). Keep `group_count`: if it is more than the links in the response, write "product-link check: incomplete" in `note`. See recipe B5 in [Backlinks recipes](_shared/dataforseo/backlinks.md). If `total_count` is more than `limit`, get the next rows with `offset`.
2. A link is a product link when one of these is true:
   - `url_to` is on a customer subdomain or a product path of the competitor, not on its editorial pages. Examples from the test: `voxeurop.typeform.com/appuntamento-it`, `0ncuvdtfk5a.typeform.com/to/BfFZLBoM`.
   - The anchor or the text near it is a credit. Examples: "powered by", "made with", "built with", "site by", and the same words in the market language.
   - `url_to` is a hosted form or booking page, and the anchor is a call to action. Examples: "Advertise", "Book a call", "Apply", "Sign up".
3. Remove a domain when all its links to the competitors are product links. Keep a domain with an editorial link to one competitor, for example a review or a list of tools.
4. A domain without a row in the response has no live link in the data. Keep it, and write "product-link check: no data" in `note`.

The calls are part of the cost estimate of the skill (one call for each competitor, and one more for each competitor in the refill).

## Spam score check

B3 rows without `backlinks_spam_score` pass the spam filter. In AI mode, a missing value can also be 0. Get the spam score of the final list with `bulk_spam_score/live`. The response field is `spam_score` (tested on 2026-12-04). Remove the domains with 30 or more.

## Refill

If fewer than 50 domains are left after the checks, do one refill:
1. Find the pair with the most B3 rows.
2. Send B3 again for that pair with `"offset": 40`.
3. Get the rank of the new domains with B4.
4. Check the new domains with the same rules, the product-link check and the spam score check.

Do this one time. If fewer than 50 good domains are left, report the number. Do not add weaker domains to reach 50. A small niche can have only 10 to 30 good prospects.

## Score

`score = rank × number of competitors linked × topic`

The score and the topic factor are Miracle SEO rules for sorting.

- `rank`: from recipe B4 (0 to 100). If `rank` is empty, use 0 for the score, write an empty `domain_rank` and add a note.
- `topic`: 2 when the domain name or the site type is about the topic of the business. Example: a cycling portal for a bike shop. Else 1. General news portals and media get 1.
- For a `publisher`, `topic` is 2 only for a domain about reviews, tests, buying guides or deals. A recipe site, a content farm or a site with many generated posts gets 1. This is also true with a topic word in its name. Remove sites with many generated posts: a high count of linked competitors can put them before real media. Tested in round 6 (2026-12-05): the first 5 prospects of a kitchen review site were generated recipe blogs. They linked only to recipes of the competitors.

Keep the 50 domains with the highest score. If 2 domains have the same score, put the one that links to more competitors first. Then the one with the higher `rank`.

## Write

One row for each domain in `seo/backlinks.csv`:
- `type: prospect`
- `domain_rank`: the rank from B4; empty if B4 has no rank
- `spam_score`: from `bulk_spam_score/live`
- `links_to`: the competitors, separated by `|`
- `note`: the type of site, for example blog, news, directory, association, shop
- `fetched_at`

## Outreach rules

Write these rules at the top of the prospect section of the report. The outbound skills must follow them. They come from Google's spam policies and its rules for outbound links.
- Ask for an editorial link: a mention because the page is useful for the readers of the other site.
- Do not pay for a link, and do not give goods or services for a link. Exception: a paid placement with `rel="sponsored"` or `rel="nofollow"` on the link.
- Write a guest post only for the readers of that site. Do not use keyword-rich anchor text in guest posts. Do not send guest posts to many sites only for links.
- Do not offer a link exchange ("link to us and we link to you").
- Do not ask for links in footers, widgets or site-wide templates.
