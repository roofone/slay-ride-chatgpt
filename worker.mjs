import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import game from './game.html';
import bridge from './bridge.txt';
import { buildWidget, createSlayRideServer } from './slay-ride.mjs';

const widget = buildWidget(game, bridge);

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === '/') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
      }
      return new Response(request.method === 'HEAD' ? null : game, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }
    if (pathname !== '/mcp') return new Response('Not found', { status: 404 });
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }

    const server = createSlayRideServer(widget);
    const transport = new WebStandardStreamableHTTPServerTransport({ enableJsonResponse: true });
    try {
      await server.connect(transport);
      return await transport.handleRequest(request);
    } finally {
      await server.close();
    }
  },
};
