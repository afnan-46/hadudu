import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';
import { TICK, LOOKS, EMOJIS, cleanName } from './engine.js';
import { Hub } from './room.js';

const GAME = 'https://afnan-46.github.io/hadudu/';
const ORIGINS = new Set((process.env.ORIGINS ?? 'https://afnan-46.github.io,https://hadudu.onrender.com').split(','));
const MAX_CONNECTIONS = 200, MAX_PER_ADDRESS = 40; // phones on one mobile network or campus share an address
const RATE = 60, BURST = 120;                      // messages a second; the game itself sends 30 at most

const hub = new Hub();
const perAddress = new Map();

const http = createServer((req, res) => {
  const safe = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Cache-Control': 'no-store' };
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405, safe).end();
  if (req.url === '/healthz') return res.writeHead(200, { ...safe, 'Content-Type': 'text/plain' }).end('ok');
  if (req.url === '/') return res.writeHead(302, { ...safe, Location: GAME }).end();
  res.writeHead(404, safe).end();
});
http.headersTimeout = 10_000; http.requestTimeout = 10_000;

const wss = new WebSocketServer({ noServer: true, maxPayload: 512, perMessageDeflate: false });
// Set by Render's own front door, so a player cannot fake it. Used only for the limit above; never stored or logged.
const addressOf = req => (process.env.RENDER && req.headers['cf-connecting-ip']) || req.socket.remoteAddress;

http.on('upgrade', (req, socket, head) => {
  socket.on('error', () => {});
  const address = addressOf(req);
  const no = req.url !== '/ws' ? '404 Not Found' : !ORIGINS.has(req.headers.origin) ? '403 Forbidden'
    : wss.clients.size >= MAX_CONNECTIONS || (perAddress.get(address) ?? 0) >= MAX_PER_ADDRESS ? '503 Service Unavailable' : '';
  if (no) return socket.end(`HTTP/1.1 ${no}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`);
  wss.handleUpgrade(req, socket, head, ws => connected(ws, address));
});

// Everything a player sends is checked here. Anything unexpected is ignored.
const num = v => typeof v === 'number' && Number.isFinite(v) ? Math.max(-1, Math.min(1, v)) : 0;
const int = (v, max) => Number.isInteger(v) && v >= 0 && v <= max ? v : -1;

function connected(ws, address) {
  perAddress.set(address, (perAddress.get(address) ?? 0) + 1);
  let player = null, tokens = BURST, at = hub.now();
  ws.alive = true;
  const hello = setTimeout(() => player || ws.close(4000), 10_000);
  ws.on('pong', () => { ws.alive = true; });
  ws.on('error', () => {});
  ws.on('close', () => {
    clearTimeout(hello);
    const n = perAddress.get(address) - 1;
    if (n) perAddress.set(address, n); else perAddress.delete(address);
    if (player?.ws === ws && player.room) player.room.lost(player);
  });
  ws.on('message', (data, binary) => {
    const now = hub.now();
    tokens = Math.min(BURST, tokens + (now - at) / 1000 * RATE); at = now;
    if (--tokens < 0) return ws.close(4008);
    if (binary) return;
    let m; try { m = JSON.parse(data); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (!player?.room) {
      if (player) return;
      if (m.t === 'join' && ['quick', 'private', 'room'].includes(m.mode)) {
        const name = typeof m.name === 'string' ? cleanName(m.name.slice(0, 60)) : '';
        player = hub.join(ws, { mode: m.mode, room: typeof m.room === 'string' ? m.room.slice(0, 8).toUpperCase() : '', name: name || 'পালোয়ান', look: Math.max(0, int(m.look, LOOKS - 1)) });
      } else if (m.t === 'back' && typeof m.token === 'string') player = hub.back(ws, m.token);
      return;
    }
    if (player.ws !== ws) return;
    const room = player.room;
    switch (m.t) {
      case 'i': { const q = int(m.q, 1e8); if (q >= 0) room.input(player, { q, x: num(m.x), z: num(m.z), a: Math.max(0, int(m.a, 3)), d: Math.max(0, int(m.d, 3)) }); break; }
      case 'e': { const e = int(m.e, EMOJIS.length - 1); if (e >= 0) room.emoji(player, e); break; }
      case 'start': room.setReady(player, m.on === true); break;
      case 'seat': { const s = int(m.s, 7); if (s >= 0) room.seat(player, s); break; }
      case 'leave': hub.forget(player); ws.close(1000); break;
    }
  });
}

// Fixed 30 steps a second for every room; after a hiccup, catch up a little instead of all at once.
let last = performance.now(), owed = 0;
setInterval(() => {
  const now = performance.now();
  owed = Math.min(owed + (now - last) / 1000, .25); last = now;
  while (owed >= TICK) { owed -= TICK; hub.tick(); }
}, 15);
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } }, 20_000);

const stop = () => { for (const ws of wss.clients) ws.close(1012); http.close(); setTimeout(() => process.exit(0), 500); };
process.on('SIGTERM', stop); process.on('SIGINT', stop);
http.listen(process.env.PORT ?? 8080, () => console.log('hadudu server ready'));
