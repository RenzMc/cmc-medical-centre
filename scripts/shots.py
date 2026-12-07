import asyncio, os
from playwright.async_api import async_playwright

SHOT = "/workspace/.screenshots"
os.makedirs(SHOT, exist_ok=True)
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]


async def stage_shots():
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=ARGS)
        page = await browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        await page.goto("http://127.0.0.1:3000/", wait_until="load", timeout=120000)
        await page.wait_for_timeout(9000)
        info = await page.evaluate("""() => {
            const s = document.querySelector('#jelajah');
            return { top: s.offsetTop, h: s.offsetHeight, vh: innerHeight, doc: document.body.scrollHeight };
        }""")
        print("stage", info)
        for i, prog in enumerate([0.02, 0.18, 0.36, 0.55, 0.67, 0.80, 0.95]):
            y = info["top"] + prog * (info["h"] - info["vh"])
            await page.evaluate(f"window.scrollTo(0, {y})")
            await page.wait_for_timeout(4500)
            await page.screenshot(path=f"{SHOT}/stage{i+1}.jpg", quality=88, type="jpeg")
            print("shot", i + 1, prog)
        await browser.close()


async def full_page():
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=ARGS)
        for name, w, h, dsf in [("desktop", 1440, 900, 1), ("mobile", 390, 844, 2)]:
            page = await browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=dsf)
            await page.goto("http://127.0.0.1:3000/", wait_until="load", timeout=120000)
            await page.wait_for_timeout(6000)
            total = await page.evaluate("document.body.scrollHeight")
            for y in range(0, total, int(h * 0.8)):
                await page.evaluate(f"window.scrollTo(0,{y})")
                await page.wait_for_timeout(350)
            await page.evaluate("window.scrollTo(0,0)")
            await page.wait_for_timeout(1200)
            await page.screenshot(path=f"{SHOT}/full-{name}.jpg", full_page=True, quality=82, type="jpeg")
            print("full", name, total)
            await page.close()
        await browser.close()


async def main():
    await stage_shots()
    await full_page()

asyncio.run(main())
