import { createHash } from 'node:crypto';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import game from './game.html';
import bridge from './bridge.txt';
import { buildWidget, createSlayRideServer } from './slay-ride.mjs';

const widget = buildWidget(game, bridge);
const scriptHashes = [...game.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, source]) => {
  const hash = createHash('sha256').update(source.replace(/\r\n?/g, '\n')).digest('base64');
  return "'sha256-" + hash + "'";
});
const gameHeaders = {
  'Content-Type': 'text/html; charset=utf-8',
  'Content-Security-Policy': [
    "default-src 'none'",
    'script-src ' + (scriptHashes.join(' ') || "'none'"),
    "style-src 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'",
  ].join('; '),
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
};
const maxMcpBytes = 16 * 1024;

function mcpError(status, code, message) {
  return Response.json({ jsonrpc: '2.0', error: { code, message }, id: null }, { status });
}

async function readMcpBody(request) {
  if (Number(request.headers.get('content-length')) > maxMcpBytes) return null;
  if (!request.body) return '';

  const reader = request.body.getReader();
  const buffer = new Uint8Array(maxMcpBytes);
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) return new TextDecoder().decode(buffer.subarray(0, size));
    if (size + value.byteLength > maxMcpBytes) {
      void reader.cancel().catch(() => {});
      return null;
    }
    buffer.set(value, size);
    size += value.byteLength;
  }
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === '/') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
      }
      return new Response(request.method === 'HEAD' ? null : game, { headers: gameHeaders });
    }
    if (pathname !== '/mcp') return new Response('Not found', { status: 404 });
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }

    let parsedBody;
    try {
      const body = await readMcpBody(request);
      if (body === null) return mcpError(413, -32000, 'MCP request body is too large');
      parsedBody = JSON.parse(body);
    } catch {
      return mcpError(400, -32700, 'Parse error: expected a JSON request');
    }

    if (Array.isArray(parsedBody)) return mcpError(400, -32600, 'MCP batches are unsupported');

    const server = createSlayRideServer(widget);
    const transport = new WebStandardStreamableHTTPServerTransport({ enableJsonResponse: true });
    try {
      await server.connect(transport);
      return await transport.handleRequest(request, { parsedBody });
    } finally {
      await server.close();
    }
  },
};
