#!/usr/bin/env python3
"""Copy a generated BarCodeR documentation bundle into the website."""

from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path

REQUIRED_PATHS = (
    Path("index.html"),
    Path("manifest.json"),
    Path("assets/documentation.js"),
)

ORIGINAL_BACK_HANDLER = """  const back=document.getElementById('back-to-app');
  if(back){
    back.addEventListener('click',()=>{
      window.close();
      setTimeout(()=>history.back(),80);
    });
  }
"""

# On the website there is no application window to go back to: the button opens
# the home page of the site in the language of the document.
WEBSITE_BACK_HANDLER = """  const back=document.getElementById('back-to-app');
  if(back){
    back.addEventListener('click',()=>{
      const code=document.body.dataset.lang||'en';
      location.href=code==='en'?'/':'/'+code;
    });
  }
"""

# The application describes its bundled copy as available offline.
WEBSITE_TAGLINES = {
    "Documentation embarquée, consultable hors connexion": "Documentation en ligne",
    "Embedded documentation, available offline": "Online documentation",
    "Documentación integrada, disponible sin conexión": "Documentación en línea",
    "内置文档，可离线使用": "在线文档",
    "एम्बेडेड दस्तावेज़, ऑफ़लाइन उपलब्ध": "ऑनलाइन दस्तावेज़",
}

# The application ships the Analysis reference twice, under two names. The website
# keeps one address, so that search engines do not index the same page twice.
DUPLICATE_PAGE = "references-techniques-analyse.html"
CANONICAL_PAGE = "references-techniques.html"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Synchronize generated BarCodeR documentation with the public website."
    )
    parser.add_argument(
        "source",
        type=Path,
        help="Path to BarCodeR_app/www/documentation",
    )
    return parser.parse_args()


def validate_source(source: Path) -> None:
    missing = [str(path) for path in REQUIRED_PATHS if not (source / path).is_file()]
    if missing:
        raise SystemExit(
            "Invalid documentation directory. Missing: " + ", ".join(missing)
        )


def replace_once(content: str, old: str, new: str, where: str) -> str:
    if content.count(old) != 1:
        raise SystemExit(f"Unable to adapt {where}: expected text not found once: {old[:60]!r}")
    return content.replace(old, new)


def write_text(path: Path, content: str) -> None:
    path.write_text(content, encoding="utf-8", newline="\n")


def adapt_for_website(target: Path) -> None:
    script_path = target / "assets/documentation.js"
    script = script_path.read_text(encoding="utf-8")
    script = replace_once(script, ORIGINAL_BACK_HANDLER, WEBSITE_BACK_HANDLER, "documentation.js")
    write_text(script_path, script.replace(DUPLICATE_PAGE, CANONICAL_PAGE))

    for duplicate in target.glob(f"*/*/{DUPLICATE_PAGE}"):
        if duplicate.read_bytes() != (duplicate.parent / CANONICAL_PAGE).read_bytes():
            raise SystemExit(f"{duplicate} differs from {CANONICAL_PAGE}: review it before publishing.")
        duplicate.unlink()

    for page in target.rglob("*.html"):
        content = page.read_text(encoding="utf-8")
        if page != target / "index.html":
            taglines = [text for text in WEBSITE_TAGLINES if f"<small>{text}</small>" in content]
            if len(taglines) != 1:
                raise SystemExit(f"Unable to adapt {page}: unknown tagline.")
            content = replace_once(
                content,
                f"<small>{taglines[0]}</small>",
                f"<small>{WEBSITE_TAGLINES[taglines[0]]}</small>",
                str(page),
            )
        write_text(page, content.replace(DUPLICATE_PAGE, CANONICAL_PAGE))


def main() -> None:
    args = parse_args()
    source = args.source.expanduser().resolve()
    project_root = Path(__file__).resolve().parents[1]
    target = project_root / "public" / "documentation"

    validate_source(source)

    if target.exists():
        shutil.rmtree(target)
    shutil.copytree(source, target)
    adapt_for_website(target)

    manifest = json.loads((target / "manifest.json").read_text(encoding="utf-8"))
    print(f"Documentation synchronized: {source} -> {target}")
    print(
        "Version: "
        f"{manifest.get('documentation_version', 'unknown')} | "
        f"BarCodeR: {manifest.get('generated_for_app_version', 'unknown')}"
    )


if __name__ == "__main__":
    main()
