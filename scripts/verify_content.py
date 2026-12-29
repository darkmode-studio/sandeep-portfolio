from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Assets(HTMLParser):
    def handle_starttag(self, tag, attrs):
        if tag not in {"img", "script", "source"}:
            return
        url = urlsplit(dict(attrs).get("src") or "")
        if url.scheme or url.netloc or not url.path:
            return
        path = Path(unquote(url.path).lstrip("/"))
        if not path.is_file():
            missing.append(f"{page}:{self.getpos()[0]} {path}")


missing = []
assert Path("index.html").is_file()
for page in Path(".").glob("*.html"):
    Assets().feed(page.read_text(encoding="utf-8"))
if missing:
    raise SystemExit("\n".join(missing))
