import test from 'node:test';
import assert from 'node:assert/strict';
import { Hub, LIMITS } from './room.js';
import { Match, makeRoster, TICK } from './engine.js';

class Sock {
  constructor() { this.readyState = 1; this.got = []; this.closedWith = null; }
  send(s) { this.got.push(JSON.parse(s)); }
  close(code) { this.readyState = 3; this.closedWith = code ?? 1000; }
  last(t) { return this.got.filter(m => m.t === t).at(-1); }
  all(t) { return this.got.filter(m => m.t === t); }
}
function world() {
  let now = 1000;
  const hub = new Hub(() => now);
  return { hub, run(sec, each) { for (let i = 0; i < sec / TICK; i++) { now += TICK * 1000; each?.(i); hub.tick(); } } };
}
const join = (hub, mode = 'quick', extra = {}, meta = {}) => {
  const ws = new Sock();
  const p = hub.join(ws, { mode, name: 'p', look: 1, room: '', ...extra }, meta);
  return { ws, p };
};

test('quick-play queue matches 4 live players on opposite teams and starts immediately with 4 bots when all are ready', () => {
  const w = world();
  const [a, b, c] = Array.from({ length: 3 }, (_, i) => join(w.hub, 'quick', {}, { ip: `10.0.0.${i + 1}` }));
  assert.equal(w.hub.queue.length, 3);
  assert.equal(w.hub.rooms.size, 0);
  w.hub.setReady(a.p, true);
  const d = join(w.hub, 'quick', {}, { ip: '10.0.0.4' });
  assert.equal(w.hub.queue.length, 0);
  assert.equal(w.hub.rooms.size, 1);
  const room = a.p.room;
  assert.equal(room.readyCheck, true);
  assert.equal(a.p.slot % 2, 0);
  assert.equal(b.p.slot % 2, 1);
  assert.equal(c.p.slot % 2, 0);
  assert.equal(d.p.slot % 2, 1);
  w.hub.setReady(b.p, true);
  w.hub.setReady(c.p, true);
  assert.ok(!a.ws.last('start'), 'still waiting for the 4th player to ready');
  // The moment the 4th player readies, the match starts immediately with 4 humans + 4 bots (no countdown wait).
  w.hub.setReady(d.p, true);
  assert.ok(a.ws.last('start') && d.ws.last('start'));
  assert.equal(a.ws.last('start').you, a.p.slot);
  assert.equal(b.ws.last('start').roster.filter(r => !r.bot).length, 4);
  assert.equal(b.ws.last('start').roster.filter(r => r.bot).length, 4);
  assert.deepEqual(a.ws.last('start').roster, b.ws.last('start').roster);
});

test('queue drops offline players immediately (0s grace) and keeps ready players at the front when ready check fails', () => {
  const w = world();
  const [a, b, c] = Array.from({ length: 3 }, (_, i) => join(w.hub, 'quick', {}, { ip: `10.0.1.${i + 1}` }));
  // Disconnect inside queue: removed immediately, zero grace.
  w.hub.lost(b.p);
  assert.equal(w.hub.queue.length, 2);
  assert.ok(!w.hub.tokens.has(b.p.token));

  const d = join(w.hub, 'quick', {}, { ip: '10.0.1.4' });
  const e = join(w.hub, 'quick', {}, { ip: '10.0.1.5' });
  assert.equal(w.hub.rooms.size, 1);
  const room = a.p.room;
  w.hub.setReady(a.p, true);
  w.hub.setReady(c.p, true);
  w.hub.setReady(d.p, true);
  // e drops during ready check -> evicted immediately, a/c/d return to the front of the queue with ready preserved.
  w.hub.lost(e.p);
  assert.ok(!w.hub.tokens.has(e.p.token));
  assert.equal(w.hub.rooms.size, 0);
  assert.equal(w.hub.queue.length, 3);
  assert.ok(w.hub.queue.every(p => p.ready));

  // New player joins, readies -> match starts immediately!
  const f = join(w.hub, 'quick', {}, { ip: '10.0.1.6' });
  assert.equal(w.hub.rooms.size, 1);
  w.hub.setReady(f.p, true);
  assert.ok(a.ws.last('start') && f.ws.last('start'));
});

test('an AFK player who never presses Start is evicted after the ready-check window, never blocking others', () => {
  const w = world();
  const [a, b, c, d] = Array.from({ length: 4 }, (_, i) => join(w.hub, 'quick', {}, { ip: `10.0.2.${i + 1}` }));
  for (const x of [a, b, c]) w.hub.setReady(x.p, true);
  w.run(LIMITS.readyCheck / 1000 + 0.5);
  assert.equal(d.ws.last('err').c, 'idle');
  assert.ok(!w.hub.tokens.has(d.p.token));
  assert.equal(w.hub.queue.length, 3);
  assert.ok(w.hub.queue.every(p => p.ready));
});

test('one session per IP in quick play replaces old ghost, while private rooms still allow friends on the same Wi-Fi', () => {
  const w = world();
  // Quick play: second browser from same IP evicts first session immediately.
  const first = join(w.hub, 'quick', { name: 'old' }, { ip: '203.0.113.10', deviceId: 'dev_browser_1' });
  assert.equal(w.hub.queue.length, 1);
  const second = join(w.hub, 'quick', { name: 'new' }, { ip: '203.0.113.10', deviceId: 'dev_browser_2' });
  assert.equal(first.ws.last('err').c, 'replaced');
  assert.equal(first.ws.closedWith, 4001);
  assert.ok(!w.hub.tokens.has(first.p.token));
  assert.equal(w.hub.queue.length, 1);
  assert.equal(w.hub.queue[0], second.p);

  // Quick play live match: second browser from same IP takes over the existing slot (no duplicate).
  const others = [2, 3, 4].map(i => join(w.hub, 'quick', {}, { ip: `203.0.113.${i}`, deviceId: `dev_other_${i}` }));
  for (const x of [second, ...others]) w.hub.setReady(x.p, true);
  assert.ok(second.p.room.playing);
  const takeover = join(w.hub, 'quick', { name: 'new2' }, { ip: '203.0.113.10', deviceId: 'dev_browser_3' });
  assert.equal(takeover.p, second.p);
  assert.equal(second.ws.closedWith, 4001);
  assert.equal(takeover.ws.last('start').you, second.p.slot);

  // Private rooms: two different devices on the same IP CAN sit together.
  const f1 = join(w.hub, 'private', {}, { ip: '198.51.100.5', deviceId: 'friend_dev_1' });
  const f2 = join(w.hub, 'room', { room: f1.p.room.code }, { ip: '198.51.100.5', deviceId: 'friend_dev_2' });
  assert.equal(f1.p.room, f2.p.room);
  assert.equal(f1.p.room.players.length, 2);

  // Same deviceId globally still replaces the old session.
  const f1dup = join(w.hub, 'room', { room: f1.p.room.code }, { ip: '198.51.100.5', deviceId: 'friend_dev_1' });
  assert.equal(f1.ws.last('err').c, 'replaced');
  assert.equal(f1.ws.closedWith, 4001);
  assert.equal(f1dup.p.room.players.length, 2);
});

test('a friends room needs 2 live players, marks offline friends as gone, and removes them after lobbyGrace', () => {
  const w = world();
  const a = join(w.hub, 'private'), room = a.p.room;
  room.setReady(a.p, true); w.run(20);
  assert.ok(!a.ws.last('start'));
  assert.equal(a.ws.last('lobby').min, 2);
  const b = join(w.hub, 'room', { room: room.code });
  room.setReady(b.p, true); w.run(1);
  room.lost(b.p);
  assert.equal(a.ws.last('lobby').slots[b.p.slot].gone, true);
  w.run(2);
  assert.ok(!a.ws.last('start'), 'a dropped player does not count');
  const ws = new Sock(); w.hub.back(ws, b.p.token);
  room.setReady(b.p, true); w.run(3.2);
  assert.ok(a.ws.last('start') && ws.last('start'));

  // Drop beyond lobbyGrace in a private lobby: removed cleanly.
  const c = join(w.hub, 'private'), r2 = c.p.room;
  const d = join(w.hub, 'room', { room: r2.code });
  r2.lost(d.p);
  w.run(LIMITS.lobbyGrace / 1000 + 0.5);
  assert.equal(r2.players.length, 1);
  assert.ok(!w.hub.tokens.has(d.p.token));
});

test('holding the raider: the last player can do it alone in 4 seconds, two always can, one of many cannot', () => {
  const hold = (alive, holders, tap) => {
    const m = new Match(makeRoster(Array(8).fill(null)), {}); while (m.phase !== 'raid') m.step();
    const r = m.players[m.raider], def = m.players.filter(p => p.team !== r.team); m.drain();
    def.forEach((p, i) => { p.alive = i < alive; if (!p.alive) p.st = 7; p.z = -Math.sign(r.z) * 5.5; p.x = 2.5; }); r.x = 0; r.z = -Math.sign(r.z) * 5;
    def.slice(0, holders).forEach((p, i) => { p.x = .4 * (i ? -1 : 1); p.z = r.z; m.grab(p, r); });
    for (let t = 0; t < 10 / TICK && m.phase === 'raid'; t++) { if (tap && t % 5 === 0) { m.attack(r.i); for (const p of def.slice(0, holders)) m.attack(p.i); } m.step(); if (r.st === 0) return ['free', t * TICK]; }
    return [m.last.how, m.raidT];
  };
  const [alone, time] = hold(1, 1, true); assert.equal(alone, 'tackle'); assert.ok(time > 3.8 && time < 4.2, `${time}`);
  assert.equal(hold(4, 1, true)[0], 'free'); const [two, soon] = hold(4, 2, true); assert.equal(two, 'tackle'); assert.ok(soon < 2.6, `${soon}`);
});

test('a private room waits for everyone, hides from strangers and opens by code', () => {
  const w = world(), a = join(w.hub, 'private'), c = join(w.hub), room = a.p.room;
  assert.notEqual(c.p.room, room);
  const b = join(w.hub, 'room', { room: room.code }); assert.equal(b.p.room, room);
  room.seat(b.p, 0); assert.notEqual(b.p.slot, 0); room.seat(b.p, 6); assert.equal(b.p.slot, 6);
  room.setReady(a.p, true); w.run(40); assert.ok(!a.ws.last('start'));
  assert.equal(join(w.hub, 'room', { room: 'NOPE2' }).ws.last('err').c, 'noroom');
  for (let i = 0; i < 6; i++) assert.ok(join(w.hub, 'room', { room: room.code }).p);
  assert.equal(join(w.hub, 'room', { room: room.code }).ws.last('err').c, 'full');
});

test('a whole match: all see the same thing, raids rotate, the result arrives and the lobby returns', () => {
  const w = world(), a = join(w.hub, 'private'), room = a.p.room, b = join(w.hub, 'room', { room: room.code });
  room.setReady(a.p, true); room.setReady(b.p, true); w.run(3.2);
  let q = 0;
  w.run(400, i => { if (!room.playing) return; q++; if (i % 3) return; for (const p of [a.p, b.p]) room.input(p, { q, x: Math.sin(i / 40 + p.slot), z: Math.cos(i / 30), a: i % 30 === 0 ? 1 : 0, d: i % 45 === 0 ? 1 : 0 }); });
  const ra = a.ws.last('report'), rb = b.ws.last('report'); assert.ok(ra); assert.deepEqual(ra, rb);
  const strip = s => s.map(({ ack, ...m }) => m); assert.deepEqual(strip(a.ws.all('s')), strip(b.ws.all('s')));
  const raids = a.ws.all('s').flatMap(s => s.ev).filter(e => e.k === 'raid').map(e => e.i);
  assert.ok(new Set(raids).size >= 6, `raiders: ${raids}`);
  assert.equal(room.playing, false); assert.ok(a.ws.last('lobby').slots.filter(Boolean).every(s => !s.ready));
  room.setReady(a.p, true); room.setReady(b.p, true); w.run(3.2); assert.equal(a.ws.all('start').length, 2);
});

test('post-match quick play evicts offline players from the lobby while keeping their missed report', () => {
  const w = world();
  const ps = Array.from({ length: 4 }, (_, i) => join(w.hub, 'quick', {}, { ip: `10.1.0.${i + 1}` }));
  const room = ps[0].p.room;
  for (const x of ps) w.hub.setReady(x.p, true);
  assert.ok(room.playing);
  // Advance until the match is nearly over, then drop player 3 within the 60s rejoin window.
  w.run(10);
  w.hub.lost(ps[3].p);
  room.finish();
  assert.equal(room.players.length, 3, 'offline player must not remain in the post-match lobby');
  assert.ok(!w.hub.tokens.has(ps[3].p.token));
  // Missed report is still delivered when player 3 reconnects with their token.
  const lateWs = new Sock();
  assert.equal(w.hub.back(lateWs, ps[3].p.token), null);
  assert.ok(lateWs.last('report'));
  assert.equal(lateWs.last('err').c, 'gone');
  // Remaining player pressing Start with < 4 players enters the matchmaking queue directly.
  w.hub.setReady(ps[0].p, true);
  assert.equal(ps[0].p.queued, true);
  assert.equal(ps[0].p.ready, true);
});

test('lag smoothing: the server position follows the exact input the player sent', () => {
  const w = world(), a = join(w.hub, 'private'), room = a.p.room, z = join(w.hub, 'room', { room: room.code }); room.setReady(a.p, true); room.setReady(z.p, true); w.run(3.2);
  let q = 0; const late = []; w.run(20, i => { q++; if (i % 3 === 0) late.push([i + (i % 9 ? 2 : 5), { q, x: .3, z: 0, a: 0, d: 0 }]); while (late[0]?.[0] <= i) room.input(a.p, late.shift()[1]); });
  const acks = a.ws.all('s').slice(-100).map(s => s.ack); assert.ok(q - acks.at(-1) < 15, `behind by ${q - acks.at(-1)}`);
  assert.ok(acks.every((v, i) => !i || v >= acks[i - 1] - 6));
});

test('drop and come back in a match, or miss the end of it', () => {
  const w = world(), a = join(w.hub, 'private'), room = a.p.room, b = join(w.hub, 'room', { room: room.code });
  room.setReady(a.p, true); room.setReady(b.p, true); w.run(3.2); w.run(10);
  room.lost(b.p); w.run(20); assert.equal(room.sim.players[b.p.slot].auto, true);
  const ws = new Sock(); assert.equal(w.hub.back(ws, b.p.token), b.p); w.run(1);
  assert.ok(ws.last('s')); assert.ok(!ws.last('start'), 'same page still has its match');
  room.lost(b.p); while (room.playing && w.hub.tokens.has(b.p.token)) { w.run(1); }
  assert.ok(!w.hub.tokens.has(b.p.token), 'forgotten after a minute');
  const gone = new Sock(); assert.equal(w.hub.back(gone, b.p.token), null); assert.equal(gone.last('err').c, 'gone');
});

test('empty and idle rooms are cleaned up, so the server can sleep', () => {
  const w = world(), a = join(w.hub, 'private'), b = join(w.hub, 'private'); w.hub.forget(a.p); assert.equal(w.hub.rooms.size, 1);
  w.run(LIMITS.lobbyIdle / 1000 + 1); assert.equal(b.ws.last('err').c, 'idle'); assert.equal(w.hub.rooms.size + w.hub.tokens.size, 0);
});

test('limits: rooms and matches', () => {
  const w = world(), all = Array.from({ length: LIMITS.rooms }, () => join(w.hub, 'private'));
  assert.equal(join(w.hub, 'private').ws.last('err').c, 'busy');
  for (const x of all.slice(0, LIMITS.matches + 1)) { const y = join(w.hub, 'room', { room: x.p.room.code }); x.p.room.setReady(x.p, true); x.p.room.setReady(y.p, true); } w.run(3.2);
  assert.equal(w.hub.matches, LIMITS.matches);
});
