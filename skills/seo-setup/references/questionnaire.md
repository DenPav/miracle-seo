# Setup questionnaire

Ask these questions in one message. Some agent tools accept only 4 questions in one message. Then join questions 1 and 2, questions 3 and 4, and questions 6, 7, 8 and 9. Use simple words. Give an example answer for each question. Do not ask a question when `business.md` already has the answer.

1. **Website.** What is the address of the website? Example: `example.com`.
2. **Offers or topics.** What do you sell? Give the 3 to 5 most important products, services or categories. If you sell nothing (for example a blog), give your 3 to 5 main topics. If you have one app, give the main jobs that the app does for the user. If you sell many product lines (for example 20 APIs), give up to 10 main categories. A publisher can give up to 10 topics, or the main sections of the menu. If you sell products of other brands, name the main brands. Examples: "Running shoes, trail shoes, sports socks." "Saving money, side hustles, budget recipes." "Plan my gym programme, track my lifts." "E-bikes and parts. We sell Marin, SRAM and Shimano."
3. **Customers.** Who buys from you or reads your site? Example: "Private persons" or "IT managers in companies with 50 to 500 employees" or "People near our 3 shops in Berlin."
4. **Goal.** What must a visitor do on the site? Select one or more. Options: buy, book an appointment, call us, send a lead form, request a demo or a sales call. More options: sign up or start a trial, install an app, visit a location, subscribe, read articles (income from ads), click affiliate links.
5. **Markets.** In which countries and languages do you sell? Example: "Germany and Austria, in German." If you serve one town or region, write the country. The skills use the town for Google Maps and local results.
6. **Competitors.** Which 2 or 3 companies do you lose customers to? Name the most important one first. Their website addresses are sufficient. A company name is also sufficient. You can write "I do not know." Also name your own other websites and brands. Examples: country shops, old brand names, brands that you bought. We do not count them as competitors.
7. **Locations.** Do you have physical locations that customers visit, or do you go to the customers in a service area? If yes, how many? Do most sales come from the locations or from the website? Do the locations have their own website?
8. **Value.** What is the average value of one sale, booking or lead, in your currency? Example: "£55" or "650 UAH". If you have 2 goals with different values (for example a trial and a demo), give the value of the goal that brings most customers. An app can give the price of one month of the subscription, or "free". You can write "I do not know." The skills then use the cost-per-click as an estimate.
   A publisher answers 2 questions instead:
   - **Page RPM:** your earnings from ads for 1,000 page views. Use the page RPM, not the session RPM. Ad networks often show both. Example: "€12".
   - **Affiliate RPM:** your earnings from affiliate links for 1,000 page views. Example: "$20". If you do not know it, the skills use your page RPM and say so.
9. **Google Merchant Center** (only for a shop: product pages with prices). Do you send your products to Google Merchant Center (a product feed)? Answer "yes", "no" or "I do not know". The skills cannot see your Merchant Center account. Ask it only when the site sells products.

## After the answers

- Question 2: find the page of each offer or topic on the site (a category, service or hub page). Write its URL. Check that each page returns 200 and has no `noindex`. If it has, tell the user now.
- Question 2, broad business (API platform, marketplace, shop with many categories): also read the product folders of the sitemap or the main menu. Examples: `/apis/`, `/products/`, the top categories. Write the main categories to `offers`. Filter 4 uses them.
- Question 2, brands of other companies: if the shop sells products of other brands, read the brand pages of the site. Examples: the `product_brand` sitemap on WooCommerce, a brands page. For a publisher, read the affiliate partners from the links on the site and the answer. Show the list to the user to confirm. Write it to `partner_brands`.
  - Shopify: the brand of a product is its `vendor`. The brand pages are `/collections/vendors?q=<brand>`. Read the `vendor` values from `/products.json?limit=250&page=<n>`. Wait 10 seconds between pages. If a page returns 429, stop and use the product titles of the sitemap.
  - A shop with many brands (more than 20): write all brands to `partner_brands`. Do not ask the user to select some. Show the 20 brands with the most products and the total count. Ask the user to remove brands that it does not sell any more.
- Question 6: if the user gives only a name, find the domain with a web search. Show it to the user to confirm.
- Question 6, check each domain: request the home page. If it redirects to a different domain (the brand now belongs to a group), use the final domain and the path of the brand section. Example: `rotaready.com` redirects to `theaccessgroup.com/en-gb/our-brands/rotaready-evo/`. Write the domain and the `path`.
- Question 6, own other brands: a brand that the business bought or renamed still has searches for its name. Write the brand name and its domain to `own_other_sites` with `kind: old_brand` (or `sister_brand` for a brand that the owner still sells). Add the domain to `exclude_domains` of L3. `seo-keywords` treats its brand terms as own brand terms. `seo-competitors` does not show them as gaps. If the old domain still exists, send one HEAD request to its home page and to 2 main pages. If they do not redirect (301) to the matching pages of the site, tell the user. Without the redirects, the searches and the links of the old brand do not help the site (common practice). The site also needs a page that answers a search for the old brand name, for example an "about" section that names it.
- Question 6, a section of a big site: some competitors are one section of a large domain, for example Wirecutter (`nytimes.com/wirecutter/`). Write the domain and the `path` (`/wirecutter/`). The other skills then use only the rows of that section.
- Question 7: read the addresses from the contact page, the footer or the locations page. Show them to the user to confirm. Ask for the phone of a location only if the site does not show it. Do not ask for each location one by one.
- Question 7, own website: the locations can have their own website (for example the stores on `brand-stores.com`). Then write that domain to `own_other_sites` with `kind: location_site`. Add it to `exclude_domains` of L3. Do not write the locations to `locations`. Local work for them belongs to the project of that website.
- Question 7, service area: ask for the towns or the radius that the business serves. Write them in the body of `business.md`, section "Service area".
- Question 9: if the answer is "no" or "I do not know", tell the user this. With a product feed in Google Merchant Center, products can show at no cost (Google: free listings). They can show in Google Search, the Shopping tab, Google Images and Maps. Google does not guarantee that the products show. Search results do not need it. `seo-report` repeats this advice.
- Question 8: tell the user that search data are in USD. Reports show their currency next to USD.
- Question 8, publisher: write the page RPM to `rpm` and the affiliate RPM to `affiliate_rpm`, not to `average_order_value`. Ask for the affiliate RPM only when the site has affiliate links (`affiliate_click`). If the user does not know a value, leave it empty. The skills then use the defaults of "Value of one visit" in `methods.md` and say so. A publisher never uses the CPC as the value of one visit.

## Map the answers

| Answer | Field in `business.md` |
|---|---|
| 1 | `domain` |
| 2 | `offers` (for a publisher, the topics; for an app, the main jobs; for a broad business, the main categories) with the URL of the page; brands of other companies to `partner_brands` |
| 3 | body text, section "Customers"; also helps to set `business_types`. If `core/icp.md` exists, write one line with the names of its priority segments and a link to the file |
| 4 | `conversion_goals`: buy → `purchase`, book an appointment → `booking`, call us → `call`, lead form, demo or sales call → `lead`, sign up or trial → `signup`, install → `install`, visit → `visit`, subscribe → `subscribe`, read articles → `pageview`, affiliate links → `affiliate_click` |
| 5 | `markets` (check with recipe L1) |
| 6 | `competitors` with `source: user`, in the order that the user gives (`priority`); own other sites and own other brands go to `own_other_sites` (`brand`, `domain`, `kind`), and their domains to `exclude_domains` of L3 |
| 7 | `locations`: for each location `id` (slug of the name), `name`, `address`, `phone`, `page` (URL of the location page). `seo-local` adds `gbp_place_id`, `latitude` and `longitude`. See the local rule below. |
| 8 | `average_order_value`, or `rpm` and `affiliate_rpm` for a publisher, and `currency` (ISO code, for example GBP) |
| 9 | `merchant_center`: `yes`, `no` or `unknown` (only for `ecommerce`) |

## Business type rules

| Signal | Type |
|---|---|
| Product pages with prices and a cart | `ecommerce` |
| Sells to companies, demo or lead forms, pricing plans | `b2b_saas` |
| Physical locations or a service area, and most sales come from them | `local` |
| Links to Google Play or the App Store as the main goal | `app` |
| Most pages are articles; income from ads, affiliate links or subscriptions; no own products | `publisher` |
| Many sellers or many listings from other parties | `marketplace` |

A site can have more than one type. Example: a hardware store with 3 shops where most customers come to the shops is `ecommerce` and `local`.

### Local rule

- Add `local` only when most sales come from the locations or the service area (Miracle SEO rule).
- Locations with their own website (for example the stores on a separate domain) are not locations of this project. Do not add `local` for them. Write the domain to `own_other_sites` with `kind: location_site`.
- An online-first shop with some physical stores is not automatically `local`. Write its locations in `locations`, and write "online first" in the body. The `seo` skill then offers `seo-local` as an option for up to 5 locations.
- A business with more than 5 locations: ask the user to select up to 5 locations for the local work, for example the main stores. This is a Miracle SEO rule to limit the cost.

### Other rules

- A platform module is not a proof of a shop. Example: the technologies data can show "Wix eCommerce" for a clinic with no shop. Look for product pages with prices.
- App store links: on Framer, Webflow and other JavaScript site builders, the links can be only in the scripts. Look for the text "App Store", "Google Play" or "Download" on buttons. If you find no link, ask the user for the store links. Write them to `app_stores` in `business.md`: `store` (`app_store` or `google_play`), `url` and `app_id`.
- A publisher has no `offers` in the usual sense. Write the main topics in `offers`. All skills treat them as the offers.
