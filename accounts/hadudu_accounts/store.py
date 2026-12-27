"""The database. Every SQL statement in the service is in this file, and every value goes in as a parameter."""

from __future__ import annotations

import secrets
import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path
from typing import Any

_SCHEMA = """
CREATE TABLE IF NOT EXISTS setting (name TEXT PRIMARY KEY, value TEXT NOT NULL) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS player (
  id INTEGER PRIMARY KEY, google TEXT UNIQUE, user TEXT UNIQUE, password TEXT, recovery TEXT,
  name TEXT NOT NULL, look INTEGER NOT NULL, made INTEGER NOT NULL,
  xp INTEGER NOT NULL DEFAULT 0, matches INTEGER NOT NULL DEFAULT 0, wins INTEGER NOT NULL DEFAULT 0,
  online INTEGER NOT NULL DEFAULT 0, online_wins INTEGER NOT NULL DEFAULT 0, high_wins INTEGER NOT NULL DEFAULT 0,
  pts INTEGER NOT NULL DEFAULT 0, touches INTEGER NOT NULL DEFAULT 0, tackles INTEGER NOT NULL DEFAULT 0,
  escapes INTEGER NOT NULL DEFAULT 0, best INTEGER NOT NULL DEFAULT 0,
  streak INTEGER NOT NULL DEFAULT 0, best_streak INTEGER NOT NULL DEFAULT 0,
  days INTEGER NOT NULL DEFAULT 0, best_days INTEGER NOT NULL DEFAULT 0, last_day INTEGER NOT NULL DEFAULT 0,
  last_solo INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS session (
  token TEXT PRIMARY KEY, player INTEGER NOT NULL REFERENCES player(id) ON DELETE CASCADE, ends INTEGER NOT NULL
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS session_player ON session(player);
CREATE TABLE IF NOT EXISTS result (
  id TEXT PRIMARY KEY, player INTEGER NOT NULL REFERENCES player(id) ON DELETE CASCADE,
  at INTEGER NOT NULL, xp INTEGER NOT NULL, won INTEGER NOT NULL
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS result_at ON result(at);
CREATE TABLE IF NOT EXISTS attempt (what TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS attempt_what ON attempt(what, at);
"""


class Store:
    """One SQLite file. Callers get the methods below and never a connection."""

    __slots__ = ("__path",)

    def __init__(self, path: str | Path) -> None:
        self.__path = str(path)
        Path(self.__path).parent.mkdir(parents=True, exist_ok=True)
        db = self.__open()
        try:
            db.executescript(_SCHEMA)
        finally:
            db.close()

    def __open(self) -> sqlite3.Connection:
        db = sqlite3.connect(self.__path, timeout=10, isolation_level=None)
        db.row_factory = sqlite3.Row
        db.execute("PRAGMA foreign_keys = ON")
        return db

    @contextmanager
    def work(self) -> Iterator[Work]:
        """All or nothing: an error inside the block undoes everything done in it."""
        db = self.__open()
        try:
            db.execute("BEGIN IMMEDIATE")
            try:
                yield Work(db)
            except BaseException:
                db.execute("ROLLBACK")
                raise
            db.execute("COMMIT")
        finally:
            db.close()


class Work:
    """What can be done inside one transaction."""

    __slots__ = ("__db",)
    __TOTALS = ("xp", "matches", "wins", "online", "online_wins", "high_wins", "pts", "touches", "tackles", "escapes",
                "best", "streak", "best_streak", "days", "best_days", "last_day", "last_solo")

    def __init__(self, db: sqlite3.Connection) -> None:
        self.__db = db

    def __one(self, sql: str, *values: Any) -> dict[str, Any] | None:
        row = self.__db.execute(sql, values).fetchone()
        return dict(row) if row else None

    # ---- settings
    def setting(self, name: str) -> str:
        """A random secret made the first time it is asked for, then always the same."""
        self.__db.execute("INSERT OR IGNORE INTO setting VALUES (?, ?)", (name, secrets.token_hex(32)))
        return self.__db.execute("SELECT value FROM setting WHERE name = ?", (name,)).fetchone()[0]

    # ---- players
    def add_player(self, user: str, password: str, recovery: str, name: str, look: int, now: int) -> int | None:
        """None when the user name is taken."""
        done = self.__db.execute(
            "INSERT INTO player (user, password, recovery, name, look, made) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(user) DO NOTHING",
            (user, password, recovery, name, look, now))
        return done.lastrowid if done.rowcount else None

    def player(self, id: int) -> dict[str, Any] | None:
        return self.__one("SELECT * FROM player WHERE id = ?", id)

    def player_by_user(self, user: str) -> dict[str, Any] | None:
        return self.__one("SELECT * FROM player WHERE user = ?", user)

    def add_google_player(self, google: str, user: str, name: str, look: int, now: int) -> int | None:
        """A player who signs in with Google: no password of ours. None when this Google account already has one."""
        done = self.__db.execute(
            "INSERT INTO player (google, user, name, look, made) VALUES (?, ?, ?, ?, ?) ON CONFLICT(google) DO NOTHING",
            (google, user, name, look, now))
        return done.lastrowid if done.rowcount else None

    def player_by_google(self, google: str) -> dict[str, Any] | None:
        return self.__one("SELECT * FROM player WHERE google = ?", google)

    def dress(self, id: int, name: str, look: int) -> None:
        self.__db.execute("UPDATE player SET name = ?, look = ? WHERE id = ?", (name, look, id))

    def set_secrets(self, id: int, password: str, recovery: str) -> None:
        self.__db.execute("UPDATE player SET password = ?, recovery = ? WHERE id = ?", (password, recovery, id))

    def save_totals(self, player: dict[str, Any]) -> None:
        self.__db.execute(f"UPDATE player SET {', '.join(f'{k} = :{k}' for k in self.__TOTALS)} WHERE id = :id", player)

    def remove_player(self, id: int) -> None:
        self.__db.execute("DELETE FROM player WHERE id = ?", (id,))

    # ---- sessions
    def add_session(self, token: str, player: int, ends: int, keep: int) -> None:
        """Keeps the newest `keep` sessions of a player, so old phones drop off by themselves."""
        self.__db.execute("INSERT INTO session VALUES (?, ?, ?)", (token, player, ends))
        self.__db.execute(
            "DELETE FROM session WHERE player = ? AND token NOT IN (SELECT token FROM session WHERE player = ? ORDER BY ends DESC, token = ? DESC LIMIT ?)",
            (player, player, token, keep))

    def player_by_session(self, token: str, now: int) -> dict[str, Any] | None:
        return self.__one("SELECT player.* FROM session JOIN player ON player.id = session.player WHERE token = ? AND ends > ?", token, now)

    def end_session(self, token: str) -> None:
        self.__db.execute("DELETE FROM session WHERE token = ?", (token,))

    def end_all_sessions(self, player: int) -> None:
        self.__db.execute("DELETE FROM session WHERE player = ?", (player,))

    # ---- results
    def add_result(self, id: str, player: int, at: int, xp: int, won: bool) -> bool:
        """False when this match was already counted, for anybody."""
        return self.__db.execute("INSERT OR IGNORE INTO result VALUES (?, ?, ?, ?, ?)", (id, player, at, xp, won)).rowcount == 1

    def top(self, since: int, count: int) -> list[dict[str, Any]]:
        rows = self.__db.execute(
            """SELECT player.id, user, name, look, player.xp AS total, SUM(result.xp) AS xp, SUM(won) AS wins, COUNT(*) AS matches
               FROM result JOIN player ON player.id = result.player WHERE at >= ?
               GROUP BY player.id ORDER BY SUM(result.xp) DESC, MIN(at), player.id LIMIT ?""", (since, count))
        return [dict(r) for r in rows]

    # ---- attempts, for rate limits
    def attempts(self, what: str, since: int) -> int:
        return self.__db.execute("SELECT COUNT(*) FROM attempt WHERE what = ? AND at > ?", (what, since)).fetchone()[0]

    def add_attempt(self, what: str, now: int) -> None:
        """Clears this key's spent tries first, so the table cannot grow without a successful login to sweep it."""
        self.__db.execute("DELETE FROM attempt WHERE what = ? AND at < ?", (what, now - 86400))
        self.__db.execute("INSERT INTO attempt VALUES (?, ?)", (what, now))

    def forget_attempts(self, what: str) -> None:
        self.__db.execute("DELETE FROM attempt WHERE what = ?", (what,))

    def sweep(self, now: int, keep_results: int) -> None:
        self.__db.execute("DELETE FROM attempt WHERE at < ?", (now - 86400,))
        self.__db.execute("DELETE FROM session WHERE ends < ?", (now,))
        self.__db.execute("DELETE FROM result WHERE at < ?", (now - keep_results,))
