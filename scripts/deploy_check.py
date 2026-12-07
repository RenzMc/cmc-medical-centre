import asyncio
from playwright.async_api import async_playwright

URL = "https://sites.super.myninja.ai/54e44089-da7d-4779-8283-3d45082b3a53/530b2281/index.html"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=[
            "--use-gl=angle", "--use-angle=swiftshader",
            "--enable-unsafe-swiftshader", "--no-sandbox",
        ])
        errs = []
        pg = await b.new_page(viewport={"width": 1440, "height": 900})
        pg.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        await pg.goto(URL, wait_until="networkidle", timeout=120000)
        await pg.wait_for_timeout(7000)
        await pg.screenshot(path="/workspace/.screenshots/deployed.jpg", type="jpeg",
                            quality=82, animations="disabled", timeout=60000)
        print("shot ok")
        print("errors:", errs[:10] if errs else "(none)")
        await b.close()

asyncio.run(main())
