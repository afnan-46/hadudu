"""The one error the web layer turns into an answer for the player."""


class Refused(Exception):
    """A request we will not carry out. `code` is safe to show; the game turns it into Bangla."""

    def __init__(self, code: str, status: int = 400) -> None:
        super().__init__(code)
        self.code = code
        self.status = status
