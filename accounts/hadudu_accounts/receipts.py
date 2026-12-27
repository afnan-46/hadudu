"""Checks the signed match results that the match server (server/receipt.js) hands to players."""

from __future__ import annotations

import base64
import binascii
import hashlib
import hmac
import json
from dataclasses import dataclass
from typing import Any

from .checks import Checks
from .errors import Refused


@dataclass(frozen=True, slots=True)
class Result:
    """How one player did in one match."""

    id: str
    won: int  # 1 won, 0 draw, -1 lost
    pts: int
    touches: int
    tackles: int
    escapes: int
    best: int
    level: str = "online"

    @property
    def online(self) -> bool:
        return self.level == "online"

    @classmethod
    def read(cls, id: str, data: dict[str, Any], level: str = "online") -> Result:
        """Caps are above anything seen in real matches, so a made-up solo score cannot be absurd."""
        won = data.get("won")
        return cls(
            id=id, level=level, won=won if type(won) is int and won in (-1, 0, 1) else -1,
            pts=Checks.count(data.get("pts"), 40), touches=Checks.count(data.get("touches"), 40),
            tackles=Checks.count(data.get("tackles"), 15), escapes=Checks.count(data.get("escapes"), 20),
            best=Checks.count(data.get("best"), 4),
        )


class ReceiptReader:
    """Holds the key shared with the match server and never gives it out."""

    __slots__ = ("__key",)
    __GOOD_FOR = 7 * 86400

    def __init__(self, key: str) -> None:
        if len(key) < 32:
            raise ValueError("the receipt key must be at least 32 characters")
        self.__key = key.encode()

    def read(self, receipt: Any, now: int) -> Result:
        if not isinstance(receipt, str) or not receipt.isascii() or len(receipt) > 1000 or receipt.count(".") != 1:
            raise Refused("bad_receipt")
        body, signature = receipt.split(".")
        if not hmac.compare_digest(hmac.new(self.__key, body.encode(), hashlib.sha256).hexdigest(), signature):
            raise Refused("bad_receipt")
        try:
            data = json.loads(base64.urlsafe_b64decode(body + "=" * (-len(body) % 4)))
            made, id = int(data["at"]), str(data["id"])
        except (binascii.Error, ValueError, KeyError, TypeError):
            raise Refused("bad_receipt") from None
        if data.get("v") != 1 or not -600 < now - made < self.__GOOD_FOR:
            raise Refused("old_receipt")
        return Result.read(id, data)
