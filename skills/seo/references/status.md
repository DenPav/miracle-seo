# Status

## Status table

The "Old after" periods are Miracle SEO rules. They are not Google rules.

| Step | Skill | Done when | Old after |
|---|---|---|---|
| Setup | `seo-setup` | `context/business.md` and `context/brand-voice.md` exist | 180 days, or when the user changes the offers or markets |
| Keywords | `seo-keywords` | `seo/keyword-map.csv` exists | 30 days |
| Audit | `seo-audit` | `seo/issues.csv` has rows with `source: seo-audit`, or a `reports/*-audit.md` file exists. A clean audit writes only the report. | 30 days, or after a published batch of fixes |
| Competitors | `seo-competitors` | `seo/gaps.csv` exists | 60 days |
| Content plan | `seo-content-plan` | `seo/content-plan.csv` exists | 30 days, or after the inputs change |
| Report | `seo-report` | a `reports/*-seo-report.html` file exists | after each other step |
| Links | `seo-links` | `seo/backlinks.csv` exists | 90 days |
| Local | `seo-local` | `seo/local-grid.csv` exists | 30 days |

Find the date of the last run in `research-log.jsonl` (the last line with the skill name), or in the `fetched_at`, `found_at` or `updated` fields.

A step is done when its "Done when" condition is true and it is not old. Do not run a done step again in the next cycle. Example: do not start a new crawl each week. Start it after 30 days, after a published batch of fixes, or when the user asks.

Also show:
- Open issues by severity.
- Plan items by status.
- Changes by status in `changes/log.jsonl`.

## Install a missing skill

All skills are in the repository `DenPav/miracle-seo`. Examples:

```bash
npx skills add DenPav/miracle-seo --skill seo-audit
```

```bash
npx skills add DenPav/miracle-seo
```

The second command installs all skills.
