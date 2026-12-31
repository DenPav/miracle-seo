# Draft rules

## Structure

- One H1. It contains the primary keyword in a natural form (common practice).
- The first 2 or 3 sentences answer the main question or say what the page offers (common practice).
- H2 headings follow the outline of the brief. Use the words that people search for.
- Short paragraphs: 2 to 4 sentences (common practice).
- Use a list for steps and a table for comparisons.
- End with a clear next step for the reader: the conversion goal in `business.md`.
- Do not repeat the keyword to raise its count. Do not add lists of towns, postcodes or keywords. Google calls this keyword stuffing.
- Do not split the text into small parts, write special text for AI or add special files for AI search (Google). Google uses the same ranking systems for AI features. Clear headings and paragraphs are enough.

## Title and description

- The lengths below are common practice. Google has no fixed limit and cuts titles and descriptions by screen width. Use the lengths to avoid cut titles.
- Title: 65 characters or fewer, with the part that the CMS or the theme adds. The primary keyword near the start. Add the brand name at the end if space allows.
- Find the added part before you write the title. Read the `<title>` of one live page of the same type and compare it with the page name. Examples: Yoast ` - Site Name` (the default title template), a Shopify theme ` – Store Name`, the Squarespace title format ` — Site Title`. Subtract its length from 65. Example: the theme adds ` – Mitte Meer Onlineshop` (24 characters), so the title field gets 41 characters or fewer. Write the title field without the added part, and write the full title in a comment.
- If the brand name is already in the added part, do not add it again.
- Meta description: 140 to 160 characters. Say what the reader gets. Include the primary keyword once. In languages with cases or word endings (for example German, Polish, Ukrainian), a grammatical form of the keyword is correct.
- Japanese, Chinese and Korean: title 35 characters or fewer, meta description 80 to 120 characters. One of these characters is approximately 2 Latin characters wide.
- Slug: short, lower case, words separated by `-`. For an update, keep the current slug.

## Internal links

- Link to 3 to 6 target pages from `keyword-map.csv` that are related to the topic (Miracle SEO rule).
- Use anchor text that describes the target page. Do not use "click here". Do not use "read more" or "website" either, and do not leave the text of a link empty (Google). For a linked image, the alt text is the anchor text.
- Link to the commercial page of the cluster from informational pages.
- If fewer than 3 related pages exist, link to the pages that exist. List the planned pages in the draft as links to add later.

## Outbound links

- Link to the sources of facts. Do not add `nofollow` to normal source links (common practice).
- Mark paid links with `rel="sponsored"` (or `rel="nofollow"`). Google says that paid links without these values are link spam.
- Mark affiliate links with `rel="sponsored"` too (common practice; Google asks to treat them "appropriately"). Say on the page that the links are affiliate links.

## Author and date

- Articles, guides and reviews show the author and a date. Take the author from `authors` in `business.md` or ask the user. Do not make up an author, a photo or a credential. If no author is known, write `[CHECK: author]`.
- Link the name to an author page with the background of the person.
- Show a visible, labelled date: "Published" or "Last updated".
- For an update, change the visible date and `date_modified` only when the content changed significantly. Do not change the date to make the page look new. Google says that this does not help.
- The visible date and the date in the structured data must be the same.

## Review pages

Google has guidance for reviews of products, services, places and other topics. For a review, a "best" list or a comparison:
- Show evidence of real use: own photos, measurements, test results. Get them from the user. Do not make them up.
- Give pros and cons. Say which option is best for which use.
- In a "best" list, say why each pick is in the list.
- Do not copy the product text of the merchant. Add your own information. Google calls copied affiliate pages thin affiliation.
- Link to more than one seller if possible.
- If the user has no own evidence, tell the user. The page then has less chance in Google.
- Reviews and testimonials on the page must come from real experience. A review for money, a discount or a free product needs a clear and visible note (Google). Never write or complete a review.
- Do not collect ratings of other websites into one rating in the markup (Google).

## Images

Read `images.method` in `preferences.md`:
- `ask`: ask the user one time, then save the answer. The options:
  1. **AI images** in the site style, with the image tool that the user connected.
  2. **Designer brief**: a short brief for each image, for a human designer.
  3. **Motion graphic**: the user gives an image, and the agent makes a short animation or GIF in the site style.
  4. **Own images**: images that the user gives (for example app screenshots), or images in the media library of the CMS (for example product photos). Recommend this for shop and app pages.
- Else, add an image place with a short description and an alt text: `![alt text](IMAGE: description)`.

## Videos

- Put a video on the page only when it helps the reader. Put it near the text that it explains.
- Google shows a video as a video result only from a watch page: a page whose main purpose is this one video. A blog post or a product page with a video is not a watch page (Google).
- A video needs a thumbnail with a stable URL. It must not need a click or a scroll to load (Google).
- Write the main facts of the video as text too.

## AI-made product data

For a shop with Merchant Center: AI-made product titles and descriptions need a label as AI-made in the product data. AI-made images keep the marker `trainedAlgorithmicMedia` (Google). Tell the user when `seo-write` wrote such texts.

## Structured data

Write the suggested schema type in the front matter. `seo-pages` and `seo-fix` add it in the CMS. Suggest only types in Google's search gallery:

| Page | Type |
|---|---|
| Article, guide, post | `Article` or `BlogPosting`, with the author and the dates |
| Product | `Product`. For an editorial review, add the pros and cons. |
| Location page of an office | `LocalBusiness`, the most specific subtype |
| Each page with a path | `BreadcrumbList` |
| Home page or about page | `Organization` (name, logo, URL) and, on the home page, `WebSite` with the site name |
| Author page | `ProfilePage` |
| Page whose main purpose is one video | `VideoObject`, with a unique name, description and thumbnail |
| Software or app page | `SoftwareApplication` |
| Event, job offer, recipe | `Event`, `JobPosting`, `Recipe` |
| Forum thread, or a question that users answer | `DiscussionForumPosting`, `QAPage`. Only for text that users write. |

- Do not suggest `FAQPage` or `HowTo`. Google does not show these rich results (FAQ since 2026-05-07; HowTo is not in the gallery; checked on 2026-12-07). A question section is still useful for readers. Write it as normal text or an accordion, without FAQ markup.
- Mark up only what the page shows. Values in the markup must match the visible text.
- Do not add `aggregateRating` or `review` to the business's own `LocalBusiness` or `Organization` markup. Google does not show stars for reviews that the business controls.
- Ratings and reviews in the markup must come from real customers and be visible on the page. Never invent them.
- Structured data is not necessary for AI features.

## Location pages

- Write about the location: the area that it serves, how to get there, parking, the local team. Do not copy the text of another location page with only the city name changed.
- A location or service + town page needs real local content. Examples: the team, work done in the town, local prices, reviews or facts for that town. Get them from `business.md` or the user. If you have no local content, do not write the page. Recommend one "areas we serve" page instead. Google calls near-identical town pages doorway abuse.
- Show the name, address and phone of the location, the same as the Business Profile, and the opening hours (common practice).
- Suggest `LocalBusiness` or a subtype only for a page of an office with a real address. A service-area town page does not get `LocalBusiness`.

## Language

- Write in the language of the market. Use the brand voice: `tone`, `person`, `reading_level`, `words_to_use`, `words_to_avoid`.
- Spelling: use `spelling` in `brand-voice.md` (a BCP 47 code), for example `en-GB` (colour, organise, programme, £) or `en-US` (color, organize). Other languages have variants too, for example `pt-BR` and `pt-PT`, or `de-CH` (no ß). If the field is empty, use the spelling of the site text and the market. Tell the user which spelling you used.
- Form of address: use `address` in `brand-voice.md`, for example `informal` (German "du", French "tu", Polish "Ty", Ukrainian "ти") or `formal` ("Sie", "vous", Polish "Pan/Pani", "ви"). `none` means that the language has no difference. If the field is empty, use the form of the text samples. Use one form in the full draft.
- The plural form of address can differ by region. Spanish: Spain (`es-ES`) uses "vosotros" in the informal plural. Latin America uses "ustedes" for all plurals. Polish uses "Państwo" in the formal plural. Use the region of `spelling`.
- Write all headings in the language of the draft, also the sources heading at the end.
- A keyword can be in the title even if the brand voice avoids the word in the body text. Ask the user if you are not sure.
