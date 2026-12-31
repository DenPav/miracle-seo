---
name: seo-pages
description: Use to build a new page in the CMS from an approved draft, or a page type the site does not have yet - for example comparison, location or calculator pages. Asks once how to build (reuse the site's blocks, make new blocks, or make a reusable page template) and how to make images (AI images in the site style, a designer brief, or a motion graphic from your image), then remembers the choices. Saves as a draft for approval. Run seo-write first for the text.
metadata:
  version: 0.5.0
  suite: miracle
---

# SEO pages

## Purpose

This skill creates new pages in the CMS. It uses the site's own design, so the new page looks like the rest of the site. It can also make a reusable template for a page type, so the next pages of that type need only new text and images. Each page stays a draft until the user approves it.

## Before you start

1. Read `.marketing/context/business.md`, `context/brand-voice.md` and `preferences.md`.
2. Find the item: an item with `action: new` and `status: approved` in `seo/content-plan.csv`, with a draft in `seo/drafts/`. If the draft does not exist, or its status is not `approved`, stop. Tell the user to run `seo-write` first, or to approve the draft.
3. Request the planned URL (the slug of the draft) without following redirects. If it returns 200, the page exists. Stop. Tell the user that this is an update for `seo-fix`, not a new page. A 404 is the correct result for a new page.
4. Read the CMS guide for the `cms` value in [CMS guides](references/_shared/cms/). If no guide has this name (for example `custom`, `other` or `unknown`), read `other.md`. Some CMSs have no method to create a page. Example: WordPress without a plugin that adds an edit ability. Then make a page package: the text, the block plan, the images and the steps. The user builds the page in the CMS. You do not need a connection for a page package. Write it to `seo/page-packages/<item_id>.md` with [the page package template](templates/page-package.md). Sometimes only a platform provider can add pages ("managed site builder" in the body of `business.md`). Then write the package for the support of the provider (see "Managed platforms" in `other.md`).
5. If the guide has a create method and `cms_connected` is `false`, help the user to connect. Stop until it works, or make a page package if the user prefers.

## Procedure

### Step 1. Find what the site already has

1. List the page templates, layouts, blocks, patterns or sections that the CMS has. See the CMS guide. Use the words of the CMS and of the page builder. See "Words of each CMS" in [build methods](references/build-methods.md).
2. Find an existing page of the same page type. If one exists, it is the model for the new page.
3. Read the site style: colors, fonts, spacing and buttons. If `core/style.md` exists, use it as [brand style](references/_shared/core/style-use.md) tells you. If it does not exist, offer it one time with the rules there. Without it, use `reports.style` in `preferences.md`, then the live site.

### Step 2. Select the build method

Read `pages.build_method` in `preferences.md`. If it is `ask`, ask the user one time with the options in [build methods](references/build-methods.md):

1. **Reuse blocks**: build the page from the blocks and sections that the site already has.
2. **New blocks**: make new blocks in the site style for the parts that are missing.
3. **Page template**: make a reusable template for this page type. Later pages of this type use it with new text and images.

Save the answer. The user can save one answer for all page types or one answer for each page type. Do not ask again when an answer exists.

### Step 3. Select the image method

Read `images.method` in `preferences.md`. If it is `ask`, ask the user one time with the options in [image methods](references/image-methods.md):

1. **AI images** in the site style, with the image tool that the user connected.
2. **Designer brief**: a short brief for each image, for a human designer.
3. **Motion graphic**: the user gives an image, and the agent makes a short animation or GIF in the site style.
4. **Own images**: images from the user, for example app screenshots. Or images in the media library of the CMS, for example product photos.

Recommend "own images" for product and category pages of a shop and for app pages. Save the answer and the tool name.

### Step 4. Build the page as a draft

1. Map the sections of the draft to blocks. See [build methods](references/build-methods.md).
2. Make the images with the selected method. Write the alt text from the draft.
3. Create the page in the CMS as a draft or unpublished page. Use the title, slug and meta description from the draft front matter.
   - Shopify: for `page_type: category`, create a collection, not a page. A Shopify page cannot list products. See the CMS guide.
   - For `page_type: location`, add the address, the phone, the opening hours and a map of the location. Use the data of `locations` in `business.md`.
   - For a town without an office (a service-area town), show the nearest office: name, address, phone and distance. Say that this office serves the town. Do not make up an address in the town. Do not add `LocalBusiness` markup with an address in the town.
   - Doorway guard: make a location page or a service + town page only if it has real local content. Examples: the local team, work done in the town, local prices or travel times, reviews from the town, local rules. If the page has only the town name and the general service text, do not make it. List the town on one "areas we serve" page instead. Google calls many near-identical town pages doorway abuse.
   - Do not make many pages in bulk with AI text. Each page needs its own useful content. Google calls pages that are made mainly to rank scaled content abuse.
   - Use structured data only with the rules in [page checklist](references/page-checklist.md). Never add reviews, ratings, prices or authors that the draft does not have from the user or `business.md`.
4. Add the internal links of the draft. Add a link to the new page from 1 to 3 related pages. These links are changes for `seo-fix` with approval.
5. Write the page to `changes/log.jsonl` with `field: page`, an empty `before`, and `status: drafted`.

### Step 5. Ask for approval

1. Give the user the preview link of the draft, if the CMS has one.
2. Show the checklist in [page checklist](references/page-checklist.md) with the result of each check.
3. Ask: "Publish, change, or keep as draft?" Wait for the answer.

### Step 6. Publish

1. After a clear approval, publish the page. Follow the CMS guide.
2. Read the page again on the live site. Set `status: published` in the log and in `content-plan.csv`.
3. If the user made a page template, write its name in `preferences.md` under `pages.templates`.

To undo, set the page back to draft or unpublished. Do not delete it.

## Output

| File or place | Content |
|---|---|
| The CMS | The new page as a draft, then published after approval |
| `.marketing/changes/log.jsonl` | The page creation and each link change |
| `.marketing/seo/content-plan.csv` | Status of the item |
| `.marketing/preferences.md` | Build method, image method and templates |
| `.marketing/seo/image-briefs/<item_id>.md` | Designer briefs, if that method is selected |
| `.marketing/seo/page-packages/<item_id>.md` | Page package, when the CMS has no create method or no connection |

## Rules

- Publish only after a clear approval of this page in this session.
- Use the site's own fonts and colors. Do not add scripts or styles from other servers.
- Shopify: make template changes only on an unpublished copy of the theme.
- Do not use images from other sites. Use only images from the user, from the image tool, or from the site's media library.
- Do not make AI images of real products, real people or real places. Use own images for them.
- Do not make a page from a template that differs from other pages only by a town, a product or a keyword.
- Do not delete pages, blocks or images.

## Related skills

- `seo-write`: writes the text and the front matter.
- `seo-content-plan`: marks page types without a layout.
- `seo-fix`: adds the links from other pages.
