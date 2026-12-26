# Slay Ride for ChatGPT

Play Slay Ride in a fullscreen ChatGPT widget, or select **Watch the computer play** to start a demo. The widget bundles the original browser game from [roofone/slay-ride](https://github.com/roofone/slay-ride) at commit `1a22048`. The server only opens the widget. Gameplay takes place in the browser and needs no accounts or API keys.

## Play

[Play Slay Ride in your browser](https://slay-ride-chatgpt.roofone.workers.dev/). On desktop, use **WASD** to move, the **arrow keys** to aim, and **click** to fire. Press **B** to hand control to the computer or take it back. On touch devices, use the on-screen controls.

## Install in ChatGPT

1. Open [ChatGPT Plugins](https://chatgpt.com/plugins) and choose **Add custom MCP server**.
2. Set the name to **Slay Ride** and use the server URL `https://slay-ride-chatgpt.roofone.workers.dev/mcp` with authentication set to **None**.
3. Create and install the plugin. In a new chat, select **@Slay Ride** and ask **“Open Slay Ride.”**

See the [ChatGPT connection guide](https://developers.openai.com/plugins/deploy/connect-chatgpt) for workspace permissions and testing. The game and MCP endpoint are hosted on Cloudflare Workers. Gameplay runs in the browser and is available while the developer's computer is offline.

## Develop and deploy

Use Node.js 22 or later and run `npm ci`. For local development, `npm start` serves the widget at [localhost:8787/preview](http://127.0.0.1:8787/preview). To run the same entry point as the hosted Worker, use `wrangler dev`. Deploy with `wrangler deploy` from the Cloudflare account that owns the Worker.

## Update the game

Build the desired revision in a separate checkout of the original game and replace `game.html` with its generated `slay-ride.html`. Preserve the Three.js license notice and update the upstream revision above. Change the widget URI in `slay-ride.mjs` when shipping a change that requires clients to fetch a new widget.

Three.js is distributed under the license in [THREE-LICENSE.txt](THREE-LICENSE.txt).
