<!-- Generated from shared/profiles/publisher.md of the Miracle project. Do not edit this copy. -->

# Profile: publisher

Use this profile when `business_types` has `publisher`.

## Pages that bring the most value

1. Topic hub pages that link to all articles of a topic (for example a destination section of a travel blog). Do not prune or merge them.
2. Articles that answer one clear question or cover one clear topic.
3. Updated evergreen articles with high traffic.
4. Reviews and deal pages about brands that the readers search for.

## Priorities

- The `offers` of a publisher are its main topics.
- Income comes from page views and affiliate clicks, not from sales. The search value never uses the CPC. One visit is worth the page RPM ÷ 1,000 (`rpm` in `business.md`: ad earnings for 1,000 page views). Commercial and transactional keywords also add the affiliate RPM ÷ 1,000 (`affiliate_rpm`: affiliate earnings for 1,000 page views; the default is `rpm`). The value cap and the decay values use the same scale. See "Estimated search value" in `methods.md`.
- Affiliate pages (reviews, coupons, "best ... for" pages) bring most of the affiliate income. Keep their keywords.
- Brand names of shops, products and services are the content of many articles. Keep these keywords. Remove only the brand names of rival publishers.
- Update old articles with traffic before you write new ones (Miracle SEO rule). Change the visible date and `dateModified` only after a significant update.
- Merge articles about the same topic and the same intent (common practice). A review, a coupon page and a guide about one brand have different intents. Thin articles (not hubs, categories or the home page) that get no traffic and have no links are prune candidates (Miracle SEO signal). Improve or merge them first. Remove an article only when it is not useful and you cannot save it. A removed article with no equivalent page returns 404 or 410. Do not redirect it to the home page.
- Readers search questions ("what to see in <place>"), not only names. A one-word place or entity name with very high volume is rarely winnable for a blog.
- Show the author, the date and the sources on each article (Google: clear bylines and dates help readers). Use only real authors. Do not invent an author or credentials.
- Internal links from hub pages to articles, and between related articles, are important (Google: links help Google find pages and understand them).

- Google Discover: use one large image for each article (1,200 pixels wide or more, 16:9, not the logo) and `max-image-preview:large`. Do not use titles that hide or exaggerate the content (Google).
- Many informational results have an AI Overview. Prefer topics where the site has own tests, data or photos. Do not expect fewer AI Overviews for commercial topics: look at `serp_features`. In a test on 2026-12-31, a kitchen review site had them on 9 of 10 commercial keywords.

## Typical risks

- Many short articles about the same topic that compete with each other.
- Old articles with wrong data.
- Pages that change by design (for example "offers this week") look like pages that lose traffic.
- Ads make the pages slow. Recommend lazy loading of ads below the fold. Do not recommend to remove the ads (common practice).
- Coupon, deal or "best" sections that a third party writes mainly to use the ranking of the site. Google's spam policies call this site reputation abuse, and such pages can get a manual action. A deals section with a partner is acceptable when the site's own editors control it. It must also be part of the site navigation and fit the topics of the site. Deal pages must add own information, not only copy merchant text.
- Scripts of ad networks that change the back button. Google's spam policies forbid it (`back_button_hijack-site` in `seo-audit`).
- Affiliate links get `rel="sponsored"` (common practice; Google asks for `sponsored` on paid links and ads).

## What this profile changes in each skill

| Skill | Change |
|---|---|
| `seo-setup` | Question 2: up to 10 main topics or menu sections. Question 4: read articles, click affiliate links. Question 8: page RPM (`rpm`) and affiliate RPM (`affiliate_rpm`). Media sites are competitors. A competitor can be one section of a large media domain (Wirecutter of `nytimes.com`): write the `path`. Affiliate partners go to `partner_brands`, not to competitors. |
| `seo-keywords` | Keep brands that the site writes about (filter 3, `partner_brands`). Keep "<product> <rival publisher>" searches ("... consumer reports") when the site ranks for them. The value uses the RPM. Up to 50 of the 150 keywords come from the seed terms. Competitors with many topics need `like` filters for the topics, or their section `path`. Find groups of posts about the same topic and intent. |
| `seo-competitors` | Use the page types `review`, `deals` and `news`. Media sites and blogs are competitors. Filter a section competitor by its `path`. |
| `seo-audit` | A site with more than 1,000 posts needs a larger crawl, or a crawl of the newest posts. |
| `seo-content-plan` | Make `merge` items for groups of posts about the same topic, and `prune` items for thin posts without traffic (improve or merge first). Update items come first (Miracle SEO rule). |
| `seo-write` | Use the spelling of `brand-voice.md` (for example British English). |
| `seo-links` | Media sites about the same topics are competitors, also for the backlink gap. |
