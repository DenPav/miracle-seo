<!-- Generated from shared/cms/connections.md of the Miracle project. Do not edit this copy. -->

# CMS connections

Give the user only the guide for their CMS. The skills write only drafts. The user approves each batch before it goes live.

Checked against the official documentation on 2026-12-03.

## WordPress

What the user needs:
- A WordPress administrator account.
- WordPress 6.9 or later, on HTTPS.
- Node.js on the computer that runs the agent tool.

1. In WordPress, open **Plugins**, then **Add New**. Search for **MCP Adapter**. Click **Install Now**, then **Activate**.
2. Open **Users**, then **Profile**. Go to **Application Passwords** at the bottom of the page.
3. Type the name `Miracle SEO`. Click **Add New Application Password**. Copy the password. WordPress shows it only one time.
4. Add the WordPress MCP server in the agent tool settings. It uses the package `@automattic/mcp-wordpress-remote` and these 3 values:
   - `WP_API_URL`: `https://<your-site>/wp-json/mcp/mcp-adapter-default-server`
   - `WP_API_USERNAME`: your WordPress user name
   - `WP_API_PASSWORD`: the application password from step 3
   Use the setup text in the "site owners" guide of the MCP Adapter for your agent tool.
5. Do not paste the password into the chat.

Limit: the MCP Adapter gives the agent only the actions that other plugins make available. If no plugin makes edit actions available, the agent can read but cannot change the site. Test this after the connection.

To stop the access, delete the application password in the profile.

## Shopify

Offer this guide only when the first batch of changes is ready. Until then, the skills use public data.

Shopify allows only its official integrations for AI tools. Do not ask the user to make an app, an API token or a client secret.

### Claude (desktop app or claude.ai)

1. In Claude, open the connector directory. Add the **Shopify** connector. Shopify makes this connector.
2. Claude opens the Shopify admin. Review the access level and each permission. Approve write access.
3. The access is limited by the permissions of the Shopify user who approves it.

What the connector can do: change products (title, description, images, status), collections, pages, blogs, menus and metafields, and edit unpublished themes. It cannot edit, publish or delete the live theme. It asks for confirmation before some changes, for example pages and menus.

### Claude Code, Codex and Cursor

Shopify lists these tools for the **Shopify CLI connector**. It is for users who can use a terminal.

1. Install Node.js. Follow the Shopify AI Toolkit guide on shopify.dev for your agent tool.
2. Log in. The agent runs this command, and the login opens in the browser. The user reviews the scopes and accepts them.
   ```bash
   npx -y @shopify/cli@latest store auth --store <store>.myshopify.com --scopes read_products,write_products,read_content,write_content,read_files,write_files,read_online_store_navigation,write_online_store_navigation,read_themes,write_themes
   ```
3. The agent reads data with `shopify store execute --store <store>.myshopify.com --query '...'`.
4. A change needs the option `--allow-mutations`. Without it, the CLI does not run the change. Add the option only after the user approves the batch.

Tested on a development store on 2026-12-03 with Shopify CLI 5.2.0. These Admin API mutations worked:

| Change | Mutation | Scope |
|---|---|---|
| SEO title and SEO description of a product | `productUpdate` with `seo { title description }` | `write_products` |
| Image alt text | `fileUpdate` with the `MediaImage` ID and `alt` | `write_files` |
| Redirect | `urlRedirectCreate`, `urlRedirectDelete` | `write_online_store_navigation` |
| Page as a draft | `pageCreate` with `isPublished: false` | `write_content` |
| Theme file | `themeFilesUpsert`, `themeFilesDelete` | `write_themes` |

Undo worked: the agent wrote the old values back with the same mutations.

Warning: the CLI connector can also change files of the live theme (`role: MAIN`). Before a theme change, read the theme `role`. Change only a theme with `role: UNPUBLISHED`.

### Gemini CLI and other tools

Shopify does not list an official integration for these tools. Give each batch as files that the user imports in Shopify admin:
- Products: a product CSV with the columns `URL handle`, `Title`, `Description`, `SEO title`, `SEO description` and `Image alt text`. In the import, the user selects "Overwrite products with matching handles". Include only the columns that change. An empty cell deletes the current value.
- Redirects: a redirect CSV. The user imports it in **Content**, then **Menus**, then **URL redirects**.

### Rules for all Shopify paths

1. Changes to products, pages and redirects go live immediately. Before each batch, write the current values to `changes/log.jsonl`, so that the user can undo the batch.
2. Make theme changes only on an unpublished copy of the theme. The user previews and publishes it.
3. To stop the access, the user uninstalls the integration in Shopify admin.

Not tested yet: the same changes through the Shopify connector for Claude. Shopify does not list the SEO fields, redirects or alt text for it. Test them in the Claude app before the first real batch.

## Webflow

1. Add the hosted Webflow MCP server in the agent tool settings: `https://mcp.webflow.com/mcp`. For a workspace in the EU, use `https://mcp.eu.webflow.com/mcp`.
2. Log in with OAuth. Give access to the sites that the agent can change. Only a site owner or an admin can do this.
3. Some actions, for example image upload and work on the page canvas, need the Webflow Designer to be open with the MCP Bridge App connected.

## Wix

1. Add the hosted Wix MCP server in the agent tool settings: `https://mcp.wix.com/mcp`.
2. Log in with the Wix account in the browser.
3. Tell the agent the site address. The connection can reach all sites of the account.

## Framer

1. Add the hosted Framer MCP server: `https://mcp.framer.com/mcp`. The Framer MCP page has an "Add to" button for some agent tools.
2. Log in to Framer in the browser and approve the access.
3. The connection can reach all projects of the account. Give the agent the full link of the correct project.
4. Changes stay in the project until someone publishes. The agent can publish, so the skills must not publish without approval. Make the changes on a branch of the project when possible.

## Squarespace and other systems

The skills know no connection for Squarespace or for a CMS without its own guide. Do not ask the user for an API key or a password. The skills use preview mode and give manual steps: see `squarespace.md` and `other.md` in the CMS guides.

## After the connection

1. Read one page or one product. Do not change it. This tests the connection.
2. Write `cms_connected: true` in `business.md`.
