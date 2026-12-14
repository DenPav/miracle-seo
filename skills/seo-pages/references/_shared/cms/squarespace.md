<!-- Generated from shared/cms/squarespace.md of the Miracle project. Do not edit this copy. -->

# CMS guide: Squarespace

Checked against the Squarespace Help Center (support.squarespace.com) on 2026-12-05. The steps are for version 7.1. Version 7.0 uses some other panel names.

## What the agent can change

This guide knows no write method for Squarespace pages, SEO fields or alt text. All changes are manual. Use preview mode: read the `before` values from the live page and give the user the manual changes list.

## Find a Squarespace site

- The HTML has `static1.squarespace.com` and the comment `This is Squarespace.`
- The `server` header is `Squarespace`. Recipe O6 shows it in `server`, and the crawl summary in `domain_info.server`.
- `meta.generator` is often empty.

## Title format: count the full title

Squarespace makes the title tag from a format, not from the SEO title alone.

- The **Pages** format applies to all pages except the home page and collection items. The default adds the site title: `%p — %s`.
- `%p` is the SEO title of the page, or the page title when the SEO title is empty. `%s` is the site title. `%i` is the title of a collection item, for example a blog post or a product.
- The format applies also to pages that have their own SEO title.
- The home page has its own format (tab **Home**), and collection items have the tab **Items**.

So, before you write a new SEO title:
1. Read the `<title>` of the live page.
2. Find the part that the format adds, for example ` — Studio Name` (16 characters).
3. Subtract it from the title length in the field rules of `seo-fix`. Example: length 65, suffix 16, so the SEO title is 49 characters or fewer. The title length is a display guide (common practice), not a Google limit.
4. If many titles are too long because of the suffix, recommend a shorter format to the user, for example `%p` alone or `%p | <short brand>`. Do not change the format without approval: it changes all pages.

## Manual changes (version 7.1)

| Change | Steps |
|---|---|
| SEO title and SEO description of a page | **Pages** panel. Point to the page and click the gear icon (page settings). Tab **SEO**: fields **SEO Title** and **SEO Description**. Click **Save**. |
| SEO title and description of a blog post | **Pages** panel. Click the blog page. Point to the post and click **Edit**. Click the gear icon at the top right. Tab **SEO**. Click **Save**. |
| SEO title and description of a product | **Pages** panel. Click the store page. Double-click the product. Tab **SEO**. Click **Save**. |
| Home page title and site description | **SEO/AI Visibility** panel, **SEO Settings**, area **Search Appearance**, tab **Home**. Fields **SEO Title Format** and **SEO site description**. The home page has no SEO title field in its page settings. |
| Title format of pages and items | Same panel, area **Search Appearance**, tab **Pages** or **Items**, field **SEO Title Format**. Click **Save**. |
| Alt text of an image block | Edit the page. Click the image block, then the pencil icon. Tab **Content**, field **Image alt text**. It saves automatically. |
| Alt text of a product image | Store page. Point to the product image, click **...**, then **Edit metadata**. Field **Alt text** (200 characters or fewer). Click **Apply**, then **Save**. An empty field uses the product name. |
| Alt text of gallery images | A gallery section uses the **Image description** as alt text. A gallery block uses the **Image title**. |
| Alt text of a blog post thumbnail | The post title is the alt text. There is no separate field. |
| H1 and body text | Edit the page. Click the text block. Select the text and set the heading style in the text toolbar (Heading 1 to Heading 4). The Help Center pages that we read do not give the toolbar names. Tell the user to check them. |
| Internal links | Edit the page. Select the text in a text block. Add or change the link in the text toolbar. |
| 301 redirect | **Developer tools** panel, **URL mappings**. Add one line for each redirect: `/old-url -> /new-url 301`. Click **Save**. |
| New page from a model page | **Pages** panel. Gear icon of the model page. Scroll down and click **Duplicate Page**, then **Confirm**. The copy goes to **Not linked**, and its slug gets a number, for example `/about-1`. Change the slug. |

## Rules for redirects

- Redirect to the page with the same content. See the rules for all systems in `other.md`.

- Write only the path, not the domain. The arrow is `->` with no space in it.
- The source page must be deleted, disabled or have a new URL. Else the redirect does not work.
- Most redirects cannot use `?`, `&` or `#`. A redirect cannot start at `/`, and it cannot redirect image or file URLs.
- The field accepts only correct lines. A wrong line stops the save.

## Redirects, canonical links and structured data

Follow "Rules for redirects, canonical links and structured data in all systems" in `other.md`.

## Draft before publish

Squarespace has no draft for a change to a live page. A change in page settings is live when the user saves it.

- A page in **Not linked** is not in the menu, but visitors and search engines can still open it.
- To keep a new page hidden until approval, the user can disable the page or add a page password. A disabled page is hidden from visitors and search engines.
- Make the page live only after approval.

## Undo

Squarespace keeps no history of the SEO fields. The `before` value in the change log is the only record. Write it back by hand.

## Risks

- In a test on 2026-12-04, a site in Australia with Australian spelling had `<html lang="en-US">`. Do not use `<html lang>` alone to find the spelling of a site.
- SEO descriptions have a hard limit of 400 characters. SEO titles, page titles and navigation titles have a limit of 100 characters.
- The navigation title is the menu text. It is different from the SEO title and the page title.
