# Connect DataForSEO

The Miracle SEO skills use the hosted DataForSEO MCP server. The user logs in with OAuth in the browser. No password or key goes into a file or into the chat.

- Server address: `https://mcp.dataforseo.com/v3/mcp`
- Login: OAuth. The agent tool opens the DataForSEO login page.
- The user needs a DataForSEO account with funds. If the user has no account, give this link: [DataForSEO](https://try.dataforseo.com/4jn3oybe1hpb). For the trial credit, the minimum payment and the prices, see the DataForSEO site.
- A new account must complete the verification in the DataForSEO dashboard before it can use the API (error code `40104`).

Give the user only the steps for their agent tool.

## Claude (desktop app or claude.ai)

1. Open **Customize**, then **Connectors**. Click **+ Add**, then **Add custom connector**.
2. Type the name `DataForSEO` and the address `https://mcp.dataforseo.com/v3/mcp`. Click **Continue**.
3. Review the authentication. Click **Continue**.
4. Under **Authentication**, select **Sign in now**. Click **Add**. Log in to DataForSEO in the browser window.
5. In a chat, click **+** at the lower left, then **Connectors**. Turn on `DataForSEO`.

Team and Enterprise plans: an owner adds the connector first in **Organization settings**, then **Connectors**. Then each member opens **Customize**, then **Connectors**, and clicks **Connect**.

## Claude Code (terminal)

1. Run this command:
   ```bash
   claude mcp add --transport http --scope user dataforseo https://mcp.dataforseo.com/v3/mcp
   ```
   `--scope user` makes the server available in all your projects.
2. In Claude Code, type `/mcp`. Select `dataforseo`. Follow the steps to log in in the browser.

## Cursor

1. Open the file `~/.cursor/mcp.json` (for all projects) or `.cursor/mcp.json` (for one project). Make the file if it does not exist.
2. Add this text:
   ```json
   { "mcpServers": { "dataforseo": { "url": "https://mcp.dataforseo.com/v3/mcp" } } }
   ```
3. Restart Cursor. When Cursor asks you to log in to `dataforseo`, log in in the browser.

## Codex

1. Run these commands:
   ```bash
   codex mcp add dataforseo --url https://mcp.dataforseo.com/v3/mcp
   ```
   ```bash
   codex mcp login dataforseo
   ```
2. Log in in the browser.

## Gemini CLI

1. Add this to `~/.gemini/settings.json`:
   ```json
   { "mcpServers": { "dataforseo": { "httpUrl": "https://mcp.dataforseo.com/v3/mcp" } } }
   ```
2. In Gemini CLI, type `/mcp auth dataforseo`. Log in in the browser.

## Check

After the login, send `GET /v3/appendix/user_data`. Status code `20000` tells you that the connection is good.

## Self-hosted server (other option)

The hosted server is the preferred option. Use a self-hosted server only when one of these is true:
- The agent tool cannot connect to a remote HTTP MCP server.
- The company does not allow the hosted server.
- The user wants to run the server on their own computer or network.

The self-hosted server is the npm package `dataforseo-mcp-server`, version 3. It has the same tools as the hosted server. It needs Node.js.

### Option A: local HTTP server with browser login

1. The user starts the server in a terminal:
   ```bash
   npx dataforseo-mcp-server@latest --mode http
   ```
2. Add the server in the agent tool with the address `http://localhost:3000/mcp`. Use the steps for the agent tool above, with this address.
3. Log in in the browser. The login is the same as for the hosted server.

The server must run while the agent works. To use a different port, set the environment variable `PORT` before the start.

### Option B: the agent tool starts the server (stdio)

This option has no browser login. It needs the API login and the API password from the DataForSEO dashboard, page "API Access". These are not the password of the account.

Add this to the MCP settings of the agent tool:

```json
{
  "mcpServers": {
    "dataforseo": {
      "command": "npx",
      "args": ["-y", "dataforseo-mcp-server@latest"],
      "env": {
        "DATAFORSEO_LOGIN": "<API login>",
        "DATAFORSEO_PASSWORD": "<API password>"
      }
    }
  }
}
```

Rules for option B:
- The user types the API login and password into the settings. The agent does not ask for them in the chat.
- Use the user-level settings file of the agent tool, for example `~/.cursor/mcp.json` or `~/.gemini/settings.json`. Do not use a settings file in the project folder, because it can go into git.
- In Claude Code, add the server with `--scope user`.

### Old version 2 server

If the agent tool shows DataForSEO tools without `api_request`, the user has the old version 2 server. DataForSEO marks it as deprecated. Remove it. Then add the hosted server, or a self-hosted server with option A or B.

## Problems

| Problem | Action |
|---|---|
| The login window does not open | Restart the agent tool. Try the login step again. |
| Error about funds or payment | Tell the user to add funds in the DataForSEO dashboard. |
| The tool shows the server, but no tools | Remove the server. Add it again. |
| The agent tool has no HTTP MCP support | Use the self-hosted server, option B. |
| `http://localhost:3000/mcp` does not answer | Start the self-hosted server again with `npx dataforseo-mcp-server@latest --mode http`. |
| DataForSEO tools exist, but no `api_request` | Old version 2 server. Update it. See "Old version 2 server". |
