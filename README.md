# Miracle SEO

**Your AI agent becomes your SEO team, with real search data from start to end.**

Miracle SEO is a set of 12 skills for your AI agent. With them, your agent:

- 🧭 learns your business
- 🩺 checks your site
- 🔑 finds your keywords
- 🥊 studies your competitors
- 🗺️ makes a plan
- ✍️ writes the content
- 🛠️ fixes the site
- 📊 makes reports

You approve each change, and you can undo the changes in the log. Miracle SEO works in Claude Code, Codex, Cursor, Gemini CLI and more than 70 other agent tools.

## ✨ Why Miracle SEO is different

- **Real data, no guesses.** Each number comes from DataForSEO, the same search data that hundreds of SEO tools use.
- **The full cycle in one system.** Research, audit, competitors, plan, content, fixes and monitoring share one workspace. Each skill makes the next one better.
- **Safe changes on your live site.** WordPress, Shopify, Webflow, Wix and Framer. Nothing goes live before you approve it.
- **It sounds like you.** Drafts use the brand voice of your site.
- **It remembers.** The agent saves your choices and your business profile. It does not start from zero each time.
- **No cost surprises.** Before a large batch, the agent shows the cost and waits for your approval.

## 💬 What you can do

| Ask your agent | Skill | What you get |
|---|---|---|
| "Set up SEO for example.com" | `seo-setup` | A business profile, checked with real data: your markets, competitors, top pages, CMS and brand voice. All other skills use it. |
| "Do SEO for my site" | `seo` | The full cycle from one request, and your 5 most important actions. |
| "Find keywords for my shop" | `seo-keywords` | 150 keywords with volume, difficulty and intent, in groups. One group needs one page. You also see which of your pages compete for the same keyword. |
| "Audit my site" | `seo-audit` | The problems that stop Google, sorted by severity and value. You fix the most important problems first. |
| "Where do my competitors beat me?" | `seo-competitors` | The keywords and page types that bring visits to your competitors and not to you. Plus quick wins. |
| "What content should we write next?" | `seo-content-plan` | A ranked 3-month plan that fits your team. The first items are the ones where the work can add the most value. |
| "Write the next page from the plan" | `seo-write` | A draft in your brand voice that is ready for your review, with checked facts and internal links. |
| "Fix the missing meta descriptions" | `seo-fix` | Better titles, descriptions, headings, alt text and links on your live site. You approve each batch, and you can undo the logged changes. |
| "Build the new comparison page" | `seo-pages` | A new page in your CMS, with images, that looks like the rest of your site. |
| "Make an SEO report for my client" | `seo-report` | A report in your client's colors, ready to send. Plus a weekly check of your rankings and fixes. |
| "Check my backlinks" | `seo-links` | Up to 50 sites that can link to you, your risky links, and a redirect plan for broken links to your site. |
| "How do I rank in Google Maps?" | `seo-local` | A map of where you rank around each location, and what to fix in your Business Profile and reviews. |

Each skill works alone. Together they make one system that improves with each run.

## ⚙️ How it works

```
  You ask            The agent works                          You decide
 ─────────────      ───────────────────────────────────      ──────────────
 "Do SEO for   ──▶  setup ▶ keywords ▶ audit ▶ competitors ──▶  approve the
  my site"          ▶ content plan ▶ report                     plan and cost
                          │
                          ▼
                    write ▶ fix ▶ pages                  ──▶  approve each
                          │                                    batch and page
                          ▼
                    weekly monitoring                    ──▶  read the changes
```

All skills read and write one folder in your project: `.marketing/`. It keeps your business profile, keywords, plan, drafts and change log in plain Markdown and CSV files. You own all of it.

## 🚀 Quick start

1. Install the skills with one command (see [Install](#-install)).
2. Connect DataForSEO with a browser login (see [Connect DataForSEO](#-connect-dataforseo)). No account yet? [Make a DataForSEO account](https://try.dataforseo.com/4jn3oybe1hpb).
3. Open your agent tool in a project folder and write:

> Set up SEO for example.com

Then:

> Do SEO for my site

The agent shows the plan and the cost, and waits for your approval.

A full cycle is a large task. It can use more than 1 million tokens of your AI model and more than one session. The Google results check alone takes 35 to 45 minutes for 100 keywords. For a smaller start, ask for one skill, for example "Audit my site". See [Cost](#-cost).

## ✅ How Miracle SEO follows Google's guidance

The skills follow Google Search Central and the Google Business Profile guidelines. We checked them against Google's documentation changes of 2026 on 2026-12-31. Each SEO rule has a basis label:

- `google`: an official Google page says it.
- `practice`: common SEO practice. Google does not say it.
- `miracle`: a Miracle SEO choice, for example a score, a threshold or a default.

Click rates and AI Overview numbers come from 2 public studies of 2026, by DataForSEO and SE Ranking. Reports never show a `practice` or `miracle` rule, or a number of a study, as a Google rule. The sources are in [methods.md](skills/seo-report/references/_shared/methods.md) ("Basis of rules").

## 🌐 Part of the Miracle suite

Miracle SEO is the first part of the Miracle suite. Each part covers one direction of marketing. All parts share the same `.marketing/` workspace, so each new part makes the others better.

| Part | What it adds | Status |
|---|---|---|
| **Miracle SEO** | Research, audit, content and fixes for organic search | Available |
| [Miracle Core](https://github.com/DenPav/miracle-core) | Competitor profiles, ideal customer profile, jobs, positioning, market data and a brand style guide | Available |
| [Miracle GEO](https://github.com/DenPav/miracle-geo) | Visibility in AI answers: ChatGPT, Gemini, Perplexity, AI Overviews | Available |
| Miracle Paid Search | Google Ads and Microsoft Ads: keywords, campaign structure, bids, landing pages, Google Shopping | Planned |
| Miracle Paid Social | Meta and LinkedIn ads, video ad creation | Planned |
| Miracle Social | Social media, LinkedIn posts, creator and influencer work | Planned |
| Miracle Outbound | Cold outreach, email marketing, lead magnets | Planned |
| Miracle RevOps | CRM analysis, funnel and attribution | Planned |
| Miracle Apps | App store optimization for the App Store and Google Play | Planned |

Examples of how the parts help each other:
- Miracle Core writes your ideal customer profile. Miracle SEO then selects keywords and writes pages for the buyers that bring you money.
- Miracle SEO finds the link prospects. Miracle Outbound writes and sends the outreach.
- Miracle SEO finds the keywords with high cost-per-click that you rank for. Miracle Paid Search can stop paying for the same clicks.

---

# 🔧 Technical details

## 📋 What you need

1. An AI agent tool, for example Claude Code, Codex, Cursor, Gemini CLI or Antigravity CLI.
2. A DataForSEO account. [Make a DataForSEO account](https://try.dataforseo.com/4jn3oybe1hpb).
3. Optional: a connection to your CMS (WordPress, Shopify, Webflow, Wix or Framer). You need it only for changes on the site.
4. Optional: Google Search Console. It gives real click data.

You do not need to write code, edit configuration files with passwords or keep API keys in files.

## 📦 Install

### All agent tools (recommended)

You need Node.js. Open a terminal and run one command. Replace `<tool>` with `claude-code`, `codex`, `cursor`, `gemini-cli` or `antigravity-cli`:

```bash
npx skills add DenPav/miracle-seo -g -y -a <tool>
```

- `-g` installs the skills for all your projects.
- To install one skill only, add `--skill seo-audit`.

### Claude Code plugin

In Claude Code, type:

```
/plugin marketplace add DenPav/miracle-seo
/plugin install miracle-seo@miracle
```

### Other native installs

| Tool | Steps |
|---|---|
| Codex | Run `codex plugin marketplace add DenPav/miracle-seo`. Then type `/plugins` in Codex, or open the Plugins tab in the app, and install `miracle-seo`. |
| Cursor | Open the plugin settings. Import the GitHub address `https://github.com/DenPav/miracle-seo`. |
| Gemini CLI | Run `gemini extensions install https://github.com/DenPav/miracle-seo`. |

Notes:
- The manifest files for these tools follow the vendor documentation of 2026-12-03. They are not tested in each tool yet.
- The Cursor documentation now has the name "Grok Build". The plugin format is the same.
- Google replaced Gemini CLI with Antigravity CLI for free and Google One users on 2026-06-18. Use the `npx skills` command with `-a antigravity-cli`.

## 🔌 Connect DataForSEO

The skills use the hosted DataForSEO MCP server with a browser login. You do not paste a password or a key into the chat.

The steps for each agent tool are in [connect DataForSEO](skills/seo-setup/references/connect-dataforseo.md). The short form for Claude Code:

```bash
claude mcp add --transport http --scope user dataforseo https://mcp.dataforseo.com/v3/mcp
```

Then type `/mcp` in Claude Code and log in.

You can also run the DataForSEO MCP server yourself (package `dataforseo-mcp-server`, version 3). It has the same tools, so all skills work with it. The hosted server is the preferred option, because it needs no setup and no password in a settings file. The self-hosted steps are in the same guide.

## 💰 Cost

You pay DataForSEO for the data. The prices are on the DataForSEO site ([DataForSEO](https://try.dataforseo.com/4jn3oybe1hpb)). They can change, so the skills do not keep a price list.

- The agent reads the current prices and your balance from DataForSEO when it needs an estimate.
- Before a large batch, the agent shows the estimate and your balance. It waits for your approval. Examples of large batches: the Google results check of many keywords, the site crawl, the Google Maps grid, a group of backlink calls.
- One small call, for example one page check, needs no approval.
- There is no fixed spend limit. If you want a limit, set `spend.ask_above_usd` in `.marketing/preferences.md`. Then the agent asks before each run or batch with a larger estimate.

These steps cost the most:

- the Google results check (one task for each keyword)
- the site crawl (much more with JavaScript)
- the local search volume
- the Google Maps grid
- the backlink data

Your agent tool also uses tokens of its AI model. The large steps run in sub-agents. In the tests, the Google results check used approximately 6,000 to 16,000 tokens for each keyword (150 keywords: approximately 0.9 to 2.4 million tokens). The high end is for a local business, because each result also has the local pack. The Google Maps grid used approximately 4,000 to 15,000 tokens for each grid point (25 points for each keyword). The agent tells you before it starts a large batch. To use fewer tokens, ask for 100 keywords in place of 150.

## 🧪 Tested on

On 2026-12-04 we ran the full cycle on 7 live sites and one synthetic test set. We did not change any site. So the changes on a live site through a CMS connection are not tested yet. Start with a small batch.

| Site type | CMS | Market | Size |
|---|---|---|---|
| Large online shop, strong brand | Shopify | United States | approximately 2,000 URLs |
| Home-service company with 5 locations | WordPress | United States | approximately 280 URLs |
| B2B software with a second language | Webflow | Germany | approximately 540 URLs |
| Money-saving blog with ads and affiliate links | WordPress | United Kingdom | approximately 1,700 posts |
| Small app site | Framer | United Kingdom | 6 pages |
| Clinic with one location | Wix | United Kingdom | 10 pages |
| Shop and store chain in 3 languages | WooCommerce | Ukraine | approximately 13,000 URLs |
| Synthetic data: scripts, files, edge cases | — | — | — |

On 2026-12-04 and 2026-12-05 we ran a second round on 7 more live sites:

| Site type | CMS | Market |
|---|---|---|
| Cookware shop | Shopify | United States |
| Dental group with 3 offices | WordPress | United States |
| Travel blog with ads and affiliate links | WordPress | Spain |
| B2B software with comparison pages | WordPress (headless) | United States |
| Small studio with one location | Squarespace | Australia |
| Bike shop | WooCommerce | Poland |
| Large B2B data platform | WordPress | United States |

On 2026-12-05 and 2026-12-06 we ran a third round on 4 more live sites:

| Site type | CMS | Market |
|---|---|---|
| Vet clinic in a small town | WordPress | United States |
| Kitchen review site with ads and affiliate links | WordPress | United States |
| Delicatessen shop with 80 brands | Shopify | Germany |
| B2B software behind a proxy | Webflow | United Kingdom |

The tests found problems. Examples: national keywords for local businesses, too many plan items for small sites and English report text. Also money values that were too high, and product copies that filled a Shopify crawl. We fixed them in this version. The changes are in [CHANGELOG.md](CHANGELOG.md). Some results depend on the market and the site. Check the plan before you approve it.

## 🛡️ Safety

- **You approve each change.** The skills prepare changes in batches. Nothing goes live before you approve the batch.
- **Undo.** Each change goes into `.marketing/changes/log.jsonl` with the old value. You can undo a logged change or a full batch. Changes that you make by hand are not in the log.
- **No secrets in files.** You log in to DataForSEO and your CMS in your agent tool. The skills never ask for passwords or keys in the chat.
- **No made-up numbers.** The numbers come from API responses. The reports mark estimates as estimates.
- **No deletion.** The skills do not delete pages, products or images. They recommend redirects, but you make them.

## 🧩 What each CMS allows

The CMS decides what an agent can change. The skills give you a list of manual changes when the CMS has no method.

| Change | WordPress | Shopify | Webflow | Wix | Framer |
|---|---|---|---|---|---|
| SEO title and description | with Yoast, All in One SEO or SEOPress | yes | yes | yes | not documented |
| H1, text, links | manual list | yes | yes | blog and products | not documented |
| Image alt text | manual list | yes | yes | blog and products | not documented |
| Canonical | with Yoast, All in One SEO or SEOPress | manual (theme) | manual | yes | not documented |
| New pages | manual package | yes | CMS items | blog posts | yes |

Other CMSs get the audit, the plan, the drafts and a list of manual changes with general steps. Examples: Squarespace, Joomla or a site that a developer made. Squarespace has its own guide.

Details and sources are in the [CMS guides](skills/seo-fix/references/_shared/cms/). The table was checked on 2026-12-03.

## ⚠️ Limits

- The audit does not check structured data yet.
- Search data give money values in US dollars. Reports show your currency next to them, with a dated exchange rate and its source.
- The money values use average click rates. Your real click rates can be different, for example when Google shows an AI Overview.
- Page speed values are lab values from Lighthouse, not data from real users.
- Large data pulls run in batches. Some agent tools need more than one session for them. The skill tells you when.

## 🤝 For contributors

Read [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 License

MIT. See [LICENSE](LICENSE).
