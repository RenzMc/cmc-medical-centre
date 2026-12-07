"""QA responsif cepat: cek overflow horizontal + screenshot hero & full-page."""
import asyncio, json, os
from playwright.async_api import async_playwright

SHOT = "/workspace/.screenshots"
os.makedirs(SHOT, exist_ok=True)

VIEWPORTS = [
    ("android-s", 360, 800),
    ("iphone", 375, 812),
    ("android-l", 430, 932),
    ("tablet-p", 768, 1024),
    ("tablet-l", 1024, 768),
    ("laptop", 1366, 768),
    ("desktop", 1440, 900),
    ("wide", 1920, 1080),
    ("ultrawide", 2560, 1440),
]

OVERFLOW_JS = """() => {
  const vw = document.documentElement.clientWidth;
  const bad = [];
  document.querySelectorAll('body *').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    if (r.right > vw + 1.5 || r.left < -1.5) {
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.visibility === 'hidden' || cs.opacity === '0') return;
      bad.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60),
                 left: Math.round(r.left), right: Math.round(r.right) });
    }
  });
  return { vw, scrollW: document.documentElement.scrollWidth, count: bad.length, sample: bad.slice(0, 6) };
}"""


async def main():
    report = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
        )
        for name, w, h in VIEWPORTS:
            ctx = await browser.new_context(
                viewport={"width": w, "height": h}, device_scale_factor=1,
                is_mobile=w < 900, has_touch=w < 900,
            )
            page = await ctx.new_page()
            await page.goto("http://127.0.0.1:3000/?q=low", wait_until="load", timeout=90000)
            await page.wait_for_timeout(3500)
            info = await page.evaluate(OVERFLOW_JS)
            report.append({"vp": name, "w": w, "h": h, **info})
            print(f'{name:10s} {w:5d} scrollW={info["scrollW"]:5d} overflow={info["count"]}', flush=True)
            if info["count"]:
                for s in info["sample"]:
                    print("   ", s, flush=True)
            await page.screenshot(path=f"{SHOT}/qa-{name}-hero.jpg", quality=78, type="jpeg")
            if name in ("desktop", "iphone"):
                await page.screenshot(path=f"{SHOT}/full-{name}.jpg", quality=72, type="jpeg", full_page=True)
            await ctx.close()
        await browser.close()

    open(f"{SHOT}/qa-report.json", "w").write(json.dumps(report, indent=1))
    print("DONE", flush=True)

asyncio.run(main())
