"""Checks a 'Sign in with Google' token. Verifying a Google token means RSA and fetching Google's keys, so we use
Google's own tested library instead of writing the crypto by hand. Nothing else in the service depends on it."""

from __future__ import annotations

from typing import Any


class GoogleVerifier:
    """Give it the client id from Google; it returns who the token belongs to, or raises if the token is no good."""

    __slots__ = ("__client_id",)

    def __init__(self, client_id: str = "") -> None:
        self.__client_id = client_id

    @property
    def on(self) -> bool:
        return bool(self.__client_id)

    def verify(self, token: str) -> dict[str, Any]:
        # Imported here so the rest of the service runs, and its tests pass, without the library installed.
        from google.auth.transport import requests as google_requests
        from google.oauth2 import id_token

        info = id_token.verify_oauth2_token(token, google_requests.Request(), self.__client_id)
        return {"sub": info["sub"], "name": info.get("name", "")}
