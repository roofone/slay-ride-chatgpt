import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');
const widget = read('game.html')
  .replace('<b>Mouse</b><span>Look (arrow keys also work)</span>', '<b>Arrow keys</b><span>Look around in ChatGPT</span>')
  .replace('</head>', () => '<script>' + read('bridge.js') + '</script>\n</head>');

const widgetUri = 'ui://slay-ride/game-v1.html';
const mimeType = 'text/html;profile=mcp-app';

function createSlayRideServer() {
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

const host = process.env.HOST ?? '127.0.0.1';
const port = Number(process.env.PORT ?? 8787);

createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  if (path === '/preview' && request.method === 'GET' && host === '127.0.0.1') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(widget);
    return;
  }

  if (path === '/' && request.method === 'GET') {
    response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Slay Ride MCP');
    return;
  }

  if (path !== '/mcp') {
    response.writeHead(404).end();
    return;
  }

  if (!['POST', 'GET', 'DELETE'].includes(request.method)) {
    response.writeHead(405, { Allow: 'POST, GET, DELETE' }).end();
    return;
  }

  const server = createSlayRideServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  response.once('close', () => {
    void server.close();
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(request, response);
  } catch (error) {
    console.error('Slay Ride MCP request failed:', error);
    if (!response.headersSent) response.writeHead(500);
    response.end();
  }
}).listen(port, host, () => console.log('Slay Ride MCP listening on http://' + host + ':' + port + '/mcp'));
