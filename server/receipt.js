// A signed note saying how one player did in one match. The player's browser hands it to the login service
// (Python, ../accounts), which checks the signature, so scores on the leaderboard cannot be made up.
import { createHmac, randomBytes } from 'node:crypto';

export class ReceiptSigner {
  #key;
  constructor(key = '') { this.#key = key.length >= 32 ? key : ''; }
  get on() { return this.#key !== ''; }
  /** null when there is no key, or when the player slept through the match. */
  sign(report, slot, now = Date.now()) {
    const p = report.players[slot];
    if (!this.on || !p || p.afk > 25) return null;
    const won = report.winner < 0 ? 0 : report.winner === p.team ? 1 : -1;
    const body = Buffer.from(JSON.stringify({
      v: 1, id: randomBytes(12).toString('hex'), at: Math.floor(now / 1000), won,
      pts: p.pts, touches: p.touches, tackles: p.tackles, escapes: p.escapes, best: p.best,
    })).toString('base64url');
    return `${body}.${createHmac('sha256', this.#key).update(body).digest('hex')}`;
  }
}
