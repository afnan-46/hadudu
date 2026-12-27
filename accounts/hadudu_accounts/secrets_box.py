"""Passwords and tokens. Nothing outside this file knows how either is stored."""

from __future__ import annotations

import base64
import hashlib
import hmac
import secrets


class PasswordHasher:
    """Slow, salted scrypt hashes. The cost is kept private and written into each hash, so it can be raised later."""

    __slots__ = ("__n", "__r", "__p", "__decoy")

    def __init__(self, n: int = 2**14, r: int = 8, p: int = 5) -> None:
        self.__n, self.__r, self.__p = n, r, p
        self.__decoy = self.hash(secrets.token_hex(8))

    @staticmethod
    def __derive(password: str, salt: bytes, n: int, r: int, p: int) -> bytes:
        return hashlib.scrypt(password.encode(), salt=salt, n=n, r=r, p=p, maxmem=2**20 + 256 * n * r, dklen=32)

    def hash(self, password: str) -> str:
        salt = secrets.token_bytes(16)
        key = self.__derive(password, salt, self.__n, self.__r, self.__p)
        text = (base64.b64encode(part).decode() for part in (salt, key))
        return "$".join(("scrypt", str(self.__n), str(self.__r), str(self.__p), *text))

    def verify(self, password: str, stored: str | None) -> bool:
        """With no stored hash (unknown user) it still does the same work, so timing does not give names away."""
        _, n, r, p, salt, key = (stored or self.__decoy).split("$")
        got = self.__derive(password, base64.b64decode(salt), int(n), int(r), int(p))
        return hmac.compare_digest(got, base64.b64decode(key)) and stored is not None


class TokenMint:
    """Random tokens for players; the database only ever sees their fingerprints."""

    __ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"  # no 0/O or 1/I/L to mix up

    @staticmethod
    def session() -> str:
        return secrets.token_urlsafe(32)

    @classmethod
    def recovery(cls) -> str:
        """Four groups of four: about 79 bits, short enough to write down."""
        return "-".join("".join(secrets.choice(cls.__ALPHABET) for _ in range(4)) for _ in range(4))

    @staticmethod
    def fingerprint(token: str) -> str:
        return hashlib.sha256(token.encode()).hexdigest()

    @classmethod
    def recovery_fingerprint(cls, code: str) -> str:
        return cls.fingerprint("".join(ch for ch in code.upper() if ch.isalnum()))
