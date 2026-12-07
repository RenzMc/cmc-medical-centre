"""QA responsif: cek overflow horizontal + ambil screenshot per breakpoint."""
import asyncio, json, os
from playwright.async_api import async_playwright

SHOT = "/workspace/.screenshots"
os.makedirs(SHOT, exist_ok=True)

VIEWPORTS = [
    ("android-s", 360, 800, 2),
    ("android-m", 390, 844, 2),
    ("android-l", 430, 932, 2),
    ("iphone", 375, 812, 2),
    ("tablet-p", 768, 1024, 2),
    ("tablet-l", 1024, 768, 2),
    ("laptop", 1366, 768, 1),
    ("desktop", 1440, 900, 1),
    ("wide", 1920, 1080, 1),
    ("ultrawide", 2560, 1440, 1),
]

SECTIONS = ["#tentang", "#layanan", "#fasilitas", "#bpjs", "#lokasi", "#kontak"]

OVERFLOW_JS = """() => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    if (r.right > vw + 1.5 || r.left < -1.5) {
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.visibility === 'hidden' || cs.opacity === '0') return;
      bad.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 70),
                 left: Math.round(r.left), right: Math.round(r.right) });
    }
  });
  return { vw, scrollW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth,
           count: bad.length, sample: bad.slice(0, 8) };
}"""


async def main():
    report = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
        )
        for name, w, h, dpr in VIEWPORTS:
            ctx = await browser.new_context(
                viewport={"width": w, "height": h}, device_scale_factor=1,
                is_mobile=w < 900, has_touch=w < 900,
            )
            page = await ctx.new_page()
            await page.goto("http://127.0.0.1:3000/?q=low", wait_until="load", timeout=90000)
            await page.wait_for_timeout(6500)
            info = await page.evaluate(OVERFLOW_JS)
            report.append({"vp": name, "w": w, "h": h, **info})
            print(name, w, "scrollW", info["scrollW"], "overflowEls", info["count"])

            await page.screenshot(path=f"{SHOT}/qa-{name}-hero.jpg", quality=80, type="jpeg")

            for sec in SECTIONS:
                try:
                    await page.evaluate(
                        """(sel) => { const el = document.querySelector(sel);
                           if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'instant' }); }""",
                        sec,
                    )
                except Exception:
                    pass
                await page.wait_for_timeout(1200)
                await page.screenshot(
                    path=f"{SHOT}/qa-{name}-{sec.strip('#')}.jpg", quality=80, type="jpeg"
                )

            if w < 900:
                try:
                    await page.evaluate("window.scrollTo(0,0)")
                    await page.wait_for_timeout(600)
                    btn = page.locator("header button").first
                    await btn.click()
                    await page.wait_for_timeout(700)
                    await page.screenshot(path=f"{SHOT}/qa-{name}-menu.jpg", quality=80, type="jpeg")
                except Exception as e:
                    print("menu fail", name, e)

            await ctx.close()
        await browser.close()

    open("/workspace/.screenshots/qa-report.json", "w").write(json.dumps(report, indent=1))
    print("DONE")


asyncio.run(main())
