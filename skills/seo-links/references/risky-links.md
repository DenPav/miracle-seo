# Risky links

## Get the domains

B2 gives up to 100 rows. If `total_count` is more than 100, send B2 again with `"offset": 100` one time. If more domains are left, write in the report how many were not checked.

## Rules

The spam score threshold 60 in recipe B2 is a Miracle SEO rule for the first filter. It is not a DataForSEO or Google rule.

`toxic` is a Miracle SEO label for this report (common practice). It is not a Google term. Google's systems ignore most spam links, and a `toxic` domain does not always harm the site.

Mark a domain `toxic` only if its spam score is 60 or more and one more sign is true (Miracle SEO rule):
- It sends 50 or more backlinks to the site from few pages, for example site-wide footer links.
- Its name or pages are about a topic that spam networks use, and not about the topic of the site. Examples: casino, betting, adult, pharmacy, loans and crypto offers. A domain that is only about a different industry is not enough. Most spam domains are not about the topic of a B2B site.
- It is one of 5 or more linking domains with the same name pattern, for example `links-r1.xyz`, `links-r2.xyz`. At least 5 of them have `first_seen` dates within 3 months. Then mark all domains of the pattern, also the ones with older dates. Recipe B2 does not give the IP address of a domain, so do not use an IP rule.

Do not mark these domains `toxic`:
- Large known sites, known business directories and social networks. Link directories made for SEO (for example names with "rankdirectory" or "linkdirectory") are not business directories. They can be toxic.
- Domains that the user knows, for example partners, suppliers or the user's own other sites.

## Write

One row for each toxic domain in `seo/backlinks.csv`:
- `type: toxic`
- `links_to: self`
- `domain_rank`: the `rank` from B2; empty if the row has no `rank`
- `spam_score`: the `backlinks_spam_score` from B2
- `note`: the sign that made it toxic, for example "site-wide footer links" or "name pattern links-r*.xyz"

## Disavow draft

Write the draft only when the user said "yes" to one of the 2 questions in step 3 of the skill. The questions are about a manual action for unnatural links, and about links that the site or an agency bought or exchanged. Google says: use the disavow tool only for many spam or artificial links. These links must cause a manual action, or will likely cause one.

Google's format has one entry on each line. Use domain entries:

```
# Disavow draft made by seo-links on YYYY-MM-DD. Check before upload.
domain:spam-example.com
```

Add a note in the report:
- Google says that most sites do not need a disavow file. Google's systems ignore most spam links that the site did not make.
- First, ask the sites to remove the links. Use the disavow file only for the links that you cannot remove.
- The disavow tool works only with a URL-prefix property in Search Console. It does not support Domain properties.
- A new file replaces the old file of the property. Add the old entries that must stay.
- A wrong disavow file can remove the value of good links.
