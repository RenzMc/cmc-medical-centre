import asyncio
from playwright.async_api import async_playwright

ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        page = await b.new_page(viewport={"width": 1440, "height": 900})
        page.on("console", lambda m: print("CONSOLE", m.type, m.text[:400]))
        page.on("pageerror", lambda e: print("PAGEERROR", str(e)[:800]))
        await page.goto("http://127.0.0.1:3000/", wait_until="load", timeout=120000)
        await page.wait_for_timeout(8000)
        html = await page.content()
        print("LEN", len(html))
        print(html[:1200])
        ids = await page.evaluate("Array.from(document.querySelectorAll('section[id]')).map(e=>e.id)")
        print("IDS", ids)
        await page.screenshot(path="/workspace/.screenshots/debug2.jpg", quality=80, type="jpeg")
        await b.close()

asyncio.run(main())
