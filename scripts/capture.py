import asyncio, base64, os, sys
from playwright.async_api import async_playwright

OUT = "/workspace/cmc-clinic/public/images/clinic"
SHOT = "/workspace/.screenshots"
os.makedirs(OUT, exist_ok=True)
os.makedirs(SHOT, exist_ok=True)

async def grab_canvas(page, path, quality=92):
    data = await page.evaluate(
        """() => {
            const c = document.querySelector('canvas');
            if (!c) return null;
            return c.toDataURL('image/jpeg', 0.92);
        }"""
    )
    if not data:
        print("no canvas data", path)
        return False
    raw = base64.b64decode(data.split(",", 1)[1])
    open(path, "wb").write(raw)
    print("saved", path, len(raw) // 1024, "KB")
    return True

async def main():
    points = [(1, "0.03"), (2, "0.40"), (3, "0.66"), (4, "0.78"), (5, "0.88"), (6, "0.96")]
    async with async_playwright() as p:
        for n, pv in points:
            browser = await p.chromium.launch(
                args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
            )
            page = await browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
            try:
                await page.goto(
                    f"http://127.0.0.1:3000/?p={pv}&clean=1&q=medium",
                    wait_until="load", timeout=90000,
                )
                await page.wait_for_timeout(22000)
                ok = await grab_canvas(page, f"{SHOT}/scene{n}.jpg")
                if n == 1 and ok:
                    await grab_canvas(page, f"{OUT}/aerial.jpg")
            except Exception as e:
                print("scene", n, "failed:", type(e).__name__, e)
            await browser.close()

        # medical showcase (canvas kedua di section fasilitas)
        browser = await p.chromium.launch(
            args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
        )
        page = await browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        try:
            await page.goto("http://127.0.0.1:3000/?q=medium", wait_until="load", timeout=90000)
            await page.wait_for_timeout(4000)
            el = page.locator("#fasilitas canvas")
            await el.scroll_into_view_if_needed()
            await page.wait_for_timeout(12000)
            canvases = page.locator("canvas")
            count = await canvases.count()
            print("canvas count", count)
            if count > 1:
                data = await canvases.nth(count - 1).evaluate("c => c.toDataURL('image/jpeg', 0.92)")
                raw = base64.b64decode(data.split(",", 1)[1])
                open(f"{OUT}/medical.jpg", "wb").write(raw)
                print("saved medical", len(raw) // 1024, "KB")
        except Exception as e:
            print("medical failed:", type(e).__name__, e)
        await browser.close()

asyncio.run(main())
