# Fact check

## What to check

Check each:
- number, percentage, price or date
- name of a person, company, product or law
- claim about a cause or an effect, for example "X makes Y faster"
- claim that something is the best, the first or the only one
- the title, the meta description, the alt texts and the values for the structured data. Google asks for a review of these too, because they can appear in the search results.
- each author, credential, review, rating or claim of own testing. These come only from `business.md` or the user. Never find or invent them.

Do not check general knowledge that is not in doubt.

## How to check

1. Use the web search tool of your agent tool.
2. Prefer primary sources: official sites, documentation, laws, studies, the business's own data.
3. Do not use a page of the same type as the draft as the only source. Example: another blog post that repeats the claim.
4. If the source is older than 2 years and the fact can change, look for a newer one (Miracle SEO rule).

## Write the result

- Add the source list at the end of the draft: `[1] Title, publisher, URL, date`.
- Put the source number after the claim: `... in 2025 [1].`
- If you cannot find a source, keep the claim and add `[CHECK: what to confirm]`. Or remove the claim if it is not necessary.
- Business facts (prices, delivery times, guarantees) come only from `business.md`, the user, or the user's own site pages with the URL as the source. Else mark them with `[CHECK]`.
- Two pages of the site, or a page and `business.md`, can give different values for one business fact. Examples: origin, founding year, hours or "24/7", phone, price, plan limit, guarantee. Do not select one value.
  - Mark it `[CHECK: <value 1> on <URL 1>, <value 2> on <URL 2>]`.
  - Write one row `conflicting_claims-<fact-slug>` in `seo/issues.csv` (`category: content`, `source: seo-write`). Skip this if `seo-audit` already wrote it.
  - Severity: `high` for origin, health, safety, legal, price or hours facts, else `medium` (Miracle SEO rule). The audit uses the same rule.

## Limit

If your agent tool has no web search, mark all claims with `[CHECK]` and tell the user.
