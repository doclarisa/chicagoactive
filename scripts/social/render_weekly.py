"""Render the weekly "Free this week in Chicagoland" images and captions.

    npx tsx scripts/social/weekData.ts [YYYY-MM-DD] > week.json
    python3 scripts/social/render_weekly.py week.json OUT_DIR

Writes to OUT_DIR:
    free-this-week-<date>-facebook.png   1080x1350 (Facebook and Instagram feed)
    free-this-week-<date>-pinterest.png  1000x1500 (Pinterest pin)
    free-this-week-<date>-email.png      1200 wide, height fits content (newsletter; shows at 600px wide, sharp on phones)
    caption-facebook.txt / caption-nextdoor.txt / caption-pinterest.txt
        same text, with the link tagged per site so analytics shows which
        one brought visitors.

Needs Python Playwright with Chromium. Uses the site's Nunito font when it can
download it (npm @fontsource/nunito), otherwise a similar installed font.
"""

import html
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

INK = "#202733"
MUTED = "#4b5563"
BLUE = "#41b6e6"
BLUE_INK = "#0b6f96"
BLUE_TINT = "#eaf7fd"
RED = "#e4002b"


def nunito_css(workdir: Path) -> str:
    """@font-face rules for Nunito from npm, or "" if it can't be fetched."""
    try:
        subprocess.run(
            ["npm", "pack", "@fontsource/nunito@5", "--silent"],
            cwd=workdir, check=True, capture_output=True, timeout=120,
        )
        tgz = next(workdir.glob("fontsource-nunito-*.tgz"))
        subprocess.run(["tar", "xzf", tgz.name], cwd=workdir, check=True)
        files = workdir / "package" / "files"
        rules = []
        for weight in (400, 700, 800):
            f = files / f"nunito-latin-{weight}-normal.woff2"
            if f.exists():
                rules.append(
                    f"@font-face{{font-family:'Nunito';font-weight:{weight};src:url('{f.as_uri()}') format('woff2');}}"
                )
        return "\n".join(rules)
    except Exception as exc:  # network refused, npm missing, etc.
        print(f"Nunito not available ({exc}); using fallback font", file=sys.stderr)
        return ""


def page_html(data: dict, width: int, height: int, fonts: str, name_px: int) -> str:
    lines = data["lines"]
    row_gap = max(10, name_px - 20)
    rows = []
    for line in lines:
        note = f'<div class="note">{html.escape(line["note"])}</div>' if line["note"] else ""
        rows.append(
            f'<div class="row"><div class="emoji">{line["emoji"]}</div>'
            f'<div><div class="name">{html.escape(line["name"])}</div>'
            f'<div class="when">{html.escape(line["when"])}</div>{note}</div></div>'
        )
    ongoing = data.get("ongoing") or []
    also = ""
    if ongoing:
        items = " · ".join(
            f'<span class="og"><span class="e">{o["emoji"]}</span> {html.escape(o["name"])} <i>{html.escape(o["until"])}</i></span>'
            for o in ongoing
        )
        also = f'<div class="also"><b>Also going on now</b><div>{items}</div></div>'
    more = (
        f'<div class="more">+ {data["hiddenCount"]} more free {"event" if data["hiddenCount"] == 1 else "events"} on the website</div>'
        if data.get("hiddenCount")
        else ""
    )
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
{fonts}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:{width}px;min-height:{height}px;font-family:'Nunito','DM Sans','Fira Sans',sans-serif;color:{INK};background:#fff;display:flex;flex-direction:column}}
.top{{background:{BLUE};padding:48px 64px 38px;color:#fff}}
.kicker{{font-size:30px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;opacity:.95}}
h1{{font-size:76px;line-height:1.02;font-weight:800;margin-top:10px}}
.range{{display:inline-block;margin-top:22px;background:#fff;color:{BLUE_INK};font-weight:800;font-size:34px;padding:8px 26px;border-radius:999px}}
.list{{flex:1;padding:36px 64px 20px;display:flex;flex-direction:column;gap:{row_gap}px}}
.row{{display:flex;gap:24px;align-items:flex-start}}
.emoji{{width:{name_px + 36}px;height:{name_px + 36}px;flex:none;border-radius:22px;background:{BLUE_TINT};display:flex;align-items:center;justify-content:center;font-size:{name_px + 4}px;font-family:'Noto Color Emoji',sans-serif}}
.name{{font-size:{name_px}px;font-weight:800;line-height:1.15}}
.when{{font-size:{name_px - 8}px;font-weight:700;color:{BLUE_INK};margin-top:4px}}
.note{{font-size:{name_px - 12}px;color:{MUTED};margin-top:2px}}
.more{{font-size:28px;color:{MUTED};font-weight:700;margin-top:4px}}
.also{{margin:0 64px 24px;background:{BLUE_TINT};border-radius:22px;padding:20px 26px;font-size:25px;line-height:1.45;color:{INK}}}
.also b{{display:block;font-size:24px;color:{BLUE_INK};text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}}
.also .og{{white-space:nowrap}} .also i{{font-style:normal;color:{MUTED}}} .also .e{{font-family:'Noto Color Emoji',sans-serif}}
.foot{{padding:30px 64px 48px;border-top:4px solid {BLUE_TINT};display:flex;justify-content:space-between;align-items:center;gap:24px}}
.foot .free{{background:{RED};color:#fff;font-weight:800;font-size:30px;padding:10px 24px;border-radius:999px;white-space:nowrap}}
.foot .site{{font-size:30px;font-weight:800;color:{BLUE_INK};text-align:right}}
.foot .site small{{display:block;font-size:24px;color:{MUTED};font-weight:700}}
</style></head><body>
<div class="top"><div class="kicker">Active Chicagoland</div><h1>{html.escape(data.get("headline", "Free this week"))}<br>in Chicagoland</h1><div class="range">{html.escape(data["range"])}</div></div>
<div class="list">{''.join(rows)}{more}</div>
{also}
<div class="foot"><div class="free">Free days</div><div class="site"><small>Hours, addresses &amp; booking:</small>chicagoactiveseniors.com</div></div>
</body></html>"""


def main() -> None:
    data = json.loads(Path(sys.argv[1]).read_text())
    out = Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    work = Path(tempfile.mkdtemp())
    fonts = nunito_css(work)

    # None height = as tall as the content (email images can be any height).
    sizes = {"facebook": (1080, 1350), "pinterest": (1000, 1500), "email": (1200, None)}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, (w, h) in sizes.items():
            if h is None:
                page = browser.new_page(viewport={"width": w, "height": 800})
                page_file = work / f"{name}.html"
                page_file.write_text(page_html(data, w, 0, fonts, 40))
                page.goto(page_file.as_uri())
                page.wait_for_timeout(300)
                page.screenshot(path=str(out / f"free-this-week-{data['weekStart']}-{name}.png"), full_page=True)
                page.close()
                continue
            page = browser.new_page(viewport={"width": w, "height": h})
            # Start with big text and step down until everything, footer
            # included, fits on the image.
            for name_px in range(42, 23, -2):
                page_file = work / f"{name}.html"
                page_file.write_text(page_html(data, w, h, fonts, name_px))
                page.goto(page_file.as_uri())
                page.wait_for_timeout(300)
                if not page.evaluate("document.body.scrollHeight > window.innerHeight"):
                    break
            else:
                print(f"WARNING: {name} image is still too tall at the smallest text size", file=sys.stderr)
            page.screenshot(path=str(out / f"free-this-week-{data['weekStart']}-{name}.png"))
            page.close()
        browser.close()

    for site in ("facebook", "nextdoor", "pinterest"):
        (out / f"caption-{site}.txt").write_text(
            data["caption"].replace("utm_source=facebook", f"utm_source={site}") + "\n"
        )
    shutil.rmtree(work, ignore_errors=True)
    print(f"Wrote images and captions to {out}")


if __name__ == "__main__":
    main()
