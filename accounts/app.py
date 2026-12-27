"""Entry point. Hosts import `application`; `python app.py` runs it on this computer for testing."""

import os
import sys
from pathlib import Path

from hadudu_accounts.google_verify import GoogleVerifier
from hadudu_accounts.service import AccountService
from hadudu_accounts.store import Store
from hadudu_accounts.web import Api

DATA = Path(os.environ.get("HADUDU_DATA") or Path.home() / "hadudu-data")
ORIGINS = os.environ.get("ORIGINS", "https://hadudu.onrender.com,https://afnan-46.github.io").split(",")
# PythonAnywhere's own front door sets X-Real-IP, so a player cannot fake it there.
ADDRESS_HEADER = os.environ.get("ADDRESS_HEADER") or ("HTTP_X_REAL_IP" if "PYTHONANYWHERE_DOMAIN" in os.environ else "")
# The same client id you put in the game page (build.mjs). Public, not a secret. Empty = Google sign-in off.
GOOGLE_CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "")

store = Store(DATA / "players.sqlite3")
service = AccountService(store, receipt_key=os.environ.get("RECEIPT_KEY", ""), google=GoogleVerifier(GOOGLE_CLIENT_ID))
application = Api(service, ORIGINS, ADDRESS_HEADER)

if __name__ == "__main__":
    if sys.argv[1:] == ["key"]:
        # The match server on Render needs the same key, as RECEIPT_KEY.
        with store.work() as work:
            print(os.environ.get("RECEIPT_KEY") or work.setting("receipt-key"))
    else:
        from wsgiref.simple_server import make_server
        port = int(os.environ.get("PORT", "8000"))
        print(f"accounts on http://localhost:{port}", flush=True)
        make_server("127.0.0.1", port, application).serve_forever()
