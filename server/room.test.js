import test from 'node:test';
import assert from 'node:assert/strict';
import { Hub, LIMITS } from './room.js';
import { Match, makeRoster, TICK } from './engine.js';

class Sock { constructor() { this.readyState = 1; this.got = []; } send(s) { this.got.push(JSON.parse(s)); } close() { this.readyState = 3; } last(t) { return this.got.filter(m => m.t === t).at(-1); } all(t) { return this.got.filter(m => m.t === t); } }
function world() {
  let now = 1000; const hub = new Hub(() => now);
  return { hub, run(sec, each) { for (let i = 0; i < sec / TICK; i++) { now += TICK * 1000; each?.(i); hub.tick(); } } };
}
const join = (hub, mode = 'quick', extra = {}) => { const ws = new Sock(); const p = hub.join(ws, { mode, name: 'p', look: 1, room: '', ...extra }); return { ws, p }; };

test('strangers meet in one open room, on opposite teams, and the match starts when all are ready', () => {
  const w = world(), [a, b, c, d] = Array.from({ length: 4 }, () => join(w.hub)), room = a.p.room;
  assert.equal(w.hub.rooms.size, 1); assert.equal(a.p.slot % 2, 0); assert.equal(b.p.slot % 2, 1);
  for (const x of [a, b, c]) room.setReady(x.p, true); w.run(2); assert.ok(!a.ws.last('start'));
  room.setReady(d.p, true); w.run(3.2);
  assert.equal(a.ws.last('start').you, a.p.slot); assert.equal(b.ws.last('start').roster.filter(r => !r.bot).length, 4);
  assert.deepEqual(a.ws.last('start').roster, b.ws.last('start').roster);
});
test('one player who never presses Start cannot block an open room for ever', () => {
  const w = world(), [a, b] = Array.from({ length: 4 }, () => join(w.hub));
  a.p.room.setReady(a.p, true); w.run(LIMITS.patience / 1000 + 11); assert.ok(a.ws.last('start') && b.ws.last('start'));
});
test('an open room needs 4 real players, a friends room 2', () => {
  const w = world(), open = Array.from({ length: 3 }, () => join(w.hub));
  for (const x of open) x.p.room.setReady(x.p, true); w.run(60); assert.ok(!open[0].ws.last('start')); assert.equal(open[0].ws.last('lobby').min, 4);
  const late = join(w.hub); w.run(1); assert.ok(!late.ws.last('start')); late.p.room.setReady(late.p, true); w.run(3.2); assert.ok(open[0].ws.last('start') && late.ws.last('start'));
  const a = join(w.hub, 'private'), room = a.p.room; room.setReady(a.p, true); w.run(60); assert.ok(!a.ws.last('start')); assert.equal(a.ws.last('lobby').min, 2);
  const b = join(w.hub, 'room', { room: room.code }); room.setReady(b.p, true); w.run(1); room.lost(b.p); w.run(5); assert.ok(!a.ws.last('start'), 'a dropped player does not count');
  const ws = new Sock(); w.hub.back(ws, b.p.token); room.setReady(b.p, true); w.run(3.2); assert.ok(a.ws.last('start') && ws.last('start'));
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
  const w = world(), a = join(w.hub, 'private'), b = join(w.hub); w.hub.forget(a.p); assert.equal(w.hub.rooms.size, 1);
  w.run(LIMITS.lobbyIdle / 1000 + 1); assert.equal(b.ws.last('err').c, 'idle'); assert.equal(w.hub.rooms.size + w.hub.tokens.size, 0);
});
test('limits: rooms and matches', () => {
  const w = world(), all = Array.from({ length: LIMITS.rooms }, () => join(w.hub, 'private'));
  assert.equal(join(w.hub, 'private').ws.last('err').c, 'busy');
  for (const x of all.slice(0, LIMITS.matches + 1)) { const y = join(w.hub, 'room', { room: x.p.room.code }); x.p.room.setReady(x.p, true); x.p.room.setReady(y.p, true); } w.run(3.2);
  assert.equal(w.hub.matches, LIMITS.matches);
});
