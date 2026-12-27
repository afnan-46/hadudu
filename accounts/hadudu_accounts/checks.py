"""Everything a player types is checked here before anything else sees it."""

from __future__ import annotations

import re
import unicodedata
from typing import Any

from .errors import Refused

LOOKS = 8
_BAD_CATEGORIES = {"Cc", "Co", "Cn", "Cs"}
_BAD_MARKS = set("\u2028\u2029<>") | {chr(c) for c in (*range(0x202A, 0x202F), *range(0x2066, 0x206A))}


class Checks:
    """Turns raw JSON values into clean ones, or refuses."""

    __USER = re.compile(r"[a-z0-9_]{3,16}")
    __EASY = {"12345678", "123456789", "1234567890", "password", "password1", "11111111", "00000000", "qwertyui", "bangladesh"}

    @classmethod
    def user(cls, value: Any) -> str:
        text = value.strip().lower() if isinstance(value, str) else ""
        if not cls.__USER.fullmatch(text):
            raise Refused("bad_user")
        return text

    @classmethod
    def new_password(cls, value: Any, user: str) -> str:
        text = cls.password(value)
        if len(text) < 8:
            raise Refused("short_password")
        if text.lower() in cls.__EASY or text.lower() == user or len(set(text)) < 4:
            raise Refused("easy_password")
        return text

    @staticmethod
    def password(value: Any) -> str:
        """NFC, so the same Bangla password typed on two phones is the same password."""
        if not isinstance(value, str) or not value or len(value) > 128:
            raise Refused("bad_password")
        try:
            text = unicodedata.normalize("NFC", value)
            text.encode()
        except UnicodeError:
            raise Refused("bad_password") from None
        return text

    @staticmethod
    def name(value: Any) -> str:
        """The same rules as cleanName in shared/const.js."""
        if not isinstance(value, str):
            return ""
        text = unicodedata.normalize("NFC", value[:200])
        kept = "".join(ch for ch in text if ch not in _BAD_MARKS and unicodedata.category(ch) not in _BAD_CATEGORIES)
        name = " ".join(kept.split())[:14].strip()
        return name if any(unicodedata.category(ch)[0] in "LNSP" for ch in name) else ""

    @staticmethod
    def look(value: Any) -> int:
        return value if type(value) is int and 0 <= value < LOOKS else 0

    @staticmethod
    def count(value: Any, most: int) -> int:
        return min(value, most) if type(value) is int and value > 0 else 0
