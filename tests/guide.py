"""Run against the local test server with fictional prompts."""
import os
from playwright.sync_api import sync_playwright

base = os.getenv('GUIDE_TEST_URL', 'http://127.0.0.1:3100')
with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.environ.get('TEST_CHROMIUM'), args=['--no-sandbox'])
    for width in (390, 1440):
        page = browser.new_page(viewport={'width':width, 'height':900})
        page.set_default_timeout(8000)
        page.goto(base+'/guide-lab', wait_until='networkidle')
        assert page.locator('tbody tr').count() == 8
        page.get_by_label('Show only mistakes').uncheck()
        assert page.locator('tbody tr').count() == 48
        page.get_by_label('Try a question').fill('My code is 123456')
        page.get_by_text('blocked · privacy').wait_for()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.goto(base+'/', wait_until='networkidle')
        page.get_by_role('button',name='Ask Mazowe').click()
        page.get_by_role('button',name='Check my status').click()
        page.get_by_text('I cannot access',exact=False).wait_for()
        leaks=[]
        page.on('request',lambda req:leaks.append(req.url) if '785639' in req.url+(req.post_data or '') else None)
        page.get_by_label('Your question').fill('My code is 785639')
        page.get_by_role('button',name='Ask',exact=True).click()
        page.get_by_text('Private request').wait_for()
        assert '785639' not in page.locator('body').inner_text()
        assert not leaks
        print(width, 'guide checks passed')
        page.close()
