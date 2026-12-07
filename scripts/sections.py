"""Screenshot per section pada dua viewport (desktop 1440 & mobile 375)."""
import asyncio
from playwright.async_api import async_playwright

SHOT = "/workspace/.screenshots"
SECTIONS = ["tentang", "layanan", "fasilitas", "bpjs", "alur", "lokasi", "kontak"]
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]


async def run(browser, tag, w, h, mobile):
    ctx = await browser.new_context(
        viewport={"width": w, "height": h}, device_scale_factor=1,
        is_mobile=mobile, has_touch=mobile,
    )
    page = await ctx.new_page()
    page.on("pageerror", lambda e: print("ERR", str(e)[:160], flush=True))
    await page.goto("http://127.0.0.1:3000/?q=low", wait_until="load", timeout=90000)
    await page.wait_for_timeout(4000)
    for sec in SECTIONS:
        ok = await page.evaluate(
            """(sel) => { const el = document.getElementById(sel);
                 if (!el) return false;
                 window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'instant' });
                 return true; }""",
            sec,
        )
        if not ok:
            print("missing", sec, flush=True)
            continue
        await page.wait_for_timeout(1400)
        await page.screenshot(path=f"{SHOT}/{tag}-{sec}.jpg", quality=80, type="jpeg", animations="disabled", timeout=60000)
        print(tag, sec, flush=True)
    await page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    await page.wait_for_timeout(1200)
    await page.screenshot(path=f"{SHOT}/{tag}-footer.jpg", quality=80, type="jpeg", animations="disabled", timeout=60000)
    print(tag, "footer", flush=True)
    await ctx.close()


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        await run(b, "d", 1440, 900, False)
        await run(b, "m", 375, 812, True)
        await b.close()
    print("DONE", flush=True)

asyncio.run(main())
