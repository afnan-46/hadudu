"""What a player can do with an account. Knows the rules; knows nothing about HTTP or SQL."""

from __future__ import annotations

import hashlib
import hmac
import re
import secrets
import time
from collections.abc import Callable
from typing import Any

from .checks import Checks
from .errors import Refused
from .progress import Progress
from .receipts import ReceiptReader, Result
from .secrets_box import PasswordHasher, TokenMint
from .store import Store, Work

DAY = 86400


class AccountService:
    """Sign up, log in, keep score."""

    __SESSION_DAYS, __SESSIONS = 60, 5
    __KEEP_RESULTS = 35 * DAY
    __SOLO_GAP = 60  # seconds; a real match against the bots takes longer
    __DHAKA = 6 * 3600  # days and weeks turn over at midnight in Dhaka
    # what: (how many tries, in how many seconds). Whole mobile networks share an address, so those limits are loose;
    # the tight one is for one address trying one user, which also means a stranger cannot lock a player out.
    # login-pair is the real wall when the address can be trusted; login-user is the backstop if it cannot (a
    # misread proxy header, a shared NAT), so one account cannot be hammered from many addresses. A real login clears both.
    __LIMITS = {
        "signup": (40, 3600), "login-pair": (8, 900), "login-user": (25, 900), "login-address": (200, 900),
        "recover-user": (10, 3600), "recover-address": (60, 3600), "google": (30, 900),
    }

    def __init__(self, store: Store, hasher: PasswordHasher | None = None, receipt_key: str = "", clock: Callable[[], float] = time.time, google: Any = None) -> None:
        self.__store = store
        self.__hasher = hasher or PasswordHasher()
        self.__google = google  # a verifier with .verify(token) -> {"sub", "name"}; None when Google sign-in is off
        self.__clock = clock
        with store.work() as work:
            self.__pepper = work.setting("address-pepper").encode()
            self.__receipts = ReceiptReader(receipt_key or work.setting("receipt-key"))

    # ---- account
    def sign_up(self, data: dict[str, Any], address: str) -> dict[str, Any]:
        user = Checks.user(data.get("user"))
        password = Checks.new_password(data.get("password"), user)
        name, look = Checks.name(data.get("name")) or user[:14], Checks.look(data.get("look"))
        now = self.__now()
        self.__spend(now, ("signup", address))
        recovery, hashed = TokenMint.recovery(), self.__hasher.hash(password)
        with self.__store.work() as work:
            id = work.add_player(user, hashed, TokenMint.recovery_fingerprint(recovery), name, look, now)
            if id is None:
                raise Refused("user_taken", 409)
            return {"token": self.__new_session(work, id, now), "recovery": recovery, "me": self.__card(work.player(id))}

    def log_in(self, data: dict[str, Any], address: str) -> dict[str, Any]:
        user, password = Checks.user(data.get("user")), Checks.password(data.get("password"))
        now = self.__now()
        pair = f"{user}|{address}"
        self.__spend(now, ("login-pair", pair), ("login-user", user), ("login-address", address))
        with self.__store.work() as work:
            player = work.player_by_user(user)
        if not self.__hasher.verify(password, player and player["password"]):
            raise Refused("wrong_login", 401)
        with self.__store.work() as work:
            work.forget_attempts(self.__key("login-pair", pair))
            work.forget_attempts(self.__key("login-user", user))
            work.sweep(now, self.__KEEP_RESULTS)
            player = work.player(player["id"])
            if not player:
                raise Refused("wrong_login", 401)
            return {"token": self.__new_session(work, player["id"], now), "me": self.__card(player)}

    def recover(self, data: dict[str, Any], address: str) -> dict[str, Any]:
        """The code from sign-up sets a new password, logs every other device out and gives a new code."""
        user = Checks.user(data.get("user"))
        code = data.get("code") if isinstance(data.get("code"), str) else ""
        password = Checks.new_password(data.get("password"), user)
        now = self.__now()
        self.__spend(now, ("recover-user", user), ("recover-address", address))
        given, recovery, hashed = TokenMint.recovery_fingerprint(code[:64]), TokenMint.recovery(), self.__hasher.hash(password)
        with self.__store.work() as work:
            player = work.player_by_user(user)
            if not hmac.compare_digest(given, player["recovery"] if player else "0" * 64) or not player:
                raise Refused("wrong_code", 401)
            work.set_secrets(player["id"], hashed, TokenMint.recovery_fingerprint(recovery))
            work.end_all_sessions(player["id"])
            work.forget_attempts(self.__key("login-pair", f"{user}|{address}"))
            return {"token": self.__new_session(work, player["id"], now), "recovery": recovery, "me": self.__card(player)}

    def sign_in_with_google(self, data: dict[str, Any], address: str) -> dict[str, Any]:
        """Google vouches for who the player is; we only keep their score. No password of ours is ever involved."""
        token = data.get("credential")
        if self.__google is None or not isinstance(token, str) or not token:
            raise Refused("bad_login", 401)
        now = self.__now()
        self.__spend(now, ("google", address))
        try:
            who = self.__google.verify(token)
        except Refused:
            raise
        except Exception:
            raise Refused("bad_login", 401) from None
        sub = who.get("sub")
        if not isinstance(sub, str) or not sub:
            raise Refused("bad_login", 401)
        name = Checks.name(data.get("name")) or Checks.name(who.get("name"))
        look = Checks.look(data.get("look"))
        with self.__store.work() as work:
            work.sweep(now, self.__KEEP_RESULTS)
            player = work.player_by_google(sub)
            if not player:  # first time: take the name and face they picked, falling back to the Google name
                work.add_google_player(sub, self.__fresh_handle(work, name), name or "পালোয়ান", look, now)
                player = work.player_by_google(sub)
            return {"token": self.__new_session(work, player["id"], now), "me": self.__card(player)}

    def log_out(self, token: str) -> dict[str, Any]:
        with self.__store.work() as work:
            work.end_session(TokenMint.fingerprint(token))
        return {}

    def me(self, token: str) -> dict[str, Any]:
        with self.__store.work() as work:
            return {"me": self.__card(self.__who(work, token))}

    def dress(self, token: str, data: dict[str, Any]) -> dict[str, Any]:
        with self.__store.work() as work:
            player = self.__who(work, token)
            work.dress(player["id"], Checks.name(data.get("name")) or player["name"], Checks.look(data.get("look")))
            return {"me": self.__card(work.player(player["id"]))}

    def delete(self, token: str, data: dict[str, Any]) -> dict[str, Any]:
        """Removes the player, their results and their sessions for good. A password account must type it again."""
        with self.__store.work() as work:
            player = self.__who(work, token)
        if player["password"] is not None:  # a Google account has none, and its valid token is proof enough
            now = self.__now()
            self.__spend(now, ("login-pair", f"{player['user']}|delete"))
            if not self.__hasher.verify(Checks.password(data.get("password")), player["password"]):
                raise Refused("wrong_login", 401)
        with self.__store.work() as work:
            work.remove_player(player["id"])
        return {}

    # ---- playing
    def add_match(self, token: str, data: dict[str, Any]) -> dict[str, Any]:
        """An online match comes with a signed receipt. A solo one is taken on trust: it earns less, and never counts for the leaderboard."""
        now = self.__now()
        if "receipt" in data:
            result = self.__receipts.read(data["receipt"], now)
        else:
            level = data.get("level")
            if level not in ("low", "medium", "high"):
                raise Refused("bad_result")
            result = Result.read(secrets.token_hex(12), data, level)
        with self.__store.work() as work:
            player = self.__who(work, token)
            before = {b["id"] for b in Progress.badges(player) if b["have"] >= b["need"]}
            title = Progress.title(player["xp"])["n"]
            xp = Progress.points(result)
            if result.online:
                if not work.add_result(result.id, player["id"], now, xp, result.won > 0):
                    raise Refused("used_receipt", 409)
            elif now - player["last_solo"] < self.__SOLO_GAP:
                raise Refused("too_soon", 429)
            else:
                player["last_solo"] = now
            self.__count(player, result, xp, self.__day(now))
            work.save_totals(player)
            card = self.__card(player)
        new = [b for b in card["badges"] if b["have"] >= b["need"] and b["id"] not in before]
        return {"me": card, "xp": xp, "badges": new, "promoted": card["title"]["n"] > title}

    def top(self) -> dict[str, Any]:
        """This week's best, online matches only. The week starts on Saturday."""
        now = self.__now()
        day = self.__day(now)
        start = (day - (day + 5) % 7) * DAY - self.__DHAKA  # day 0 was a Thursday
        with self.__store.work() as work:
            rows = work.top(start, 20)
        return {"top": [{"user": r["user"], "name": r["name"], "look": r["look"], "title": Progress.title(r["total"])["name"], "xp": r["xp"], "wins": r["wins"], "matches": r["matches"]} for r in rows],
                "ends": start + 7 * DAY}

    # ---- private parts
    def __now(self) -> int:
        return int(self.__clock())

    def __day(self, now: int) -> int:
        return (now + self.__DHAKA) // DAY

    def __key(self, what: str, who: str) -> str:
        """Addresses are only ever stored as keyed fingerprints, and swept after a day."""
        return what + ":" + hmac.new(self.__pepper, who.encode(), hashlib.sha256).hexdigest()[:24]

    def __spend(self, now: int, *whats: tuple[str, str]) -> None:
        """Counts one try against each limit first, so many tries at once cannot slip through."""
        with self.__store.work() as work:
            for what, who in whats:
                most, seconds = self.__LIMITS[what]
                if work.attempts(self.__key(what, who), now - seconds) >= most:
                    raise Refused("slow_down", 429)
            for what, who in whats:
                work.add_attempt(self.__key(what, who), now)

    def __fresh_handle(self, work: Work, name: str) -> str:
        """A Google player still gets a short @handle, made up from their name so it reads nicely, kept unique."""
        base = (re.sub(r"[^a-z0-9_]", "", (name or "").lower())[:10] or "khelowar")
        for _ in range(50):
            handle = (base + secrets.token_hex(3))[:16]
            if not work.player_by_user(handle):
                return handle
        return ("k" + secrets.token_hex(8))[:16]

    def __new_session(self, work: Work, player: int, now: int) -> str:
        token = TokenMint.session()
        work.add_session(TokenMint.fingerprint(token), player, now + self.__SESSION_DAYS * DAY, self.__SESSIONS)
        return token

    def __who(self, work: Work, token: str) -> dict[str, Any]:
        player = work.player_by_session(TokenMint.fingerprint(token), self.__now()) if token else None
        if not player:
            raise Refused("log_in", 401)
        return player

    @staticmethod
    def __count(player: dict[str, Any], r: Result, xp: int, day: int) -> None:
        won = r.won > 0
        player["xp"] += xp
        player["matches"] += 1
        player["wins"] += won
        for key in ("pts", "touches", "tackles", "escapes"):
            player[key] += getattr(r, key)
        player["best"] = max(player["best"], r.best)
        player["high_wins"] += won and r.level == "high"
        if r.online:
            player["online"] += 1
            player["online_wins"] += won
            player["streak"] = player["streak"] + 1 if won else 0
            player["best_streak"] = max(player["best_streak"], player["streak"])
        if day != player["last_day"]:
            player["days"] = player["days"] + 1 if day == player["last_day"] + 1 else 1
            player["best_days"] = max(player["best_days"], player["days"])
            player["last_day"] = day

    def __card(self, p: dict[str, Any]) -> dict[str, Any]:
        """The only view of a player that leaves the service: no password, recovery code or row id."""
        seen = ("user", "name", "look", "xp", "matches", "wins", "online", "online_wins", "pts", "touches", "tackles", "escapes", "best", "streak", "best_streak")
        fresh = self.__day(self.__now()) - p["last_day"] <= 1
        return {**{k: p[k] for k in seen}, "days": p["days"] if fresh else 0, "title": Progress.title(p["xp"]), "badges": Progress.badges(p)}
