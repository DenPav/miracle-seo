<!-- Generated from shared/profiles/b2b-saas.md of the Miracle project. Do not edit this copy. -->

# Profile: B2B and SaaS

Use this profile when `business_types` has `b2b_saas`.

## Pages that bring the most value

1. Feature and use-case landing pages. They match "software for" and "tool for" keywords.
2. Comparison and alternative pages ("A vs B", "A alternatives"; in German "A Alternative", "A Vergleich"; in French "alternative à A"). These keywords have high intent but low volume (common practice), so the value formula does not show their worth. Check the top 10 of each comparison keyword. If most results are lists ("best A alternatives"), make a fair list with the own product in it. Add a table, prices with a date, and a section "when A is still the better choice". A landing page about one vendor then has the wrong intent.
3. Integration pages ("A + B integration", "<partner> <offer>").
4. Templates and free tools. They get links and sign-ups.
5. Guides for the problems that the product solves.

## Priorities

- A lead, a demo request or a sign-up is worth more than a visit. Rank pages near the conversion first (Miracle SEO rule). The demo, contact and sign-up pages are priority pages.
- Long sales cycles: guides help with first contact. Comparison pages help near the decision.
- Use the ICP in `context/icp.md` if it exists. Write for the job title of the buyer.

## Typical risks

- Many thin feature pages with the same text. Each page needs its own useful content.
- A blog with many posts that get no traffic. Improve or merge them first. Remove a post only when it is not useful and you cannot save it.
- Partner and integration domains look like competitors in the data. They are not.
- Large groups of pages from one template: templates, integrations, comparison pages, glossary pages. Judge their quality as a group (common practice): sample pages of each group, and look for the same layout with little own text. An improvement of the group (for example the 30 templates with the most searches) can bring more than many single updates.
- Sign-ups often happen on an app subdomain. Without Search Console, the owner cannot see which pages bring visitors who sign up. If `own_data` has no `gsc`, recommend to connect it (see Step 6 of `seo-setup`).

## What this profile changes in each skill

| Skill | Change |
|---|---|
| `seo-setup` | Remove integration partners, review platforms and law or government sites from the competitors. Exception: for review, testimonial or survey software, ask the user if review platforms (trustpilot.com, g2.com) are competitors. A competitor that a group bought can redirect to a section of the group's domain: write the domain and its `path`. |
| `seo-keywords` | Give the software directories and the dictionaries to `--other-type-domains` of `cluster.mjs`. Check that the main category term of each offer ("<category> software") is in the list. Get the comparison terms of each competitor and of the site's own comparison pages, and the integration terms of the site's integration pages (one L10 call). Comparison and integration terms always stay in the 150, up to their quotas. Keep integration terms when the site has an integration page. "X vs Y" with 2 common nouns is not a comparison term. An API or platform business keeps platform terms ("google maps api") and uses its product categories for filter 4. |
| `seo-competitors` | Use the comparison and tool signals in the market language to find page-type gaps. Use the main-host filter: log-in and app subdomains are not page types. Look for comparison pages of all confirmed competitors. |
| `seo-audit` | The main conversion page (demo, trial, contact) is a priority page. |
| `seo-content-plan` | Comparison and integration items get a higher priority (Miracle SEO rule). Each month of the plan has at least one comparison item when such candidates exist. |
| `seo-write`, `seo-pages` | Comparison pages are fair and correct about the other product. Check each claim. |
