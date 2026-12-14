# Page checklist

Check each item before you ask for approval. Show the result as a table with "yes" or "no". The `Basis` column tells where the rule comes from (see "Basis of rules" in `methods.md`).

| Check | Rule | Basis |
|---|---|---|
| Title | From the draft, 65 characters or fewer (Japanese, Chinese, Korean: 35 or fewer). Count the part that the CMS adds, for example the site name of a title format. The length is display guidance: Google cuts by screen width and has no limit. | practice |
| Meta description | From the draft, 140 to 160 characters (Japanese, Chinese, Korean: 80 to 120). Not a list of keywords. | practice |
| Slug | Short, lower case, not used by another page | google |
| One H1 | Yes | practice |
| Images | Each image has alt text, or is decorative with empty alt text. File names are short and descriptive. | google |
| Internal links | 3 to 6 links from the draft work | miracle |
| Call to action | Matches the conversion goal in `business.md` | practice |
| Mobile view | The preview looks correct on a narrow screen, with the same main content as on a large screen. No pop-up covers the main content. | google |
| Open checks | No `[CHECK]` mark is left in the text | miracle |
| Facts | No author, review, rating, test claim ("we tested"), price or address that does not come from `business.md`, the user or API data | google |
| Author and date (articles, guides, reviews) | The page shows a real author and a visible, labelled date ("Published" or "Last updated"). The date is the same as in the structured data. | google |
| Status | The page is a draft, unpublished, disabled or protected with a password. A page that is only not in the menu (for example Squarespace **Not linked**) is public. | miracle |
| Structured data (all pages) | The type is in Google's search gallery. No `FAQPage` or `HowTo` for rich results. The values match the visible text. The Rich Results Test shows no errors. No `aggregateRating` or `review` about the business in its own `LocalBusiness` or `Organization` markup. | google |
| Location data (location pages) | The page shows the name, address, phone and opening hours of the location, the same as the Business Profile, and a map. A town without an office shows the nearest office and no made-up address. | practice |
| Structured data (location pages) | A page of an office: `LocalBusiness` or the most specific subtype, with the same name, address and phone as the profile. A service-area town page: no `LocalBusiness` with an address in the town. It links to the page of the nearest office. | google + practice |
| Unique text (location pages) | The text is not the text of another location page with only the city name changed. The page has real local content. | google |
| Unique value (template pages) | The page has facts, data or images that the other pages of the same template do not have. It is not the same text with only the town, product or keyword changed. | google |
| Home page | `WebSite` markup with the site name, so that Google shows the correct site name | google |
| Products (Shopify category) | The collection has products, and it is not empty | miracle |
