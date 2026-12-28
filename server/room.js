import { randomBytes, randomInt } from 'node:crypto';
import { Match, Bots, makeRoster, SCENES, LEVELS } from './engine.js';
import { ReceiptSigner } from './receipt.js';

export const LIMITS = {
  rooms: 30,          // rooms open at once
  matches: Number(process.env.MATCHES) || 10, // matches running at once (the free server is small; raise it on a paid one)
  rejoin: 60_000,     // a dropped player can come back to a match for this long
  lobbyIdle: 600_000, // lobbies nobody touches are closed, so the server can sleep
  least: { open: 4, friends: 2 }, // real players needed before a match starts
  patience: 15_000,   // open rooms: wait this long for players who have not pressed Start
};
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const ERR = c => ({ t: 'err', c });

export class Player {
  constructor(ws, name, look) {
    Object.assign(this, { ws, name, look, token: randomBytes(18).toString('base64url'), room: null, slot: -1, ready: false, gone: 0, sawMatch: 0, missed: null });
    this.resetInput();
  }
  resetInput() { this.queue = []; this.next = -1; this.ack = 0; this.x = this.z = 0; this.quiet = 0; this.emojiAt = 0; }
  send(msg) { if (this.ws?.readyState === 1) this.ws.send(typeof msg === 'string' ? msg : JSON.stringify(msg)); }
}

export class Room {
  constructor(hub, code, priv) {
    Object.assign(this, { hub, code, priv, slots: Array(8).fill(null), sim: null, bots: null, cd: 0, cdAt: 0, waitAt: 0, matchNo: 0, touched: hub.now() });
  }
  get players() { return this.slots.filter(Boolean); }
  get playing() { return !!this.sim; }
  get min() { return this.priv ? LIMITS.least.friends : LIMITS.least.open; }
  get enough() { return this.players.filter(p => !p.gone).length >= this.min; }

  // ---- lobby
  add(p) {
    const count = team => this.slots.filter((s, i) => s && i % 2 === team).length;
    const team = count(0) <= count(1) ? 0 : 1;
    const free = [team, team + 2, team + 4, team + 6, 0, 1, 2, 3, 4, 5, 6, 7].find(i => !this.slots[i]);
    if (free === undefined) return false;
    this.slots[free] = p; p.slot = free; p.room = this; p.ready = false; p.sawMatch = this.matchNo;
    this.lobbyChanged();
    return true;
  }
  remove(p) {
    if (this.slots[p.slot] !== p) return;
    this.slots[p.slot] = null; p.room = null;
    if (this.sim) { const s = this.sim.players[p.slot]; s.auto = true; s.in.x = s.in.z = 0; }
    if (!this.players.length) return this.hub.drop(this);
    if (!this.sim) this.lobbyChanged();
  }
  seat(p, s) {
    if (this.sim || !this.priv || this.slots[s]) return;
    this.slots[p.slot] = null; this.slots[s] = p; p.slot = s; p.ready = false;
    this.lobbyChanged();
  }
  setReady(p, on) { if (!this.sim && p.ready !== on) { p.ready = on; this.lobbyChanged(); } }

  lobbyChanged() {
    this.touched = this.hub.now();
    this.cd = 0;
    const here = this.players, ready = here.filter(p => p.ready).length;
    if (this.enough && ready === here.length) this.count(3);
    this.waitAt = this.enough && ready && !this.cd && !this.priv ? this.hub.now() + LIMITS.patience : 0;
    this.lobby();
  }
  count(n) { this.cd = n; this.cdAt = this.hub.now() + 1000; }
  lobby(only) {
    const slots = this.slots.map(p => p && { name: p.name, look: p.look, ready: p.ready });
    for (const p of only ? [only] : this.players) p.send({ t: 'lobby', room: this.code, priv: this.priv, slots, you: p.slot, cd: this.cd, min: this.min });
  }

  // ---- match
  start() {
    if (this.hub.matches >= LIMITS.matches) { for (const p of this.players) { p.ready = false; p.send(ERR('busy')); this.hub.forget(p); } return; }
    this.cd = this.waitAt = 0;
    this.matchNo++;
    this.scene = randomInt(SCENES.length);
    this.roster = makeRoster(this.slots.map(p => p && { name: p.name, look: p.look }));
    this.sim = new Match(this.roster, { scene: this.scene });
    this.bots = new Bots(this.sim, { skill: LEVELS.medium });
    this.events = [];
    for (const p of this.players) { p.resetInput(); if (p.gone) this.sim.players[p.slot].auto = true; else this.sendStart(p); }
    this.snapshot();
  }
  sendStart(p) { p.sawMatch = this.matchNo; p.send({ t: 'start', roster: this.roster, you: p.slot, scene: this.scene }); }

  input(p, m) {
    if (!this.sim || p.queue.length > 40) return;
    p.queue.push(m);
    if (p.next < 0) p.next = m.q;
    else if (m.q < p.next) p.next = Math.max(m.q, p.next - 6); // arrived late: wait a little more from now on
    else if (m.q > p.next + 20) p.next = m.q - 2;              // we fell behind: catch up
  }
  emoji(p, e) {
    const now = this.hub.now();
    if (this.sim && now - p.emojiAt > 700) { p.emojiAt = now; this.sim.emoji(p.slot, e); }
  }
  applyInput(p) {
    let a = 0, d = 0, fresh = false;
    while (p.queue.length && p.queue[0].q <= p.next) { const m = p.queue.shift(); p.x = m.x; p.z = m.z; a += m.a; d += m.d; fresh = true; }
    if (p.next >= 0) p.ack = p.next++;
    if (fresh) p.quiet = 0;
    else if (++p.quiet > 40) p.x = p.z = 0; // the game reports in at least twice a second; silence means a stalled connection
    if (p.gone) return;
    const i = p.slot, sim = this.sim;
    if (p.x || p.z || a || d) { if (fresh || !sim.players[i].auto) sim.human(i); }
    if (sim.players[i].auto) return;
    sim.move(i, p.x, p.z);
    while (a-- > 0) sim.attack(i);
    while (d-- > 0) sim.defend(i);
  }
  step() {
    const sim = this.sim;
    for (const p of this.players) this.applyInput(p);
    this.bots.update();
    sim.step();
    const ev = sim.drain();
    if (ev.length) { this.bots.onEvents(ev); this.events.push(...ev); }
    if (sim.tick % 2 === 0 || sim.phase === 'end') this.snapshot();
    if (sim.phase === 'end') this.finish();
  }
  snapshot() {
    const body = JSON.stringify({ ...this.sim.snapshot(), ev: this.events }).slice(0, -1);
    this.events = [];
    for (const p of this.players) p.send(`${body},"ack":${p.ack}}`);
  }
  finish() {
    const report = { t: 'report', ...this.sim.report() };
    this.sim = this.bots = null;
    for (const p of this.players) {
      p.ready = false;
      const mine = { ...report, receipt: this.hub.signer.sign(report, p.slot) };
      if (p.gone) p.missed = mine; else p.send(mine);
    }
    this.lobbyChanged();
  }

  // ---- connection lost / back
  lost(p) {
    p.gone = this.hub.now(); p.ws = null; p.queue = []; p.x = p.z = 0;
    if (this.sim) { const s = this.sim.players[p.slot]; s.auto = true; s.in.x = s.in.z = 0; }
    else { p.ready = false; this.lobbyChanged(); } // also stops a countdown that no longer has enough players
  }
  back(p, ws) {
    p.ws = ws; p.gone = 0; p.next = -1; p.queue = [];
    p.send({ t: 'hi', token: p.token });
    if (this.sim) this.lobby(p); else this.lobbyChanged();
    if (this.sim && p.sawMatch !== this.matchNo) this.sendStart(p);
    else if (p.missed) p.send(p.missed);
    p.missed = null;
  }

  // once per hub tick
  tick(now) {
    for (const p of this.players) if (p.gone && now - p.gone > (this.sim ? LIMITS.rejoin : LIMITS.rejoin / 3)) this.hub.forget(p);
    if (!this.players.length) return;
    if (this.sim) return this.step();
    if (this.cd && now >= this.cdAt) { if (--this.cd) { this.cdAt += 1000; this.lobby(); } else return this.start(); }
    else if (this.waitAt && now >= this.waitAt) { this.waitAt = 0; this.count(10); this.lobby(); }
    if (now - this.touched > LIMITS.lobbyIdle) for (const p of this.players) { p.send(ERR('idle')); this.hub.forget(p); }
  }
}

export class Hub {
  constructor(now = () => performance.now(), signer = new ReceiptSigner()) { this.now = now; this.signer = signer; this.rooms = new Map(); this.tokens = new Map(); }
  get matches() { let n = 0; for (const r of this.rooms.values()) n += r.playing; return n; }

  code() { let c; do c = Array.from({ length: 5 }, () => LETTERS[randomInt(LETTERS.length)]).join(''); while (this.rooms.has(c)); return c; }
  open(priv) {
    if (this.rooms.size >= LIMITS.rooms) return null;
    const r = new Room(this, this.code(), priv);
    this.rooms.set(r.code, r);
    return r;
  }
  drop(room) { this.rooms.delete(room.code); }

  join(ws, m) {
    let room;
    if (m.mode === 'room') {
      room = this.rooms.get(m.room);
      const no = !room ? 'noroom' : room.playing ? 'playing' : room.players.length >= 8 ? 'full' : '';
      if (no) return ws.send(JSON.stringify(ERR(no))), null;
    } else if (m.mode === 'quick') {
      room = [...this.rooms.values()].filter(r => !r.priv && !r.playing && r.players.length < 8).sort((a, b) => b.players.length - a.players.length)[0];
    }
    room ??= this.open(m.mode === 'private');
    if (!room) return ws.send(JSON.stringify(ERR('busy'))), null;
    const p = new Player(ws, m.name, m.look);
    this.tokens.set(p.token, p);
    p.send({ t: 'hi', token: p.token });
    room.add(p);
    return p;
  }
  back(ws, token) {
    const p = this.tokens.get(token);
    if (!p?.room) return ws.send(JSON.stringify(ERR('gone'))), null;
    const old = p.ws;
    p.room.back(p, ws);
    if (old && old !== ws) old.close(4001);
    return p;
  }
  forget(p) { this.tokens.delete(p.token); p.room?.remove(p); }
  tick() {
    const now = this.now();
    for (const r of [...this.rooms.values()]) {
      try { r.tick(now); } catch (e) { console.error('room closed after error:', e); for (const p of r.players) { p.send(ERR('gone')); this.tokens.delete(p.token); } this.drop(r); }
    }
  }
}
