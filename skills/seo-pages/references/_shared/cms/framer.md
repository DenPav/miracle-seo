<!-- Generated from shared/cms/framer.md of the Miracle project. Do not edit this copy. -->

# CMS guide: Framer

Checked against framer.com on 2026-12-03.

## What the agent can change

Framer documents its MCP in general terms: "create pages, edit layouts, update content, manage CMS collections". It does not name the tools.

| Field | Status |
|---|---|
| Text and CMS content | Documented in general terms |
| New pages | Documented |
| SEO title, meta description | Not documented. Check the tool list. |
| Image alt text | Not documented as a change. Check the tool list. |
| Internal links, canonical | Not documented |

Before a batch, read the tool list of the Framer MCP server. Use a tool only if its description says that it changes the field. Else give the user a list of changes.

## Manual changes in the Framer editor

Give a user without the MCP connection these steps. Checked against the Framer help center on 2026-12-04.

| Change | Steps |
|---|---|
| Page title and description | Open the project settings. In the left panel, select the page under **Page Settings**. Type the **Title** and the **Page Description**. Click **Save**. Publish the site. |
| Site default title and description | **Site Settings**: **Site title** and **Site description**. A page value replaces the default. |
| CMS pages (blog, collections) | Add plain text fields for the title and the description to the collection. Use them in the page settings of the collection page, for example `{{Title}}`. |
| Heading level (H1) | Select the text layer. Set the tag in the text properties: H1 to H6 or paragraph. |
| Image alt text | Select the image. Type the alt text in the image properties. |

- Each breakpoint (desktop, tablet, phone) can have its own text layer. Change the text and the tag on each breakpoint. In a test on 2026-12-04, a home page had 2 identical H1 tags, one for each breakpoint.
- The help center does not give the panel names for the heading tag and the alt text. The plugin API of Framer has the tags `h1` to `h6` and `p`. Tell the user to check the names in their version of Framer.
- The change is live only after the user publishes the site.
- Store links (App Store, Google Play) can be only in the scripts of the page, not in the HTML. Ask the user for them.

## Redirects, canonical links and structured data

Follow "Rules for redirects, canonical links and structured data in all systems" in `other.md`.

## Draft before publish

Changes stay in the project until someone publishes. Make changes on a branch when possible. The agent can publish, so publish only after approval.

## Undo

Write the `before` value back on the branch, or discard the branch before it is published.
