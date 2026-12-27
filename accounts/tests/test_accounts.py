"""python -m unittest discover -s tests   (from the accounts folder)"""

import base64
import hashlib
import hmac
import io
import json
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import threading
import unittest
from contextlib import closing
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from hadudu_accounts.checks import Checks
from hadudu_accounts.progress import Progress
from hadudu_accounts.receipts import ReceiptReader, Result
from hadudu_accounts.secrets_box import PasswordHasher, TokenMint
from hadudu_accounts.service import AccountService
from hadudu_accounts.store import Store
from hadudu_accounts.web import Api

KEY = "k" * 40
SITE = "https://game.example"
START = 1_798_300_800


class FakeGoogle:
    """Stands in for Google in tests: a token is accepted only if we handed it out first."""

    on = True

    def __init__(self):
        self.tokens = {}

    def hand_out(self, token, sub, name=""):
        self.tokens[token] = {"sub": sub, "name": name}
        return token

    def verify(self, token):
        if token not in self.tokens:
            raise ValueError("bad token")
        return self.tokens[token]


class Case(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.addCleanup(self.dir.cleanup)
        self.path = Path(self.dir.name) / "p.sqlite3"
        self.now = START
        self.google = FakeGoogle()
        self.service = AccountService(Store(self.path), PasswordHasher(n=2, p=1), KEY, clock=lambda: self.now, google=self.google)
        self.api = Api(self.service, [SITE])

    def call(self, method, path, data=None, token="", address="1.1.1.1", origin=SITE, kind="application/json", raw=None):
        body = raw if raw is not None else json.dumps(data or {}).encode()
        env = {"REQUEST_METHOD": method, "PATH_INFO": path, "HTTP_ORIGIN": origin, "CONTENT_TYPE": kind, "CONTENT_LENGTH": str(len(body)),
               "wsgi.input": io.BytesIO(body), "REMOTE_ADDR": address, "HTTP_AUTHORIZATION": f"Bearer {token}" if token else ""}
        got = {}
        out = b"".join(self.api(env, lambda status, headers: got.update(status=int(status[:3]), headers=dict(headers))))
        self.headers = got["headers"]
        return got["status"], json.loads(out) if out else None

    def join(self, user="afnan", **more):
        status, data = self.call("POST", "/signup", {"user": user, "password": "hadudu-khela-9", "name": "আফনান", "look": 3, **more})
        self.assertEqual(status, 200, data)
        return data

    def receipt(self, id="m1", key=KEY, **more):
        data = {"v": 1, "id": id, "at": self.now, "won": 1, "pts": 5, "touches": 5, "tackles": 1, "escapes": 0, "best": 2, **more}
        body = base64.urlsafe_b64encode(json.dumps(data).encode()).decode().rstrip("=")
        return body + "." + hmac.new(key.encode(), body.encode(), hashlib.sha256).hexdigest()


class Accounts(Case):
    def test_sign_up_log_in_and_out(self):
        first = self.join()
        self.assertEqual((first["me"]["name"], first["me"]["look"], first["me"]["user"]), ("আফনান", 3, "afnan"))
        status, again = self.call("POST", "/login", {"user": " Afnan ", "password": "hadudu-khela-9"})
        self.assertEqual(status, 200)
        self.assertNotEqual(again["token"], first["token"])
        self.assertEqual(self.call("GET", "/me", token=again["token"])[0], 200)
        self.call("POST", "/logout", token=again["token"])
        self.assertEqual(self.call("GET", "/me", token=again["token"]), (401, {"error": "log_in"}))
        self.assertEqual(self.call("GET", "/me", token=first["token"])[0], 200, "the other phone stays logged in")

    def test_bad_sign_ups(self):
        self.join()
        for more, code in (({"user": "AFNAN"}, "user_taken"), ({"user": "a"}, "bad_user"), ({"user": "x' OR 1=1--"}, "bad_user"), ({"user": None}, "bad_user"),
                           ({"password": "short"}, "short_password"), ({"password": "12345678"}, "easy_password"), ({"password": "rahim_99", "user": "rahim_99"}, "easy_password"),
                           ({"password": ["x"]}, "bad_password"), ({"password": "x" * 200}, "bad_password")):
            status, data = self.call("POST", "/signup", {"user": "rahim", "password": "hadudu-khela-9", **more})
            self.assertEqual((status >= 400, data["error"]), (True, code), more)

    def test_wrong_password_and_unknown_user_look_the_same(self):
        self.join()
        a = self.call("POST", "/login", {"user": "afnan", "password": "wrong-password"})
        b = self.call("POST", "/login", {"user": "nobody", "password": "wrong-password"})
        self.assertEqual(a, b)
        self.assertEqual(a, (401, {"error": "wrong_login"}))

    def test_guessing_is_slowed_without_locking_the_owner_out(self):
        self.join()
        codes = [self.call("POST", "/login", {"user": "afnan", "password": f"guess-{i}-x"}, address="6.6.6.6")[1]["error"] for i in range(10)]
        self.assertEqual(codes, ["wrong_login"] * 8 + ["slow_down"] * 2)
        self.assertEqual(self.call("POST", "/login", {"user": "afnan", "password": "hadudu-khela-9"}, address="6.6.6.6")[0], 429)
        self.assertEqual(self.call("POST", "/login", {"user": "afnan", "password": "hadudu-khela-9"}, address="2.2.2.2")[0], 200)
        self.now += 901
        self.assertEqual(self.call("POST", "/login", {"user": "afnan", "password": "hadudu-khela-9"}, address="6.6.6.6")[0], 200)

    def test_one_account_is_capped_even_from_many_addresses(self):
        """The per-user backstop holds even if every try comes from a different, perhaps forged, address."""
        self.join()
        codes = [self.call("POST", "/login", {"user": "afnan", "password": "wrong-password"}, address=f"10.0.0.{i}")[1]["error"] for i in range(27)]
        self.assertEqual(codes, ["wrong_login"] * 25 + ["slow_down"] * 2)

    def test_a_real_login_clears_the_per_user_count(self):
        self.join()
        for i in range(20):
            self.call("POST", "/login", {"user": "afnan", "password": "wrong-password"}, address=f"10.1.0.{i}")
        self.assertEqual(self.call("POST", "/login", {"user": "afnan", "password": "hadudu-khela-9"}, address="2.2.2.2")[0], 200)
        codes = [self.call("POST", "/login", {"user": "afnan", "password": "wrong-password"}, address=f"10.2.0.{i}")[1]["error"] for i in range(25)]
        self.assertEqual(codes, ["wrong_login"] * 25, "the successful login should have reset the per-user counter")

    def test_google_sign_in_makes_one_account_then_reuses_it(self):
        self.google.hand_out("tok-a", "google-1", "গুগল আফনান")
        first = self.call("POST", "/google", {"credential": "tok-a"})
        self.assertEqual(first[0], 200, first)
        self.assertEqual(first[1]["me"]["name"], "গুগল আফনান")
        again = self.call("POST", "/google", {"credential": "tok-a"})
        self.assertEqual(again[0], 200)
        self.assertEqual(again[1]["me"]["user"], first[1]["me"]["user"], "same Google account is the same player")
        self.assertNotEqual(again[1]["token"], first[1]["token"])
        self.google.hand_out("tok-b", "google-2", "আরেকজন")
        other = self.call("POST", "/google", {"credential": "tok-b"})
        self.assertNotEqual(other[1]["me"]["user"], first[1]["me"]["user"], "a different Google account is a different player")

    def test_google_needs_a_real_token(self):
        self.assertEqual(self.call("POST", "/google", {"credential": "made-up"}), (401, {"error": "bad_login"}))
        self.assertEqual(self.call("POST", "/google", {})[0], 401)

    def test_old_login_tries_are_forgotten_after_a_day(self):
        """The privacy page promises this, and Google is the only way most players ever log in."""
        for i in range(5):
            self.call("POST", "/google", {"credential": "made-up"}, address=f"10.0.0.{i}")
        self.now += 86400 + 5
        self.google.hand_out("tok", "g-1", "নাম")
        self.assertEqual(self.call("POST", "/google", {"credential": "tok"})[0], 200)
        with closing(sqlite3.connect(self.path)) as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM attempt").fetchone()[0], 1)

    def test_google_new_player_takes_the_name_and_face_you_pick(self):
        self.google.hand_out("tok", "g-9", "Google Name")
        r = self.call("POST", "/google", {"credential": "tok", "name": "বল্টু", "look": 5})
        self.assertEqual((r[1]["me"]["name"], r[1]["me"]["look"]), ("বল্টু", 5))

    def test_google_account_deletes_with_the_token_alone(self):
        self.google.hand_out("tok", "g-del", "নাম")
        token = self.call("POST", "/google", {"credential": "tok"})[1]["token"]
        self.assertEqual(self.call("POST", "/delete", token=token)[0], 200)
        self.assertEqual(self.call("GET", "/me", token=token)[0], 401)

    def test_recovery_code_works_once_and_logs_everyone_out(self):
        first = self.join()
        self.assertEqual(self.call("POST", "/recover", {"user": "afnan", "code": "AAAA-AAAA-AAAA-AAAA", "password": "notun-pass-77"})[1]["error"], "wrong_code")
        self.assertEqual(self.call("POST", "/recover", {"user": "nobody", "code": first["recovery"], "password": "notun-pass-77"})[1]["error"], "wrong_code")
        typed = first["recovery"].lower().replace("-", " ")
        status, data = self.call("POST", "/recover", {"user": "afnan", "code": typed, "password": "notun-pass-77"})
        self.assertEqual(status, 200)
        self.assertNotEqual(data["recovery"], first["recovery"])
        self.assertEqual(self.call("GET", "/me", token=first["token"])[0], 401)
        self.assertEqual(self.call("POST", "/login", {"user": "afnan", "password": "hadudu-khela-9"})[0], 401)
        self.assertEqual(self.call("POST", "/login", {"user": "afnan", "password": "notun-pass-77"})[0], 200)
        self.assertEqual(self.call("POST", "/recover", {"user": "afnan", "code": first["recovery"], "password": "abar-notun-88"})[0], 401)

    def test_sessions_end_and_only_five_are_kept(self):
        tokens = [self.join()["token"]]
        for _ in range(6):
            tokens.append(self.call("POST", "/login", {"user": "afnan", "password": "hadudu-khela-9"})[1]["token"])
        live = [self.call("GET", "/me", token=t)[0] == 200 for t in tokens]
        self.assertEqual((sum(live), live[-1]), (5, True))
        self.now += 61 * 86400
        self.assertEqual(self.call("GET", "/me", token=tokens[-1])[0], 401)

    def test_delete_removes_everything(self):
        token = self.join()["token"]
        self.call("POST", "/match", {"receipt": self.receipt()}, token)
        self.assertEqual(self.call("POST", "/delete", {"password": "wrong-password"}, token)[0], 401)
        self.assertEqual(self.call("POST", "/delete", {"password": "hadudu-khela-9"}, token)[0], 200)
        db = sqlite3.connect(self.path)
        self.addCleanup(db.close)
        self.assertEqual([db.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0] for t in ("player", "session", "result")], [0, 0, 0])

    def test_nothing_secret_is_stored_or_sent(self):
        first = self.join()
        self.call("POST", "/login", {"user": "afnan", "password": "hadudu-khela-9"}, address="9.8.7.6")
        raw = self.path.read_bytes()
        for secret in ("hadudu-khela-9", first["token"], first["recovery"], first["recovery"].replace("-", ""), "9.8.7.6"):
            self.assertNotIn(secret.encode(), raw)
        self.assertFalse({"password", "recovery", "id"} & set(first["me"]))

    def test_private_parts_stay_private(self):
        for thing, name in ((self.service, "store"), (Store(self.path), "path"), (ReceiptReader(KEY), "key"), (PasswordHasher(n=2, p=1), "decoy")):
            with self.assertRaises(AttributeError):
                getattr(thing, "__" + name)
        with self.assertRaises(AttributeError):
            Result("a", 1, 1, 1, 1, 1, 1).pts = 99


class Matches(Case):
    def test_online_match_counts_once_for_one_player(self):
        a, b = self.join()["token"], self.join("rahim")["token"]
        slip = self.receipt()
        status, data = self.call("POST", "/match", {"receipt": slip}, a)
        self.assertEqual((status, data["xp"], data["me"]["wins"], data["me"]["streak"]), (200, 105, 1, 1))
        self.assertEqual([x["id"] for x in data["badges"]], ["win1"])
        self.assertEqual(self.call("POST", "/match", {"receipt": slip}, a), (409, {"error": "used_receipt"}))
        self.assertEqual(self.call("POST", "/match", {"receipt": slip}, b)[0], 409)
        self.assertEqual(self.call("GET", "/me", token=a)[1]["me"]["matches"], 1)

    def test_made_up_receipts_are_refused(self):
        token = self.join()["token"]
        good = self.receipt()
        body, sign = good.split(".")
        cheat = base64.urlsafe_b64encode(json.dumps({"v": 1, "id": "z", "at": self.now, "won": 1, "pts": 40}).encode()).decode().rstrip("=")
        for bad in (self.receipt(key="x" * 40), cheat + "." + sign, body + ".", body, "", None, 5, "é." + sign, "." * 3, self.receipt(at="soon")):
            self.assertEqual(self.call("POST", "/match", {"receipt": bad}, token), (400, {"error": "bad_receipt"}), bad)
        old = self.receipt()
        self.now += 8 * 86400
        self.assertEqual(self.call("POST", "/match", {"receipt": old}, token)[1]["error"], "old_receipt")

    def test_solo_earns_less_is_capped_and_stays_off_the_leaderboard(self):
        token = self.join()["token"]
        big = {"level": "high", "won": 1, "pts": 10**9, "touches": -5, "tackles": "7", "escapes": 1.5, "best": True}
        status, data = self.call("POST", "/match", big, token)
        self.assertEqual((status, data["me"]["pts"], data["me"]["touches"], data["me"]["tackles"], data["me"]["best"]), (200, 40, 0, 0, 0))
        self.assertIn("high1", [b["id"] for b in data["badges"]])
        self.assertEqual(self.call("POST", "/match", big, token)[1]["error"], "too_soon")
        self.assertEqual(self.call("POST", "/match", {**big, "level": "online"}, token)[1]["error"], "bad_result")
        self.assertEqual(self.call("GET", "/top")[1]["top"], [])

    def test_leaderboard_is_this_week_from_saturday_in_dhaka(self):
        a, b = self.join()["token"], self.join("rahim", name="রহিম")["token"]
        ends = self.call("GET", "/top")[1]["ends"]
        import datetime
        turn = datetime.datetime.fromtimestamp(ends, datetime.timezone(datetime.timedelta(hours=6)))
        self.assertEqual((turn.strftime("%A"), turn.hour), ("Saturday", 0))
        self.assertTrue(0 < ends - self.now <= 7 * 86400)
        self.call("POST", "/match", {"receipt": self.receipt("a1", pts=1)}, a)
        self.call("POST", "/match", {"receipt": self.receipt("b1", pts=9)}, b)
        self.assertEqual([r["user"] for r in self.call("GET", "/top")[1]["top"]], ["rahim", "afnan"])
        self.now = ends + 5
        self.assertEqual(self.call("GET", "/top")[1]["top"], [])
        self.assertEqual(self.call("GET", "/me", token=b)[1]["me"]["online"], 1, "totals stay")

    def test_streaks(self):
        token = self.join()["token"]
        for i, won in enumerate((1, 1, -1, 1)):
            me = self.call("POST", "/match", {"receipt": self.receipt(f"m{i}", won=won)}, token)[1]["me"]
            self.now += 86400
        self.assertEqual((me["streak"], me["best_streak"], me["days"]), (1, 2, 4))
        self.now += 3 * 86400
        self.assertEqual(self.call("GET", "/me", token=token)[1]["me"]["days"], 0)

    def test_two_phones_at_once_lose_nothing(self):
        token = self.join()["token"]
        slips = [self.receipt(f"t{i}") for i in range(12)]
        work = [threading.Thread(target=self.service.add_match, args=(token, {"receipt": s})) for s in slips]
        for t in work: t.start()
        for t in work: t.join()
        self.assertEqual(self.service.me(token)["me"]["matches"], 12)

    @unittest.skipUnless(shutil.which("node") and (HERE.parents[1] / "server/receipt.js").exists(), "needs node and the match server")
    def test_the_real_match_server_receipt_is_accepted(self):
        token = self.join()["token"]
        code = ("import { ReceiptSigner } from './receipt.js'; const p = { team: 0, pts: 3, touches: 3, tackles: 1, escapes: 1, best: 2, afk: 0 };"
                f"console.log(new ReceiptSigner('{KEY}').sign({{ winner: 0, players: [p] }}, 0, {self.now * 1000}));")
        slip = subprocess.run(["node", "--input-type=module", "-e", code], cwd=HERE.parents[1] / "server", capture_output=True, text=True, check=True).stdout.strip()
        status, data = self.call("POST", "/match", {"receipt": slip}, token)
        self.assertEqual((status, data["me"]["pts"], data["me"]["wins"]), (200, 3, 1))


class Web(Case):
    def test_only_the_game_site_may_call(self):
        self.assertEqual(self.call("GET", "/top", origin="https://evil.example"), (403, {"error": "wrong_site"}))
        self.assertNotIn("Access-Control-Allow-Origin", self.headers)
        self.assertEqual(self.call("OPTIONS", "/login")[0], 204)
        self.assertEqual(self.headers["Access-Control-Allow-Origin"], SITE)

    def test_odd_requests(self):
        for want, args in ((404, {"path": "/admin"}), (404, {"path": "/login", "method": "GET"}), (415, {"kind": "text/plain"}), (413, {"raw": b"x" * 5000}),
                           (400, {"raw": b"[1]"}), (400, {"raw": b"{"}), (400, {"raw": b"[" * 4000}), (400, {"raw": b"\xff"}), (401, {"path": "/me"})):
            self.assertEqual(self.call(**{"method": "POST", "path": "/login", **args})[0], want, args)

    def test_a_crash_says_nothing_about_itself(self):
        self.path.unlink()
        self.path.mkdir()
        with self.assertLogs("hadudu.accounts", "ERROR") as logs:
            self.assertEqual(self.call("POST", "/login", {"user": "afnan", "password": "hadudu-khela-9"}), (500, {"error": "broken"}))
        self.assertNotIn("hadudu-khela-9", "".join(logs.output))


class Parts(unittest.TestCase):
    def test_names(self):
        for raw, want in (("  বল্টু  মিয়া ", "বল্টু মিয়া"), ("<b>x</b>", "bx/b"), ("a\tb", "ab"), ("\u200d\u200d", ""), (None, ""), ("\ud800", ""), ("x" * 40, "x" * 14), ("\u202eabc", "abc")):
            self.assertEqual(Checks.name(raw), want)

    def test_real_password_cost(self):
        hasher = PasswordHasher()
        stored = hasher.hash("গোপন কথা ৯৯")
        self.assertTrue(hasher.verify("গোপন কথা ৯৯", stored))
        self.assertFalse(hasher.verify("গোপন কথা ৯৮", stored))
        self.assertFalse(hasher.verify("x", None))
        self.assertNotEqual(stored, hasher.hash("গোপন কথা ৯৯"))

    def test_recovery_codes(self):
        codes = {TokenMint.recovery() for _ in range(200)}
        self.assertEqual(len(codes), 200)
        self.assertRegex(codes.pop(), r"^([A-HJKMNP-Z2-9]{4}-){3}[A-HJKMNP-Z2-9]{4}$")

    def test_titles_go_up_and_end(self):
        self.assertEqual(Progress.title(0)["n"], 1)
        self.assertEqual(Progress.title(150)["n"], 2)
        self.assertIsNone(Progress.title(10**9)["next"])


if __name__ == "__main__":
    unittest.main()
