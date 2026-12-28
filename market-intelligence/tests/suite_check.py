"""Browser checks: existing Suite pages are unchanged, and Market Intelligence works on phone and desktop.
Run: node suite/build.mjs && python3 tests/suite_check.py [screenshot folder]   (needs: pip install playwright)
TradingView frames are replaced with a stub, so this never loads TradingView."""
import functools, http.server, json, pathlib, sys, threading, urllib.parse
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parents[1]
FILES = {'/base': HERE/'suite/suite-base.html', '/off': HERE.parent/'public/suite.html', '/on': HERE/'preview/suite-preview.html'}
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(s):
        p = FILES.get(s.path.split('?')[0]); s.send_response(200 if p else 404); s.send_header('Content-Type', 'text/html; charset=utf-8'); s.end_headers()
        if p: s.wfile.write(p.read_bytes())
    def log_message(s, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}'; out = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
VIEWS = ['home', 'calculators/position', 'journal', 'discipline', 'markets', 'learn', 'more', 'settings']
def text(pg, v):
    pg.evaluate(f"location.hash='{v}'"); pg.wait_for_timeout(120)
    return pg.evaluate(f"document.getElementById('v-{v.split('/')[0]}').innerText")
with sync_playwright() as p:
    b = p.chromium.launch(); res = {}
    def page(path, w=1280, h=900, mobile=False):
        c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2 if mobile else 1, is_mobile=mobile, has_touch=mobile, timezone_id='America/Chicago')
        pg = c.new_page(); pg.clock.install(time='2026-12-28T15:00:00Z'); errs = []; urls = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        c.route('**/*', lambda r: (urls.append(r.request.url), r.fulfill(body='<body style="font:16px sans-serif;color:#999;background:#141416">TradingView frame (not loaded in tests)', content_type='text/html'))[1] if '127.0.0.1' not in r.request.url else r.continue_())
        pg.goto(URL + path)
        if pg.locator('#ack-accept').count():
            pg.evaluate("document.querySelectorAll('[data-ack]').forEach(x => x.click())"); pg.click('#ack-accept'); pg.wait_for_timeout(600)
        if pg.locator('[data-wz=close]').count(): pg.locator('[data-wz=close]').first.click()
        return pg, errs, urls
    for k in ['/base', '/off', '/on']:
        pg, errs, urls = page(k); pg.clock.pause_at('2026-12-28T15:01:00Z')
        res[k] = {v: text(pg, v) for v in VIEWS}; assert not errs, (k, errs); assert not urls, 'no outside requests on load'
    for v in VIEWS:
        assert res['/base'][v] == res['/off'][v], f'OFF build changed {v}'
        if v not in ('home', 'markets', 'more'): assert res['/base'][v] == res['/on'][v], f'ON build changed {v}'
    for v in ('home', 'markets', 'more'):
        gone = [l for l in res['/base'][v].splitlines() if l.strip() and l not in res['/on'][v]]
        assert all('Why links instead' in l for l in gone), (v, gone)
    pg, errs, _ = page('/off'); pg.evaluate("location.hash='intel'"); pg.wait_for_timeout(100)
    assert pg.locator('#v-intel').count() == 0 and pg.locator('#v-home.on').count() == 1, 'section is absent when off'
    for name, w, h, m in [('desktop', 1280, 900, False), ('phone', 390, 844, True), ('small', 320, 640, True)]:
        pg, errs, urls = page('/on', w, h, m); pg.evaluate("location.hash='markets'"); pg.click('text=Open Market Intelligence'); pg.wait_for_timeout(200)
        assert pg.locator('#v-intel.on').count() == 1 and pg.locator('nav.tabs a[aria-current=page]').inner_text().strip().endswith('Markets')
        if errs: raise AssertionError(errs)
        for s in ['MGC', 'MNQ', 'MYM', 'SIL', 'MCL']:
            pg.click(f'[data-sym={s}]'); href = pg.get_attribute('#mi-market a.btn.pri', 'href'); code = urllib.parse.parse_qs(urllib.parse.urlparse(href).query)['symbol'][0]
            assert code == {'MGC': 'COMEX_MINI:MGC1!', 'MNQ': 'CME_MINI:MNQ1!', 'MYM': 'CBOT_MINI:MYM1!', 'SIL': 'COMEX_MINI:SIL1!', 'MCL': 'NYMEX:MCL1!'}[s], code
        pg.click('[data-sym=MGC]'); assert not urls, 'nothing loads from TradingView until asked'
        if out: pg.screenshot(path=out/f'{name}.png', full_page=True)
        pg.click('#mi-rel'); pg.wait_for_timeout(200); assert 'not MGC futures' in pg.inner_text('#mi-chart'); pg.click('#mi-cal-btn'); pg.wait_for_timeout(200)
        assert len(urls) >= 2 and all(u.startswith('https://www.tradingview-widget.com/') for u in urls), urls
        pg.click('[data-side=bear]'); assert 'Bearish impulse' in pg.inner_text('#mi-phases')
        pg.locator('[data-check="0"]').check(); pg.reload(); pg.evaluate("location.hash='intel'"); pg.wait_for_timeout(200)
        assert pg.locator('[data-check="0"]').is_checked() and pg.locator('[data-side=bear]').get_attribute('aria-pressed') == 'true'
        assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'{name} scrolls sideways'
        assert pg.inner_text('#mi-sess').strip(); assert not errs, (name, errs)
        pg.click('text=Record my analysis'); pg.wait_for_timeout(150); assert pg.locator('#ws-form').is_visible()
    print('PASS: existing pages unchanged; Market Intelligence works on desktop, phone and small phone'); b.close()
