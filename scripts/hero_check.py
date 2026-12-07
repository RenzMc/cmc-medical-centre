import asyncio
from playwright.async_api import async_playwright

SHOTS = [
    ("h375", 375, 812),
    ("h768", 768, 1024),
    ("h1024", 1024, 768),
    ("h1440", 1440, 900),
    ("h2560", 2560, 1440),
]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        for name, w, h in SHOTS:
            pg = await b.new_page(viewport={"width": w, "height": h})
            await pg.goto("http://localhost:3000/?q=low", wait_until="networkidle")
            await pg.wait_for_timeout(4500)
            await pg.screenshot(path=f"/workspace/.screenshots/{name}.jpg", type="jpeg", quality=82, animations="disabled", timeout=60000)
            print(name, "ok", flush=True)
            await pg.close()
        await b.close()

asyncio.run(main())
