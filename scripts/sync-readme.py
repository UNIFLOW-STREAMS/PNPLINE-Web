"""Generate the GitHub landing page from the Chinese homepage README."""
import posixpath
import re
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "output/pnpline-web-framer-zh-cn-v1/README.md"


def rewrite(match):
    target = match["target"]
    url = urlsplit(target)
    if url.scheme or not url.path or target.startswith("/"):
        return match[0]
    path = posixpath.normpath(posixpath.join(posixpath.dirname(SOURCE), url.path))
    return match["prefix"] + path + target[len(url.path):]


# Preserve fenced examples, inline code and absolute links.
link = re.compile(r'(?P<prefix>\]\(\s*<?|^\s{0,3}\[[^\]]+\]:\s*<?|(?:href|src)=["\x27])(?P<target>[^\s)>"\x27]+)', re.M)
source = (ROOT / SOURCE).read_text(encoding="utf-8-sig")
parts = re.split(r'(^`{3}.*?^`{3}[ \t]*$|^~~~.*?^~~~[ \t]*$|`[^`\n]*`)', source, flags=re.M | re.S)
parts[::2] = [link.sub(rewrite, part) for part in parts[::2]]
header = f"<!-- Generated from {SOURCE}. Edit the source instead. -->\n\n"
(ROOT / "README.md").write_bytes((header + "".join(parts)).encode("utf-8"))
