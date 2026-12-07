import asyncio, sys
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=[
            "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
            "--no-sandbox",
        ])
        errs = []
        for name, w, h in [("prod-1440", 1440, 900), ("prod-375", 375, 812)]:
            pg = await b.new_page(viewport={"width": w, "height": h})
            pg.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type == "error" else None)
            pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
            await pg.goto("http://localhost:3100/?q=low", wait_until="networkidle", timeout=90000)
            await pg.wait_for_timeout(5000)
            await pg.screenshot(path=f"/workspace/.screenshots/{name}.jpg", type="jpeg", quality=82,
                                animations="disabled", timeout=60000)
            print(name, "ok")
            await pg.close()
        print("--- console errors ---")
        for e in errs[:20]:
            print(e)
        if not errs:
            print("(none)")
        await b.close()

asyncio.run(main())
