import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';

import { buildWidget, createSlayRideServer } from './slay-ride.mjs';

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');
const widget = buildWidget(read('game.html'), read('bridge.txt'));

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

  const server = createSlayRideServer(widget);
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
