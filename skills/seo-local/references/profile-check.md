# Profile check

The `Basis` column tells where the rule comes from: `google`, `practice` or `miracle` (see "Basis of rules" in `methods.md`). `google` means the Business Profile guidelines or another Google help page. All severities and thresholds are Miracle SEO rules.

## Business Profile (recipe G1)

| Check | Problem when | Severity | Basis |
|---|---|---|---|
| `is_claimed` | `false` | high: the owner cannot control the profile | google |
| Name, address, phone | different from the site or from `business.md` | high | google + practice |
| Name with extra words (`name_extra_words`) | the profile name has words that are not in the real business name: a service, a town, a tagline, a phone number or a URL. Compare it with the logo, the signage and the legal name on the site. | high: Google can suspend the profile. Fix: use the real name only. | google |
| `url` | empty, or a different domain than the site | medium | google |
| Booking link (`booking_link_mismatch`) | `book_online_url` or the `reservation` link in `local_business_links` of G1 opens a page that shows another business name, or a dead page. Open it with your web fetch tool. Booking tools often keep an old name or the name of another account. | medium. Fix: correct the business name in the booking tool, or change the booking link in the profile. | practice |
| Opening hours | missing, or different from the site. Also check the special hours for public holidays when G1 has them. Else tell the user to set them in the profile. | medium | google |
| Hours and promises (`hours_claim_conflict`) | the site or the profile promises service at any time ("24/7", "around the clock", "emergency" and the same words in the market language), but the profile hours and the site hours are limited, for example Monday to Friday in the day | medium. Fix: if the business has an after-hours service, show it in the profile hours or with the after-hours phone on the site. Else remove the promise. Ask the user which is true. | google + practice |
| `category` | does not say what the business is (for example "Dentist" for a dental practice). A category for a service (for example "Teeth whitening service") as the main category is also a problem. | high | google |
| `additional_categories` | categories for services, products, amenities or businesses that the owner does not run in the location | medium. Fix: keep the fewest and most specific categories. | google |
| Service-area address (`sab_address_visible`) | "Service area" in `business.md` is not empty, customers do not visit the business, and the profile shows a street address | high. Fix: hide the address in the profile and set the service area. Ask the user first, and tell them 2 facts. The map ranks near the office can change after this: compare the grid 4 to 6 weeks after the change (practice). If the address is a mailbox or a virtual office, the profile is not eligible and can be suspended: use a real place of work (google). | google + practice |
| Service-area size (`sab_area_too_large`) | the service area in `business.md` goes past approximately 2 hours of driving from the business | low. Fix: make the service area smaller. | google |
| Chain names (`chain_consistency`) | locations in the same country have a different name or a different main category, without a sub-brand | medium | google |
| `total_photos` | less than half of the competitor median | low | google + miracle |
| Rating | 0.3 or more below the competitor median | medium | miracle |
| Number of reviews | less than half of the competitor median | medium; high when the business is weak in the map results (see below) | google + miracle |

## Spam listings in the map results

Some places in the map results are fake listings. Examples: a profile with keywords in the name, a profile at a false address, or one of many profiles of one lead seller. They take places in the map pack, and their reviews change the competitor medians. Do this check for each location. Use the first 10 places of the M3 result for the main keyword (Step 3.3 of the skill). Do not count the user's own places.

A place has a sign when one of these is true:

| Sign | How to check | Basis |
|---|---|---|
| Name with keywords | The name is mostly a service and a town ("Best Furnace Repair Denver"), or it has words that its own website and its logo do not have. | google: unnecessary information in the name is not permitted |
| Throw-away website | No website, or a domain on a cheap generic ending (for example `.best`, `.site`, `.online`, `.xyz`, `.top`) with a one-page site that shows no full business name, no license or registration number and no street address. Open it with your web fetch tool. A domain whose oldest copy in the Internet Archive (`https://web.archive.org/web/2*/<domain>`) is less than 1 year old is a stronger sign. | practice |
| No real address | The address is a mailbox, a virtual office or the address of another business, or 2 or more places of the list have the same street address with different names. A hidden address alone is not a sign: Google tells service-area businesses to hide it. | google: P.O. boxes, mailboxes at remote locations and virtual offices are not eligible |
| Same phone | 2 or more places of the list have the same `phone` with different names. | practice |

A place with 2 or more signs is a suspected spam listing (Miracle SEO rule). One sign alone is not enough: real small businesses can have a cheap domain or a hidden address.

- Do not use suspected spam listings as competitors (Step 3.3 of the skill and review analysis). Do not count them in the competitor medians of rating, reviews, photos and review speed. Write in the report which places you removed and why.
- If 2 or more of the first 10 places are suspected spam listings, write one row `maps_spam_listings-<location-id>` (`category: local`). Severity: `medium` (Miracle SEO rule). Put each place name, its rank and its signs in `evidence`. Business names and business phones are not personal data.
- Fix: "Check each listing yourself first: report only a listing that you are sure is fake. Use Google's "Business Redressal Complaint Form" for a misleading name, phone number or website, or for a business that does not exist. Give the Google Maps URL of each listing. Many listings can go in one spreadsheet of URLs. For one listing, you can also use Google Maps. Open the listing. Select "Suggest an edit", "Place is closed or not here", then "Offensive, harmful, or misleading". Google does not promise an action and does not send updates. Look at the map results again after 4 to 6 weeks." (google, the form and the Maps help page read on 2026-12-07)

## Reviews (recipe R1, see review analysis)

| Check (`check` value) | Problem when | Severity | Basis |
|---|---|---|---|
| `review_reply_rate` | fewer than 50% of the last 50 reviews have `has_owner_answer: true` | medium | google + miracle |
| `review_unanswered_negative` | 3 or more reviews with rating 1 or 2 and `has_owner_answer: false`, of any date. Use the reviews with the lowest rating (see review analysis). Old reviews stay visible on the profile. | high; medium when all of them are older than 1 year | practice + miracle |
| `review_recent_rating` | the average of the last 50 reviews is 0.5 or more below the median of the competitors' last 50, or 0.5 or more below the profile `rating` | medium; high when 0.8 or more below the competitor median | miracle |
| `review_speed` | fewer than half of the competitor median, in reviews for each 30 days | medium; high when the business is weak in the map results (see below) | google + miracle |
| `review_trend` | the average of the 10 newest reviews is 0.3 or more below the average of the last 50 | medium | miracle |

The business is weak in the map results when one of these is true. It is the same sign as "Main problem" (sign 2) in `methods.md`:
- Take the keywords with `local_pack` in `serp_features` for which the site ranks 1 to 10 in the organic results. The site has a `pack_rank` for fewer than 1 in 4 of them.
- The site is in the top 3 at fewer than 1 in 4 grid points for the main keyword of the location.

Google says that more reviews and positive ratings can help the local rank (prominence). So when the business is weak in the map results and has fewer reviews than the competitors, the reviews are the main local task. Then also write the newest review date and the newest reply date in `evidence`.

Fixes:
- For replies: "Reply to the negative reviews first, then to reviews with a question or a problem. Write a short, polite and personal reply. Offer contact. Do not write private data of the customer. Do not write the same thank-you text on many reviews." Old negative reviews also need a reply (common practice).
- For the recent rating: "Find the cause in the themes of the recent negative reviews and fix it. Then ask all customers for reviews."
- For review speed and the number of reviews: "Make a review request a fixed step after each job or visit. Send the review link of the profile by text message or email on the same day, or show a QR code. Ask all customers, not only the happy ones. Reply to the new reviews. Do not give rewards or discounts for reviews. Do not set review quotas for the staff. Do not ask staff, owners or family to write reviews. Do not ask customers to change or remove a review."

Write counts only in `evidence`, not the names of reviewers.

Compare name, address and phone after you remove spaces, punctuation and the country code. "Str." and "Straße" are the same. Google asks for the real name and accurate data. The exact match of all three on the site and the profile is common practice.

- Use the median of the competitors, not the average. One very large competitor makes the average too high.
- Remove the query string (for example `utm_` parameters) from the profile `url` before you compare it.
- A different phone on the profile can be a call-tracking number. Ask the user one time, and save the answer in the body of `business.md`. If it is a tracking number, the issue is `low`. Fix: show the main number on the location page. Add it to the profile as an additional phone. This is common practice: Google's guidelines do not mention tracking numbers. The number must be under the direct control of the business.
- A different name can be an old brand name, for example after a purchase of another business. Ask the user. Then the issue stays `high`: the profile name must be the current name.

## Citations: name, address and phone on other sites

Directories, social profiles and map apps show the name, the address and the phone of the business. Customers call the number that they find there. The same data in all places is common practice. Do this check for each location (`nap_citation_mismatch`).

1. Find the pages about the business on other sites:
   - `seo/serp-queue.csv` can have a `done` row for the brand name or the business name. Then get its task again with S3 in `serp.md` (no cost for 30 days).
   - Else send S4 in `serp.md` one time for "<business name> <town>" in the language and the location of the market.
   - Keep `domain`, `url`, `title` and `description` of the organic items. `description` is the text snippet (documentation checked on 2026-12-07). Tested on 2026-12-07: the snippet of a Facebook page showed a phone number that was different from the site.
2. Select up to 10 results that are listings of this business on other sites. Examples: social profiles, directories, review sites, map apps, trade associations, the chamber of commerce. Use the directories of the market, for example the yellow pages of the country. Skip the site itself and news articles.
3. Read the name, the address, the phone and the hours of each listing. First use the snippet. Then open the page with your web fetch tool. Many directories block requests or need JavaScript. Then use the snippet only, and write `not read` for the fields that the snippet does not show.
4. Compare the values with G1 and the site. Use the compare rules above (spaces, punctuation, country code, street abbreviations).
5. If a listing has a different phone, address or name, write one row `nap_citation_mismatch-<location-id>` (`category: local`). Put each site, the field and its value in `evidence`. A business phone and address are not personal data.
   - Severity: `medium`. `high` when 2 or more listings have the same wrong value (Miracle SEO rule). Also `high` when the listing is in the top 3 results for the business name.
   - A different phone can be a call-tracking number or an old number. Ask the user one time (the same question as for the profile phone).
   - Fix: "Correct the name, address and phone on each listing. Log in as the owner of the listing, or claim it. Start with the listings in the top results for the business name."
6. Other facts that do not agree, for example the founding year or the services, go to the local report as a note. `seo-audit` checks the facts on the site itself ("Claims that do not agree").

Write in the report which listings you checked and which you could not read. Do not write that all citations are correct when you read fewer than 3 listings.

## Location page on the site

Use your web fetch tool for each location page. Some hosts block plain requests (status 403), and some fetch tools remove the HTML head. If you cannot read the full HTML, write `not checked` for the structured data and the map. Do not report them as missing.

| Check | Problem when | Severity | Basis |
|---|---|---|---|
| Page exists (`page_exists`) | No page for the location | high | practice |
| Name, address, phone | missing or different from the profile | high | practice |
| Opening hours | missing | medium | practice |
| Map or directions | missing | low | practice |
| Structured data | no JSON-LD with a `LocalBusiness` type or a subtype on the page of an office. Use the most specific subtype. Markup does not guarantee a rich result. A service-area town page must not have `LocalBusiness` with an address in the town. Own `aggregateRating` or `review` in the markup is also a problem: Google does not show stars for reviews that the business controls. | medium | google + miracle |
| Link from the profile | the profile `url` does not point to this page. With 1 location, the home page is also correct. With 2 or more locations, a link to the home page is a problem. | low | google |
| Unique text (`unique_text`) | the text is the same as other location pages except the city name. Compare each pair of location pages: if more than half of the 5-word phrases are the same (Miracle SEO rule), or `seo-audit` found them as near copies. Google calls such pages doorway pages, also for towns that the business serves. | medium | google + miracle |
| One page for each location (`one_page_per_location`) | 2 or more pages target the same location (for example an old and a new location page) | medium. Fix: keep one page, recommend a 301 redirect from the other. | practice |

Write each problem to `issues.csv` with `category: local`, `check` as the `check` value in the tables, `issue_id: <check>-<location-id>` and `source: seo-local`.
