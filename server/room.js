import { randomBytes, randomInt } from 'node:crypto';
import { Match, Bots, makeRoster, SCENES, LEVELS } from './engine.js';
import { ReceiptSigner } from './receipt.js';

export const LIMITS = {
  rooms: 30,          // rooms open at once
  matches: Number(process.env.MATCHES) || 10, // matches running at once (the free server is small; raise it on a paid one)
  rejoin: 60_000,     // a dropped player can come back to a live match for this long
  lobbyGrace: 5_000,  // private lobby brief grace for Wi-Fi <-> mobile handoffs (zero grace in queue / ready check)
  lobbyIdle: 600_000, // idle lobbies nobody touches are closed, so the server can sleep
  readyCheck: 10_000, // quick-play ready-check window once 4 live players are matched
  reportKeep: 60_000, // keep missed end-of-match reports by token without occupying a lobby seat
  pingMs: 5_000,      // heartbeat ping interval
  pingTimeoutMs: 10_000, // drop half-open/offline connections quickly
  least: { open: 4, friends: 2 }, // real players needed before a match starts
};
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const ERR = c => ({ t: 'err', c });

export class Player {
  constructor(ws, name, look, { ip = '', deviceId = '', mode = 'quick' } = {}) {
    Object.assign(this, {
      ws, name, look, ip, deviceId, priv: mode !== 'quick',
      token: randomBytes(18).toString('base64url'),
      room: null, queued: false, slot: -1, ready: false, gone: 0, sawMatch: 0, missed: null,
    });
    this.resetInput();
  }
  resetInput() { this.queue = []; this.next = -1; this.ack = 0; this.x = this.z = 0; this.quiet = 0; this.emojiAt = 0; }
  send(msg) { if (this.ws?.readyState === 1) this.ws.send(typeof msg === 'string' ? msg : JSON.stringify(msg)); }
}

export class Room {
  constructor(hub, code, priv, readyCheck = false) {
    Object.assign(this, {
      hub, code, priv, readyCheck,
      slots: Array(8).fill(null), sim: null, bots: null,
      cd: 0, cdAt: 0, matchNo: 0, touched: hub.now(),
    });
  }
  get players() { return this.slots.filter(Boolean); }
  get livePlayers() { return this.slots.filter(p => p && !p.gone); }
  get playing() { return !!this.sim; }
  get min() { return this.priv ? LIMITS.least.friends : LIMITS.least.open; }
  get enough() { return this.livePlayers.length >= this.min; }

  // ---- lobby
  add(p) {
    const count = team => this.slots.filter((s, i) => s && i % 2 === team).length;
    const team = count(0) <= count(1) ? 0 : 1;
    const free = [team, team + 2, team + 4, team + 6, 0, 1, 2, 3, 4, 5, 6, 7].find(i => !this.slots[i]);
    if (free === undefined) return false;
    this.slots[free] = p; p.slot = free; p.room = this; p.queued = false; p.sawMatch = this.matchNo;
    if (!this.readyCheck) p.ready = false;
    if (!this.readyCheck) this.lobbyChanged();
    return true;
  }
  beginReadyCheck() {
    this.touched = this.hub.now();
    this.readyCheck = true;
    const live = this.livePlayers;
    if (live.length >= this.min && live.every(p => p.ready)) return this.start();
    this.count(Math.ceil(LIMITS.readyCheck / 1000));
    this.lobby();
  }
  remove(p, { requeue = true } = {}) {
    if (this.slots[p.slot] !== p) return;
    this.slots[p.slot] = null; p.room = null;
    if (this.sim) { const s = this.sim.players[p.slot]; s.auto = true; s.in.x = s.in.z = 0; }
    if (!this.players.length) return this.hub.drop(this);
    if (this.sim) return;
    if (this.readyCheck && requeue) return this.cancelReadyCheck();
    this.lobbyChanged();
  }
  cancelReadyCheck() {
    const keep = this.livePlayers;
    const gone = this.players.filter(p => p.gone);
    for (const p of gone) this.hub.forget(p, { requeue: false });
    if (!this.hub.rooms.has(this.code)) return;
    this.readyCheck = false; this.cd = 0;
    for (const p of keep) {
      this.slots[p.slot] = null;
      p.room = null; p.slot = -1;
    }
    this.hub.drop(this);
    this.hub.requeueFront(keep);
  }
  seat(p, s) {
    if (this.sim || !this.priv || this.slots[s]) return;
    this.slots[p.slot] = null; this.slots[s] = p; p.slot = s; p.ready = false;
    this.lobbyChanged();
  }
  setReady(p, on) {
    if (this.sim) return;
    if (!this.priv && !this.readyCheck && on && this.livePlayers.length < this.min) {
      this.slots[p.slot] = null; p.room = null; p.slot = -1; p.ready = true;
      if (!this.players.length) this.hub.drop(this);
      else this.lobbyChanged();
      this.hub.enqueue(p, true);
      return;
    }
    if (p.ready === on) return;
    p.ready = on;
    if (this.readyCheck) {
      const live = this.livePlayers;
      if (live.length >= this.min && live.every(x => x.ready)) return this.start();
      this.touched = this.hub.now();
      this.lobby();
      return;
    }
    this.lobbyChanged();
  }

  lobbyChanged() {
    this.touched = this.hub.now();
    this.cd = 0;
    const live = this.livePlayers, ready = live.filter(p => p.ready).length;
    if (this.enough && ready === live.length) {
      if (!this.priv) return this.start();
      this.count(3);
    }
    this.lobby();
  }
  count(n) { this.cd = n; this.cdAt = this.hub.now() + 1000; }
  lobby(only) {
    const slots = this.slots.map(p => p && (p.gone ? { name: p.name, look: p.look, ready: false, gone: true } : { name: p.name, look: p.look, ready: p.ready }));
    for (const p of only ? [only] : this.players) p.send({ t: 'lobby', room: this.code, priv: this.priv, slots, you: p.slot, cd: this.cd, min: this.min });
  }

  // ---- match
  start() {
    if (this.hub.matches >= LIMITS.matches) {
      for (const p of [...this.players]) { p.ready = false; p.send(ERR('busy')); this.hub.forget(p); }
      return;
    }
    this.readyCheck = false; this.cd = 0;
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
    for (const p of [...this.players]) {
      p.ready = false;
      const mine = { ...report, receipt: this.hub.signer.sign(report, p.slot) };
      if (p.gone) {
        // Never keep an offline player sitting as a ghost in the post-match lobby.
        this.hub.saveMissed(p.token, mine);
        this.hub.forget(p);
      } else {
        p.send(mine);
      }
    }
    if (!this.players.length) return;
    this.lobbyChanged();
  }

  // ---- connection lost / back
  lost(p) {
    p.gone = this.hub.now(); p.ws = null; p.queue = []; p.x = p.z = 0;
    if (this.sim) {
      const s = this.sim.players[p.slot]; s.auto = true; s.in.x = s.in.z = 0;
      return;
    }
    // Zero grace in quick-play ready checks and post-match open rooms.
    if (!this.priv) return this.hub.forget(p);
    p.ready = false;
    this.lobbyChanged();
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
    for (const p of [...this.players]) {
      if (!p.gone) continue;
      const grace = this.sim ? LIMITS.rejoin : this.priv ? LIMITS.lobbyGrace : 0;
      if (now - p.gone > grace) this.hub.forget(p);
    }
    if (!this.players.length) return;
    if (this.sim) return this.step();
    if (this.cd && now >= this.cdAt) {
      if (--this.cd) { this.cdAt += 1000; this.lobby(); return; }
      if (this.readyCheck) return this.expireReadyCheck();
      return this.start();
    }
    if (now - this.touched > LIMITS.lobbyIdle) {
      for (const p of [...this.players]) { p.send(ERR('idle')); this.hub.forget(p); }
    }
  }
  expireReadyCheck() {
    const keep = [], drop = [];
    for (const p of this.players) (p.ready && !p.gone ? keep : drop).push(p);
    for (const p of drop) { p.send(ERR('idle')); this.hub.forget(p, { requeue: false }); }
    if (!this.hub.rooms.has(this.code)) return;
    this.readyCheck = false; this.cd = 0;
    for (const p of keep) { this.slots[p.slot] = null; p.room = null; p.slot = -1; }
    this.hub.drop(this);
    this.hub.requeueFront(keep);
  }
}

export class Hub {
  constructor(now = () => performance.now(), signer = new ReceiptSigner()) {
    this.now = now;
    this.signer = signer;
    this.rooms = new Map();
    this.tokens = new Map();
    this.queue = [];            // live quick-play players waiting for 4
    this.byDevice = new Map();  // deviceId -> Player (1 active session globally)
    this.quickIps = new Map();  // ip -> Player (1 active Quick Play session per IP)
    this.missedReports = new Map(); // token -> { report, at }
  }
  get matches() { let n = 0; for (const r of this.rooms.values()) n += r.playing; return n; }

  code() { let c; do c = Array.from({ length: 5 }, () => LETTERS[randomInt(LETTERS.length)]).join(''); while (this.rooms.has(c)); return c; }
  open(priv, readyCheck = false) {
    if (this.rooms.size >= LIMITS.rooms) return null;
    const r = new Room(this, this.code(), priv, readyCheck);
    this.rooms.set(r.code, r);
    return r;
  }
  drop(room) { this.rooms.delete(room.code); }

  saveMissed(token, report) { this.missedReports.set(token, { report, at: this.now() }); }

  registerIdentity(p) {
    if (p.deviceId) this.byDevice.set(p.deviceId, p);
    if (!p.priv && p.ip) this.quickIps.set(p.ip, p);
  }
  unregisterIdentity(p) {
    if (p.deviceId && this.byDevice.get(p.deviceId) === p) this.byDevice.delete(p.deviceId);
    if (p.ip && this.quickIps.get(p.ip) === p) this.quickIps.delete(p.ip);
  }

  evictDuplicate(ws, old, { deviceId = '' } = {}) {
    if (!old) return null;
    const kick = prev => {
      if (!prev || prev === ws) return;
      if (prev.readyState === 1) prev.send(JSON.stringify(ERR('replaced')));
      prev.close(4001);
    };
    // If the existing session is inside a live match, move the player's socket onto it instead of creating a ghost.
    if (old.room?.playing) {
      const prevWs = old.ws;
      if (deviceId && deviceId !== old.deviceId) {
        if (old.deviceId && this.byDevice.get(old.deviceId) === old) this.byDevice.delete(old.deviceId);
        old.deviceId = deviceId;
        this.byDevice.set(deviceId, old);
      }
      old.sawMatch = -1; // force sending 'start' so the new browser loads the live match
      old.room.back(old, ws);
      kick(prevWs);
      return old;
    }
    kick(old.ws);
    this.forget(old);
    return null;
  }

  join(ws, m, meta = {}) {
    const ip = meta.ip || '';
    const deviceId = meta.deviceId || '';

    // 1. Enforce 1 active session per device globally, and 1 active Quick Play session per IP.
    const dupDevice = deviceId ? this.byDevice.get(deviceId) : null;
    if (dupDevice) {
      const rejoined = this.evictDuplicate(ws, dupDevice, { deviceId });
      if (rejoined) return rejoined;
    }
    if (m.mode === 'quick' && ip) {
      const dupIp = this.quickIps.get(ip);
      if (dupIp) {
        const rejoined = this.evictDuplicate(ws, dupIp, { deviceId });
        if (rejoined) return rejoined;
      }
    }

    if (m.mode === 'quick') {
      const p = new Player(ws, m.name, m.look, { ip, deviceId, mode: 'quick' });
      this.tokens.set(p.token, p);
      this.registerIdentity(p);
      p.send({ t: 'hi', token: p.token });
      this.enqueue(p, false);
      return p;
    }

    let room;
    if (m.mode === 'room') {
      room = this.rooms.get(m.room);
      const no = !room ? 'noroom' : room.playing ? 'playing' : room.players.length >= 8 ? 'full' : '';
      if (no) return ws.send(JSON.stringify(ERR(no))), null;
    }
    room ??= this.open(m.mode === 'private');
    if (!room) return ws.send(JSON.stringify(ERR('busy'))), null;
    const p = new Player(ws, m.name, m.look, { ip, deviceId, mode: m.mode });
    this.tokens.set(p.token, p);
    this.registerIdentity(p);
    p.send({ t: 'hi', token: p.token });
    room.add(p);
    return p;
  }

  // ---- matchmaking queue (Quick Play)
  enqueue(p, front = false) {
    if (p.gone || p.queued) return;
    p.queued = true; p.room = null; p.slot = -1;
    if (front) this.queue.unshift(p);
    else this.queue.push(p);
    this.matchQueue();
    if (p.queued) this.broadcastQueue();
  }
  requeueFront(players) {
    if (!players.length) return;
    for (let i = players.length - 1; i >= 0; i--) {
      const p = players[i];
      if (!p.gone) { p.queued = true; p.room = null; p.slot = -1; this.queue.unshift(p); }
    }
    this.matchQueue();
    this.broadcastQueue();
  }
  dequeue(p) {
    const idx = this.queue.indexOf(p);
    if (idx < 0) return;
    this.queue.splice(idx, 1);
    p.queued = false;
    this.broadcastQueue();
  }
  broadcastQueue() {
    const view = this.queue.slice(0, LIMITS.least.open);
    const baseSlots = Array(8).fill(null);
    view.forEach((p, i) => { baseSlots[i] = { name: p.name, look: p.look, ready: p.ready }; });
    for (let i = 0; i < this.queue.length; i++) {
      const p = this.queue[i];
      if (i < LIMITS.least.open) {
        p.send({ t: 'lobby', room: 'QUEUE', priv: false, slots: baseSlots, you: i, cd: 0, min: LIMITS.least.open });
      } else {
        const slots = Array(8).fill(null);
        slots[0] = { name: p.name, look: p.look, ready: p.ready };
        p.send({ t: 'lobby', room: 'QUEUE', priv: false, slots, you: 0, cd: 0, min: LIMITS.least.open });
      }
    }
  }
  matchQueue() {
    // Purge any closed/gone players before forming a match so ghosts never enter Ready Check.
    this.queue = this.queue.filter(p => !p.gone && p.ws?.readyState === 1);
    while (this.queue.length >= LIMITS.least.open) {
      if (this.rooms.size >= LIMITS.rooms) return;
      const room = this.open(false, true);
      if (!room) return;
      const batch = this.queue.splice(0, LIMITS.least.open);
      for (const p of batch) room.add(p);
      room.beginReadyCheck();
    }
  }
  setReady(p, on) {
    if (p.queued) {
      if (p.ready === on) return;
      p.ready = on;
      this.broadcastQueue();
      return;
    }
    p.room?.setReady(p, on);
  }
  lost(p) {
    if (p.queued) return this.forget(p); // 0s grace in queue
    p.room?.lost(p);
  }
  back(ws, token) {
    const p = this.tokens.get(token);
    if (!p?.room) {
      const missed = this.missedReports.get(token);
      if (missed) {
        this.missedReports.delete(token);
        ws.send(JSON.stringify(missed.report));
      }
      ws.send(JSON.stringify(ERR('gone')));
      return null;
    }
    const old = p.ws;
    p.room.back(p, ws);
    if (old && old !== ws) old.close(4001);
    return p;
  }
  forget(p, opts) {
    this.tokens.delete(p.token);
    this.unregisterIdentity(p);
    if (p.queued) this.dequeue(p);
    p.room?.remove(p, opts);
  }
  tick() {
    const now = this.now();
    for (const [token, m] of this.missedReports) {
      if (now - m.at > LIMITS.reportKeep) this.missedReports.delete(token);
    }
    // Safety sweep: never allow dead sockets to linger in queue.
    const before = this.queue.length;
    for (const p of [...this.queue]) {
      if (p.gone || (p.ws && p.ws.readyState !== 1)) this.forget(p);
    }
    if (this.queue.length !== before) this.matchQueue();
    for (const r of [...this.rooms.values()]) {
      try { r.tick(now); } catch (e) {
        console.error('room closed after error:', e);
        for (const p of r.players) { p.send(ERR('gone')); this.tokens.delete(p.token); this.unregisterIdentity(p); }
        this.drop(r);
      }
    }
    if (this.queue.length >= LIMITS.least.open) this.matchQueue();
  }
}
