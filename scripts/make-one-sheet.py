"""Render scripts/one-sheet.html to public/downloads/andy-cotgreave-speaker-one-sheet.pdf.

Needs Python with Playwright and a Chrome/Chromium install:
    pip install playwright && playwright install chromium
    python3 scripts/make-one-sheet.py
"""
import asyncio, pathlib, shutil
from playwright.async_api import async_playwright

root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'scripts' / 'one-sheet.html'
out = root / 'public' / 'downloads' / 'andy-cotgreave-speaker-one-sheet.pdf'

async def main():
    async with async_playwright() as p:
        chrome = shutil.which('google-chrome') or shutil.which('chromium')
        browser = await p.chromium.launch(executable_path=chrome, args=['--no-sandbox']) if chrome else await p.chromium.launch()
        page = await browser.new_page()
        await page.goto(src.as_uri(), wait_until='networkidle')
        out.parent.mkdir(parents=True, exist_ok=True)
        await page.pdf(path=str(out), format='A4', print_background=True)
        await browser.close()
    print('wrote', out)

asyncio.run(main())
