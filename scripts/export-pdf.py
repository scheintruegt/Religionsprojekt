"""Erzeugt public/downloads/kirchenbau-folien.pdf aus der Druckansicht (?ansicht=druck) des laufenden Dev-Servers."""
import asyncio
from playwright.async_api import async_playwright, expect

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1920, "height": 1080})
        await page.goto("http://localhost:8080/?ansicht=druck")
        await expect(page.get_by_role("article")).to_have_count(8)
        await page.wait_for_function("document.fonts.status==='loaded' && [...document.images].every(i=>i.complete&&i.naturalWidth>0)")
        await page.pdf(path="public/downloads/kirchenbau-folien.pdf", width="1920px", height="1080px", print_background=True, prefer_css_page_size=True)
        await browser.close()

asyncio.run(main())
