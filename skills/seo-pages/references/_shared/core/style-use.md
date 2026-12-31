<!-- Generated from shared/core/style-use.md of the Miracle project. Do not edit this copy. -->

# Use the brand style

The Miracle Core skill `miracle-core-style` writes the brand style: colors, fonts, logos and landing page blocks. It is optional. This file tells a skill that builds pages how to offer it and how to use it.

## Offer it one time

Do this before the first new page, and only when all these points are true:
- `.marketing/core/style.md` does not exist.
- `core.style_guide` in `preferences.md` is `ask` or missing.

Ask in one message, together with the other questions of the skill if possible: "Do you want a short brand style guide first? It saves your colors, fonts, logo and page blocks, so all new pages match. You can skip it, or build the pages yourself."

| Answer | Do this |
|---|---|
| Yes | Run `miracle-core-style`. If it is not installed, tell the user that it is part of Miracle Core (`npx skills add DenPav/miracle-core --skill miracle-core-style`). Then continue without it, or wait, as the user prefers |
| No | Write `core.style_guide: no` to `preferences.md`. Continue as before. Do not offer it again |
| The user builds the pages | Write `core.style_guide: no`. Give the user the text and the plan of the page. Do not build the page |

## Use it

1. Read `core/style.md`. The main items are `colors_status`, `fonts_status` and `logo_status`. Use a `draft` value with one line of warning. Do not use an `outdated` value.
2. Select the source of each section of the page in this sequence:
   1. The CMS block in `core/style/blocks.csv` with `fit: yes`. The new page then looks like the rest of the site.
   2. The HTML block in `core/style/blocks/`, when the CMS accepts HTML and CSS. Add `tokens.css` one time to the page.
   3. A CMS block with `fit: partly`. Tell the user what is different.
3. The theme makes some pages, for example a shop category. It gives the header, the H1, the product list and the footer. Do not add the blocks `header`, `hero` or `footer` there. A page has one H1.
4. A page without a CMS: use the values of `tokens.json`, and the logo file in `core/style/assets/`.
5. Follow the rules in the body of `style.md`, also for images.
6. Replace each `[NEEDED: ...]`. A page with this mark is not ready.
7. The page must not load a font from another server without the user's yes. If the site already loads the brand font, use the same method as the site.

`core/style/` belongs to `miracle-core-style`. Do not change its files. If the style on the live site is different now, tell the user in one line and name the skill.

## Where the HTML goes

| System | HTML block | What to know |
|---|---|---|
| WordPress | The block **Custom HTML** | In block themes, the CSS goes to **Styles**, **Additional CSS**. The CSS goes away when the theme changes. A user without the right `unfiltered_html` loses parts of the code (documentation, read on 2026-12-31) |
| Wix | **Embed HTML** | It is an iframe (documentation, read on 2026-12-31). The CSS of the site does not reach it, and its links and forms work only inside the frame. Prefer the sections of Wix |
| Squarespace | **Code** block | Select the mode HTML, and put the CSS in `<style>` tags. Scripts and iframes need a plan that permits them (documentation, read on 2026-12-31) |
| Shopify, Webflow, Framer, other systems | See the CMS guide | We did not confirm the names and the limits. Look in the editor of the user |

1. Put the CSS into the page 1 time. Make a draft page first, and look at it on a desktop and a phone size.
2. If the system changes or removes the code, use the blocks of the CMS with the values of `tokens.json`.

## Color names

Names of the colors in `tokens.css`:
- `--brand`, `--on-brand` (text on the brand color), `--band` (area of the last call), `--accent`, `--link`;
- `--text`, `--heading`, `--soft` (quiet text), `--error`;
- `--back` (page), `--panel`, `--line`, `--field` (border of form fields).
