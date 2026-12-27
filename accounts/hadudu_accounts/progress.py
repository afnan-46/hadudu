"""What playing earns you: points, a title and badges. Pure rules, no database."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from .receipts import Result


class Progress:
    """Turns results into points, and totals into a title and badges."""

    __TITLES = (
        (0, "নতুন মুখ"), (150, "পাড়ার খেলোয়াড়"), (500, "মাঠের পোলা"), (1200, "রেইডার"), (2500, "পালোয়ান"),
        (5000, "ওস্তাদ"), (10000, "বাঘা ওস্তাদ"), (20000, "হাডুডু সম্রাট"),
    )
    # id, picture, name, how to earn it, which total, how many
    __BADGES = (
        ("win1", "🥇", "প্রথম জয়", "একটা ম্যাচ জিতো", "wins", 1),
        ("win10", "🏆", "দশে দশ", "১০টা ম্যাচ জিতো", "wins", 10),
        ("touch50", "👋", "হাত লম্বা", "মোট ৫০ জনরে ছোঁও", "touches", 50),
        ("tackle25", "🪤", "আঠার হাত", "২৫ বার রেইডার ধরো", "tackles", 25),
        ("escape20", "🐟", "পিছলা মাছ", "২০ বার ছুইট্টা ফেরো", "escapes", 20),
        ("best3", "🧹", "মাঠ সাফ", "এক রেইডে ৩ জনরে ছোঁও", "best", 3),
        ("streak5", "🔥", "থামায় কে", "অনলাইনে টানা ৫ ম্যাচ জিতো", "best_streak", 5),
        ("high1", "🐯", "বাঘের খাঁচা", "কঠিন BOT রে হারাও", "high_wins", 1),
        ("days7", "📅", "রোজকার খেলোয়াড়", "টানা ৭ দিন খেলো", "best_days", 7),
    )
    __WORTH = {"online": 1.0, "high": 0.8, "medium": 0.5, "low": 0.25}

    @classmethod
    def points(cls, r: Result) -> int:
        full = 10 + 10 * r.pts + 5 * (r.tackles + r.escapes) + (40 if r.won > 0 else 15 if r.won == 0 else 0)
        return round(full * cls.__WORTH[r.level])

    @classmethod
    def title(cls, xp: int) -> dict[str, Any]:
        at = max(i for i, (need, _) in enumerate(cls.__TITLES) if xp >= need)
        after = cls.__TITLES[at + 1] if at + 1 < len(cls.__TITLES) else None
        return {"n": at + 1, "name": cls.__TITLES[at][1], "from": cls.__TITLES[at][0], "next": after and after[0], "nextName": after and after[1]}

    @classmethod
    def badges(cls, totals: Mapping[str, Any]) -> list[dict[str, Any]]:
        return [
            {"id": id, "icon": icon, "name": name, "how": how, "have": min(totals[key], need), "need": need}
            for id, icon, name, how, key, need in cls.__BADGES
        ]
