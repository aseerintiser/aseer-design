"""python3 render.py  ->  players.jpg (4:3 card) and players-wide.jpg (16:9 hero). Needs Playwright."""
import pathlib
from playwright.sync_api import sync_playwright
h=pathlib.Path(__file__).resolve().parent
with sync_playwright() as p:
    b=p.chromium.launch()
    for q,w,t,n in(("",1600,1200,"players"),("?wide",1920,1080,"players-wide")):
        g=b.new_page(viewport={"width":w,"height":t}); g.goto((h/"cover.html").as_uri()+q); g.evaluate("document.fonts.ready"); g.wait_for_timeout(300)
        g.screenshot(path=str(h/f"{n}.jpg"),type="jpeg",quality=93)
