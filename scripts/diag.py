import asyncio, sys
from playwright.async_api import async_playwright

ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
URL = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000/"
OUT = sys.argv[2] if len(sys.argv) > 2 else "diag"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        page = await b.new_page(viewport={"width": 1440, "height": 900})
        page.on("pageerror", lambda e: print("PAGEERROR", str(e)[:300]))
        await page.goto(URL, wait_until="load", timeout=120000)
        await page.wait_for_timeout(11000)
        await page.screenshot(path=f"/workspace/.screenshots/{OUT}.jpg", quality=88, type="jpeg")
        await b.close()

asyncio.run(main())
