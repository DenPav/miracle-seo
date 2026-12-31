# Build methods

## The options for the user

Show the options with a short example from the user's site.

| Method | Good for | Effort for the next pages |
|---|---|---|
| Reuse blocks | The site has blocks for most sections of the draft | The same effort each time |
| New blocks | Some sections have no block, for example a comparison table | Less, because the new blocks stay in the library |
| Page template | The plan has several pages of the same type, for example 10 location pages | Least: only new text and images |

Recommend "page template" when the content plan has 3 or more `new` items of the same page type (Miracle SEO rule).

A template gives the layout, not the content. Each page from the template must have its own useful content. Examples: facts, data, images or examples that the other pages of the template do not have. Do not make pages that differ only by a town, a product or a keyword. Google calls this scaled content abuse or doorway abuse.

The publisher page types `review`, `deals` and `news` use the layout of a `guide` or a `post`.

## Map sections to blocks

| Draft section | Block |
|---|---|
| H1 and first paragraph | hero or page header block |
| Text section with H2 | text or content block |
| List of steps | list or steps block |
| Comparison | table block |
| Questions | FAQ or accordion block, without `FAQPage` markup |
| Image with text | media-and-text block |
| Next step for the reader | call-to-action or button block |

Use the block that the model page uses for the same section. If no block exists and `core/style/blocks/` exists, follow "Use it" in [brand style](_shared/core/style-use.md) first. If the method is "reuse blocks" and there is no brand style, use a text block and tell the user.

## Words of each CMS

Show the options with the words of the user's CMS.

| CMS | Block | Reusable part | Page template |
|---|---|---|---|
| WordPress (block editor) | block | pattern, synced pattern | template |
| WordPress with Elementor, Divi or WPBakery | widget or module | saved section, global widget | saved page template, theme builder template |
| WordPress with Beaver Builder | module | saved row, saved module | saved layout template |
| WordPress with Flatsome (UX Builder) | element | block (UX Block) | page template |
| Shopify | block | section | template (for example `collection.json`); a new category is a collection |
| Webflow | element | component | CMS collection template page |
| Wix | element | section, saved section | dynamic page of a CMS collection |
| Framer | layer | component | CMS collection page |
| Squarespace | block | section, saved section | duplicate page (it goes to **Not linked**) |
| Other systems | Use the names of the system. See `other.md` in the CMS guides. | | |

## Page builders

Elementor, Divi, WPBakery, Beaver Builder, UX Builder (Flatsome) and other builders keep the H1, the text and the layout in their own data. The normal page editor does not show it.
- In a page package, write each step as a step in the builder, for example "Open the page with Elementor. Drag a Heading widget."
- Copy a page that the builder made, then change the copy. Do not build the page in the normal editor.
- The SEO plugin box (for example Yoast) is inside the builder panel.

## Shopify category pages

A Shopify page cannot list products. A new category is a collection:
- Smart collection: rules select the products, for example a product tag or a product type.
- Manual collection: the user selects each product.

Ask the user which products go in the collection. Use the collection template of the theme for the layout.

## Template parts

A page template has fixed parts and fields:
- Fixed: layout, block order, styles, the call to action.
- Fields: H1, intro, section text, images, FAQ items, meta title, meta description, author and visible date (for articles, guides and reviews).

## Author pages

If the site has articles with authors and no author pages, recommend one page for each real author. The page shows the name, the photo, the background and links to profiles. Suggest `ProfilePage` markup. Link each byline to this page. Get the data from `authors` in `business.md` or from the user. Do not make up an author.

Write the template name and its fields to `preferences.md` under `pages.templates`.
