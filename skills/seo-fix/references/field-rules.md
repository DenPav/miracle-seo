# Field rules

## Length by language

These lengths are common practice, not Google rules. Google has no length limit for titles or meta descriptions. It cuts them to fit the screen width. Google often writes the snippet from the page text, not from the meta description. Use the lengths to avoid cut titles.

| Language | SEO title | Meta description |
|---|---|---|
| Languages with Latin, Cyrillic or Greek letters | 30 to 65 characters | 140 to 160 characters |
| Japanese, Chinese, Korean | 15 to 35 characters | 80 to 120 characters |

Google cuts the text by width in pixels, not by characters. One character in Japanese, Chinese or Korean is approximately 2 Latin characters wide. For other scripts, for example Thai or Arabic, use the first row and check the result in a search preview tool.

## SEO title

- Use the length in "Length by language" (common practice). A title below the minimum is often too vague, for example "Home". Make it descriptive. Do not repeat words to make it longer.
- Count the full title tag that Google gets. Many CMSs add the site name to each title, for example the Squarespace "SEO Title Format" (`%p — %s`), an SEO plugin template or the theme. Read the `<title>` of the live page and find the added part. Subtract its length from the limit. See the CMS guide.
- If the added part makes most titles too long, recommend a shorter title format. Do not change it in a batch: it changes all pages.
- The primary keyword of the page's cluster near the start, in a natural form.
- Unique on the site.
- Add the brand name at the start or at the end if the brand voice does so and space allows. Google accepts both.
- Product pages: product name, the most important attribute, the brand (common practice).
- The title must describe the page truthfully. Do not add claims, prices or ratings that the page does not show.

## Meta description

- Use the length in "Length by language" (common practice).
- Say what the reader gets on the page. Include the primary keyword once. In languages with cases or word endings (for example German, Polish, Ukrainian), a grammatical form of the keyword is correct.
- End with a clear next step that matches the conversion goal, if it is natural.
- Unique on the site. Do not write a list of keywords.

## H1

- One H1 for each page. It names the topic of the page. This is common practice for a clear structure and for accessibility. Google does not require one H1. Do not change a page only because it has 2 H1 headings.
- It can be different from the SEO title, but it must have the same topic.
- If the theme makes the H1 from the page title, change the page title. Tell the user if this also changes the menu or the breadcrumbs.
- Shopify: the title of a product is also its name in the sales channels, for example the Google Shopping feed. New orders and order e-mails use it too. Do not change a product title in a batch. Recommend it only, and change the SEO title instead. A collection title is also the name in menus and filters.
- Builders can keep the H1 in the page layout, not in the page title. Examples: Elementor, Divi, WPBakery, Beaver Builder, UX Builder (Flatsome), Webflow, Wix, Framer, Squarespace. Then the change is a manual change in the builder.

## Image alt text

- Describe what the image shows. Use 125 characters or fewer (common practice for screen readers; Google gives no limit). Do not fill the alt text with keywords.
- Product images: product name and the visible variant, for example the color.
- Decorative images: leave the alt text empty. Do not add keywords to them.
- Do not start with "image of" (common practice).

## Internal links

- Add a link only where the text already talks about the topic of the target page.
- Use anchor text that describes the target. Do not use the exact same anchor text on all pages (common practice).
- Add a maximum of 3 new links to one page in one batch (Miracle SEO rule).
- Repair a broken link by pointing it to the live page with the same topic. If there is none, remove the link and keep the text.

## Canonical link

- Point it to the main page with the final URL (status 200, no redirect).
- A main page points to itself. Google recommends it.
- Do not point a canonical link from a page in one language to a page in a different language.
- Use an absolute URL with `https://` and the host. Do not use a relative URL or a URL with `#`.
- Put the canonical link in the `<head>`. Google ignores it in the `<body>`.
- Do not use `noindex` to select a canonical. Do not block a copy in robots.txt to select a canonical: Google then cannot see the canonical link.

## Location pages and phone numbers

- Do not change the phone number on a location page to fix a mismatch with the Business Profile. The profile can use a call-tracking number. `seo-local` checks this with the user.
- Do not copy the text of one location page to another location page.

## Language

- Write all text in the language of the page and in the brand voice.
- Use the `spelling` of `brand-voice.md` (a BCP 47 code), for example `en-GB` for British English (colour, organise). If the field is empty, use the spelling of the live page.
- Use the form of address of `brand-voice.md` (`address`: `formal`, `informal` or `none`), for example "Sie" or "du" in German, "Ty" or "Pan/Pani" in Polish. If the field is empty, use the form of the live page.
