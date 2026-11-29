#!/usr/bin/env python3
"""Builds the Robo Rover tutorial into ONE html file.

    python3 tutorial/build.py

It glues together:
  tutorial/src/page.html   (layout + styles)
  tutorial/src/data.js     (all the words: parts, projects, shopping list)
  tutorial/src/art.js      (the drawings)
  tutorial/src/app.js      (the code that shows the pages)
  projects/**/*.ino        (every sketch, so the code on the page is always the real code)

and writes:
  tutorial/index.html      open this in any browser (double-click it)
  tutorial/robo-rover.html the same page without the <!doctype> wrapper (for publishing)
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tutorial" / "src"


def main():
    code = {}
    for ino in sorted((ROOT / "projects").rglob("*.ino")):
        folder = ino.parent.relative_to(ROOT).as_posix()
        code[folder] = ino.read_text(encoding="utf-8")

    page = (SRC / "page.html").read_text(encoding="utf-8")
    code_json = json.dumps(code, ensure_ascii=False).replace("</", "<\\/")
    page = (page.replace("/*DATA*/", (SRC / "data.js").read_text(encoding="utf-8") + "\n" + (SRC / "data-smart.js").read_text(encoding="utf-8"))
                .replace("/*EXPLAIN*/", (SRC / "explain.js").read_text(encoding="utf-8"))
                .replace("/*ART*/", (SRC / "art.js").read_text(encoding="utf-8"))
                .replace("/*CODE*/", code_json)
                .replace("/*APP*/", (SRC / "app.js").read_text(encoding="utf-8")))

    out = ROOT / "tutorial"
    (out / "robo-rover.html").write_text(page, encoding="utf-8")
    head = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
            '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
            '<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n</head>\n<body>\n')
    (out / "index.html").write_text(head + page + "\n</body>\n</html>\n", encoding="utf-8")
    print(f"Built tutorial with {len(code)} sketches -> tutorial/index.html")


if __name__ == "__main__":
    main()
