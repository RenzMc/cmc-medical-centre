import asyncio, os
from playwright.async_api import async_playwright

SHOT = "/workspace/.screenshots"
os.makedirs(SHOT, exist_ok=True)
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=ARGS)
        page = await browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        await page.goto("http://127.0.0.1:3000/", wait_until="load", timeout=120000)
        await page.wait_for_timeout(10000)
        info = await page.evaluate("""() => {
            const s = document.querySelector('#jelajah');
            return { top: s.offsetTop, h: s.offsetHeight, vh: innerHeight };
        }""")
        print("stage", info)
        for i, prog in enumerate([0.02, 0.18, 0.36, 0.55, 0.67, 0.80, 0.95]):
            y = info["top"] + prog * (info["h"] - info["vh"])
            await page.evaluate(f"window.scrollTo(0, {y})")
            await page.wait_for_timeout(5000)
            await page.screenshot(path=f"{SHOT}/v3-{i+1}.jpg", quality=88, type="jpeg")
            print("shot", i + 1, prog)
        await browser.close()

asyncio.run(main())
