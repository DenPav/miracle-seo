# Issue rows

Write all rows to `seo/issues.csv`. The columns are in the workspace contract.

## Site check row

| Column | Value |
|---|---|
| `issue_id` | `<check>-site`, for example `test_https_redirect-site` |
| `severity`, `category`, `fix` | from `checks.md` |
| `url` | the home page |
| `evidence` | the API field and its value, for example `domain_info.checks.test_https_redirect = false` |
| `est_value` | empty |

## Page check summary row

| Column | Value |
|---|---|
| `issue_id` | `<check>-all`, for example `no_description-all` |
| `severity`, `category`, `fix` | from `checks.md` |
| `url` | empty |
| `evidence` | `<count> of <total_pages> pages. Examples: <url1> | <url2> | <url3>` |
| `est_value` | empty. For a template row that is true on priority pages (rule 3 in `checks.md`): the sum of the values of these priority pages × the severity weight. |

## Priority page row

Write one row for each problem on a priority page.

| Column | Value |
|---|---|
| `issue_id` | `<check>-<url-slug>`. The slug is the URL path in lower case, with `/` changed to `-`. Use `home` for the home page. |
| `severity` | from `checks.md`, raised one level for a priority page |
| `url` | the page |
| `evidence` | the API field and its value, for example `checks.no_h1_tag = true` or `lab (Lighthouse) LCP = 5,230 ms` |
| `est_value` | the page value × the severity weight |

Severity weight: blocker 1.0, high 0.3, medium 0.1, low 0.03 (Miracle SEO rule). The result is an estimate for sorting only.

## All rows

- `status`: `open` for a new row.
- `source`: `seo-audit`.
- `found_at`: the date of the crawl.
- If a row with the same `issue_id` exists, update `evidence` and `found_at`. Do not add a second row.
- If the value model is newer than the row (see the changelog), calculate `est_value` of all open rows again. Else old and new values stand next to each other.
- If a row from an earlier audit does not appear in the new crawl, set its `status` to `verified`.

## Owner of an issue

Each issue has one owner skill, so that one change is not made two times (Miracle SEO rule):

| Issue | Owner |
|---|---|
| A field fix: title, meta description, H1 heading, image alt text, internal link, canonical link. These are the checks in the first table of the allowed changes of `seo-fix`. | `seo-fix` |
| A fix that needs new or rewritten page text: `low_character_count`, `duplicate_content` after the O8 check, `page_group_quality-*`, `conflicting_claims-*`, cannibalization, local `unique_text` and `page_exists` | `seo-content-plan` (an `update` or `new` item) |
| Server, template, speed, platform and structured data problems | the recommendations list of `seo-fix` |

Exception: if the plan already has an `update` item for the same page, the field fix joins that item. `seo-content-plan` writes the `issue_id` in `source_id` of the item and sets the issue to `planned`. `seo-write` applies the fix in the draft. `seo-fix` does not take an issue whose `issue_id` is in `source_id` of a plan item that is not `rejected`.

## Sort

Sort by severity (blocker, high, medium, low). In each severity, put the severe rows of `checks.md` first. Then sort by `est_value`, highest first. A row with an empty `est_value` comes after the rows with a value, except a severe row.
