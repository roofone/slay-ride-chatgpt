import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export function buildWidget(game, bridge) {
  return game
    .replace('<b>Mouse</b><span>Look (arrow keys also work)</span>', '<b>Arrow keys</b><span>Look around in ChatGPT</span>')
    .replace('</head>', () => '<script>' + bridge + '</script>\n</head>');
}

const widgetUri = 'ui://slay-ride/game-v1.html';
const mimeType = 'text/html;profile=mcp-app';

export function createSlayRideServer(widget) {
  const server = new McpServer({ name: 'slay-ride', version: '0.1.0' });

  server.registerResource('slay-ride-game', widgetUri, { mimeType }, async () => ({
    contents: [{
      uri: widgetUri,
      mimeType,
      text: widget,
      _meta: {
        ui: { availableDisplayModes: ['fullscreen'], preferredDisplayMode: 'fullscreen' },
        'openai/ui': { availableDisplayModes: ['fullscreen'] },
      },
    }],
  }));

  server.registerTool('open_slay_ride', {
    title: 'Open Slay Ride',
    description: 'Open the Slay Ride game when the user asks to play it or watch the built-in computer player. The game starts from its title screen.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    _meta: { ui: { resourceUri: widgetUri } },
  }, async () => ({
    content: [{
      type: 'text',
      text: 'Choose Start to play or Watch the computer play to see a demo. On desktop, use WASD to move, arrow keys to aim, and click to fire. Touch devices use the on-screen controls.',
    }],
  }));

  return server;
}
