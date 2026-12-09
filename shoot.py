"""Usage: python shoot.py <width> <outdir> [slug-prefix ...]  -> one PNG per section element."""
import sys, os, glob, re
from playwright.sync_api import sync_playwright
w = int(sys.argv[1]); out = sys.argv[2]; only = sys.argv[3:]
os.makedirs(out, exist_ok=True)
root = os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    try: b = p.chromium.launch(channel="chrome")
    except Exception: b = p.chromium.launch()
    pg = b.new_page(viewport={"width": w, "height": 900})
    pg.goto("http://localhost:8765/index.html"); pg.wait_for_timeout(1500)
    pg.add_style_tag(content="header{position:static!important}*{animation:none!important;transition:none!important}")
    els = pg.query_selector_all("body > header, main > *, body > footer")
    names = [os.path.basename(f)[:-5] for f in sorted(glob.glob(os.path.join(root, "sections", "*.html")))]
    hdr = [n for n in names if n.startswith("01-")]; ftr = [n for n in names if n.startswith("47-")]
    order = hdr + [n for n in names if n not in hdr + ftr] + ftr
    print(len(els), len(order))
    for el, n in zip(els, order):
        if only and not any(n.startswith(o) for o in only): continue
        el.scroll_into_view_if_needed(); pg.wait_for_timeout(150)
        el.screenshot(path=os.path.join(out, f"{n}.png"))
    b.close()
