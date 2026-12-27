# Login আর লিডারবোর্ড (Python)

Player **Google দিয়া লগইন** করে (পাসওয়ার্ড লাগে না), নাম আর চেহারা নিজে ঠিক করে। Data থাকে একটা SQLite file এ।

মূল service টা Python 3.10+ এর নিজের library ছাড়া কিছু ছাড়াই চলে। শুধু "Sign in with Google" এর token যাচাই করতে দুইটা package লাগে (Google এর নিজের, যাতে crypto হাতে লিখতে না হয়): `pip install -r requirements.txt`।

| File | কাজ |
|---|---|
| `app.py` | চালু করার জায়গা (`application`) |
| `hadudu_accounts/web.py` | HTTP: কোন ঠিকানায় কী, কে ডাকতে পারে |
| `hadudu_accounts/service.py` | একাউন্ট, পয়েন্ট, লিডারবোর্ডের নিয়ম |
| `hadudu_accounts/store.py` | সব SQL শুধু এইখানে |
| `hadudu_accounts/secrets_box.py` | পাসওয়ার্ড hash (scrypt), token, কোড |
| `hadudu_accounts/receipts.py` | ম্যাচ server এর সই করা ফলাফল যাচাই |
| `hadudu_accounts/google_verify.py` | "Sign in with Google" token যাচাই (Google এর library দিয়া) |
| `hadudu_accounts/checks.py` | player যা লেখে তার যাচাই |
| `hadudu_accounts/progress.py` | উপাধি আর ব্যাজ |

Encapsulation: প্রতিটা class এর data `__private`, বাইরে শুধু method। Database এর connection `Store` এর বাইরে যায় না, চাবি `ReceiptReader` এর বাইরে যায় না, পাসওয়ার্ডের hash `AccountService` এর বাইরে যায় না।

Test: `python -m unittest discover -s tests`

## PythonAnywhere এ বসানো

1. pythonanywhere.com এ free একাউন্ট। Username টাই ঠিকানা হবে: `USERNAME.pythonanywhere.com`।
2. **Consoles > Bash**:
   ```
   git clone https://github.com/afnan-46/hadudu.git
   pip3.13 install --user -r hadudu/accounts/requirements.txt
   ```
   `3.13` এর জায়গায় সেই version, যেটা ধাপ ৩ এ বাছবা। দুইটা না মিললে Google login চলবে না।
3. **Web > Add a new web app > Manual configuration >** সবচেয়ে নতুন Python।
4. **Web > WSGI configuration file** খুলে সব মুছে এইটা (USERNAME আর CLIENT_ID বদলে):
   ```python
   import os
   os.environ['GOOGLE_CLIENT_ID'] = 'CLIENT_ID.apps.googleusercontent.com'  # নিচের "Google login" দেখো; এইটা গোপন না
   import sys
   sys.path.insert(0, '/home/USERNAME/hadudu/accounts')
   from app import application
   ```
   Save, তারপর Web এ **Reload**, আর **Force HTTPS** চালু।
5. `https://USERNAME.pythonanywhere.com/healthz` খুললে `{"ok":true}` আসবে।
6. Bash এ `cd ~/hadudu/accounts && python3 app.py key`। যে লম্বা চাবি আসে, সেটা Render > hadudu-online > **Environment** এ `RECEIPT_KEY` নামে বসাও। **চাবিটা কাউকে দিও না, chat এও না।**
7. Game এর `build.mjs` এ `accounts` এর ঠিকানা আর `googleId` (নিচে দেখো) বসিয়ে নতুন release।

- Free plan এ মাসে একবার PythonAnywhere এ ঢুকে Web app এর মেয়াদ বাড়ানোর বোতাম চাপতে হয়, নাইলে login বন্ধ হয়ে যায় (data থাকে)।
- নতুন version: Bash এ `cd ~/hadudu && git pull`, তারপর Web এ Reload।
- Data: `~/hadudu-data/players.sqlite3`। মাঝে মাঝে **Files** থেকে নামিয়ে রাখো।

## Google login চালু করা

"Sign in with Google" এর জন্য একটা **OAuth Client ID** লাগে। এটা public, গোপন কিছু না — তাই `build.mjs` আর PythonAnywhere দুই জায়গায় একই id বসে।

1. [console.cloud.google.com](https://console.cloud.google.com/) এ ঢুকে একটা project বানাও।
2. **APIs & Services > OAuth consent screen**: External, app এর নাম "হা-ডু-ডু", support email দিয়ে সেভ। **এই ইমেইল player রা দেখতে পারে**, তাই নিজেরটা না দেখাইতে চাইলে game এর জন্য আলাদা একটা Gmail দিয়া পুরা কাজটা করো। (Testing এ থাকলেও নিজে আর যাদের Test user হিসাবে যোগ করবা তারা ঢুকতে পারবে; সবার জন্য খুলতে **Branding** এ home page `https://hadudu.onrender.com/` আর privacy page `https://hadudu.onrender.com/privacy/` বসাও, তারপর **Audience** এ "Publish app"।)
3. **APIs & Services > Credentials > Create credentials > OAuth client ID > Web application**।
   - **Authorized JavaScript origins** এ যোগ করো: `https://hadudu.onrender.com` আর `https://afnan-46.github.io` (নিজের PC তে টেস্ট করলে `http://localhost:3000`-ও)। Redirect URI লাগবে না।
4. যে **Client ID** পাবা (`…apps.googleusercontent.com`) সেটা:
   - `build.mjs` এর `LIVE.googleId` এ বসাও, তারপর নতুন release;
   - PythonAnywhere এর WSGI file এ `GOOGLE_CLIENT_ID` এ বসাও (উপরে ধাপ ৪), Reload।
   দুই জায়গায় **একই** id হতে হবে।
