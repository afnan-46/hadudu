"""HTTP in, JSON out. A plain WSGI application, so any Python host can run it."""

from __future__ import annotations

import json
import logging
from collections.abc import Callable, Iterable
from http import HTTPStatus
from typing import Any

from .errors import Refused
from .service import AccountService

log = logging.getLogger("hadudu.accounts")


class Api:
    """Routes, size limits and headers. Tokens travel in the Authorization header, never in cookies, so other sites cannot act for a player."""

    __MOST_BYTES = 4096

    def __init__(self, service: AccountService, origins: Iterable[str], address_header: str = "") -> None:
        self.__origins = frozenset(origins)
        self.__address_header = address_header
        s = service
        self.__routes: dict[tuple[str, str], Callable[[dict[str, Any], str, str], dict[str, Any]]] = {
            ("GET", "/healthz"): lambda data, token, address: {"ok": True},
            ("GET", "/top"): lambda data, token, address: s.top(),
            ("GET", "/me"): lambda data, token, address: s.me(token),
            ("POST", "/me"): lambda data, token, address: s.dress(token, data),
            ("POST", "/signup"): lambda data, token, address: s.sign_up(data, address),
            ("POST", "/login"): lambda data, token, address: s.log_in(data, address),
            ("POST", "/google"): lambda data, token, address: s.sign_in_with_google(data, address),
            ("POST", "/recover"): lambda data, token, address: s.recover(data, address),
            ("POST", "/logout"): lambda data, token, address: s.log_out(token),
            ("POST", "/match"): lambda data, token, address: s.add_match(token, data),
            ("POST", "/delete"): lambda data, token, address: s.delete(token, data),
        }

    def __call__(self, env: dict[str, Any], start: Callable[..., Any]) -> list[bytes]:
        method, path, origin = env.get("REQUEST_METHOD", "GET"), env.get("PATH_INFO", "/"), env.get("HTTP_ORIGIN", "")
        headers = [
            ("Content-Type", "application/json; charset=utf-8"), ("Cache-Control", "no-store"), ("X-Content-Type-Options", "nosniff"),
            ("Referrer-Policy", "no-referrer"), ("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'"),
            ("Strict-Transport-Security", "max-age=31536000"), ("Vary", "Origin"),
        ]
        if origin in self.__origins:
            headers.append(("Access-Control-Allow-Origin", origin))
        if method == "OPTIONS":
            headers += [("Access-Control-Allow-Methods", "GET, POST"), ("Access-Control-Allow-Headers", "authorization, content-type"), ("Access-Control-Max-Age", "86400")]
            return self.__answer(start, 204, headers, None)
        try:
            if origin and origin not in self.__origins:
                raise Refused("wrong_site", 403)
            route = self.__routes.get((method, path))
            if not route:
                raise Refused("not_found", 404)
            return self.__answer(start, 200, headers, route(self.__body(env) if method == "POST" else {}, self.__token(env), self.__address(env)))
        except Refused as no:
            return self.__answer(start, no.status, headers, {"error": no.code})
        except Exception:
            log.exception("%s %s failed", method, path)  # the path only: never the body, which can hold a password
            return self.__answer(start, 500, headers, {"error": "broken"})

    @staticmethod
    def __answer(start: Callable[..., Any], status: int, headers: list[tuple[str, str]], data: dict[str, Any] | None) -> list[bytes]:
        body = b"" if data is None else json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()
        start(f"{status} {HTTPStatus(status).phrase}", [*headers, ("Content-Length", str(len(body)))])
        return [body]

    def __body(self, env: dict[str, Any]) -> dict[str, Any]:
        """JSON only: a plain HTML form on another site cannot send that without asking the browser first."""
        if env.get("CONTENT_TYPE", "").split(";")[0].strip().lower() != "application/json":
            raise Refused("not_json", 415)
        try:
            size = int(env.get("CONTENT_LENGTH") or 0)
        except ValueError:
            raise Refused("not_json") from None
        if not 0 <= size <= self.__MOST_BYTES:
            raise Refused("too_big", 413)
        try:
            data = json.loads(env["wsgi.input"].read(size) or b"{}")
        except (ValueError, RecursionError):
            raise Refused("not_json") from None
        if not isinstance(data, dict):
            raise Refused("not_json")
        return data

    @staticmethod
    def __token(env: dict[str, Any]) -> str:
        kind, _, token = env.get("HTTP_AUTHORIZATION", "").partition(" ")
        return token.strip()[:200] if kind.lower() == "bearer" else ""

    def __address(self, env: dict[str, Any]) -> str:
        """Behind a host's front door the real address is in a header that the host itself sets."""
        return (env.get(self.__address_header) if self.__address_header else None) or env.get("REMOTE_ADDR", "")
