# Slay Ride for ChatGPT

Play Slay Ride in a fullscreen ChatGPT widget, or select **Watch the computer play** to start a demo. The widget bundles the original browser game from [roofone/slay-ride](https://github.com/roofone/slay-ride) at commit `1a22048`. The server only opens the widget. Gameplay takes place in the browser and needs no accounts or API keys.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm start
```

Open [the local preview](http://127.0.0.1:8787/preview). On desktop, use **WASD** to move, the **arrow keys** to aim, and **click** to fire. Press **B** to hand control to the computer or take it back. On touch devices, use the on-screen controls.

## Connect to ChatGPT

Start the server and either connect it through [Secure MCP Tunnel](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels) or deploy it behind an HTTPS endpoint. Set `HOST=0.0.0.0` if your hosting service requires an external listener. The server accepts the host's `PORT` environment variable and serves MCP at `/mcp`. The hosted endpoint serves an unauthenticated game and uses no player data from ChatGPT.

In [ChatGPT Plugins](https://chatgpt.com/plugins), choose **Add custom MCP server**, select your tunnel or enter the HTTPS endpoint ending in `/mcp`, and create and install the plugin. Start a new chat, select **@Slay Ride**, and ask **“Open Slay Ride.”** ChatGPT should open the widget with both play options. See the [connection guide](https://developers.openai.com/plugins/deploy/connect-chatgpt) for account and workspace details.

## Update the game

Build the desired revision in a separate checkout of the original game and replace `game.html` with its generated `slay-ride.html`. Preserve the Three.js license notice and update the upstream revision above. Change the widget URI in `server.mjs` when shipping a change that requires clients to fetch a new widget.

Three.js is distributed under the license in [THREE-LICENSE.txt](THREE-LICENSE.txt).
