"""Builds the interactive Trading Roadmap.
  python3 roadmap-app/build.py             -> public/roadmap/access/ (the live app files)
  python3 roadmap-app/build.py preview DIR -> one self-contained preview page in DIR
Edit app.html, then run this. No packages needed."""
import base64, pathlib, shutil, sys
HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent
OUT = ROOT / 'public/roadmap/access'
PREVIEW = sys.argv[1:2] == ['preview']
LINKS = {
    'COMMUNITY': 'https://www.skool.com/trading-roadmap-for-busy-women-6128/about',
    'CLASSROOM': 'https://www.skool.com/trading-roadmap-for-busy-women-6128/classroom',
    'KITFORM': '10234984',  # the roadmap form, same as kitRoadmapFormId in src/config.ts
    'INNER': 'https://theprofitpenthouse.com',
    'CCTP': 'https://cctrendpro.com/ref/theprofitpenthouse',
    'YOUTUBE': 'https://youtube.com/playlist?list=PLEnKG8lRvnT4&amp;si=kISBC-LisIyg33ED',
    'TV': 'https://www.tradingview.com/pricing/?share_your_love=TheFXQueen&amp;mobileapp=true',
    'EBOOK': 'https://drive.google.com/file/d/1p4inX6MqAYpmJZY-x2xfYtgGaYGCN5uz/view?usp=drivesdk',
}
BOOKS = [
    ('Trading in the Zone', 'Mark Douglas. For mindset and thinking in probabilities.', 'https://www.amazon.com/dp/0735201447?tag=laquoniahende-20'),
    ('Naked Forex', 'Alex Nekritin and Walter Peters. For reading price without indicators.', 'https://www.amazon.com/s?k=Naked+Forex+Nekritin+Peters&amp;tag=laquoniahende-20'),
]
FILES = {
    'MANROPE': (HERE / 'assets/manrope.woff2', 'fonts/manrope.woff2', 'font/woff2'),
    'CAPTAIN': (ROOT / 'src/assets/fonts/american-captain.woff2', 'fonts/american-captain.woff2', 'font/woff2'),
    'SIGNATURE': (ROOT / 'src/assets/fonts/brother-signature.woff2', 'fonts/brother-signature.woff2', 'font/woff2'),
    'PHOTO': (HERE / 'assets/shantae.webp', 'img/shantae.webp', 'image/webp'),
}
HEAD = '''<meta name="description" content="Free beginner trading lessons from The Profit Penthouse, planned around your week.">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0b0b0f">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Roadmap">
<meta name="apple-mobile-web-app-status-bar-style" content="black">'''
PHEAD = '''<meta name="claude:search" content="Preview of a free beginner trading app from The Profit Penthouse for busy career women. Pick a starting point and free evenings, get a weekly study plan, and work through 12 lessons that start with risk and demo trading, then market structure and smart money concepts, with pink candlestick charts, quick checks, a glossary, an install guide and a completion page. Black, blush pink and gold.">'''
s = (HERE / 'app.html').read_text()
s = s.replace('<!--HEAD-->', PHEAD if PREVIEW else HEAD).replace('@@PREVIEW@@', 'true' if PREVIEW else 'false')
s = s.replace('@@BOOKS@@', ''.join(f'<a href="{u}" target="_blank" rel="noopener"><div><b>{t}</b><p class="sm soft">{d}</p></div><span class="go">See book</span></a>' for t, d, u in BOOKS))
for k, v in LINKS.items():
    s = s.replace(f'@@{k}@@', v)
for k, (src, dst, mime) in FILES.items():
    if PREVIEW:
        s = s.replace(f'@@{k}@@', f'data:{mime};base64,' + base64.b64encode(src.read_bytes()).decode())
    else:
        s = s.replace(f'@@{k}@@', dst)
        (OUT / dst).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, OUT / dst)
assert '@@' not in s
out = pathlib.Path(sys.argv[2]) if PREVIEW else OUT
out.mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(s)
if not PREVIEW:
    for f in ('sw.js', 'manifest.webmanifest'):
        shutil.copyfile(HERE / f, OUT / f)
    shutil.copytree(HERE / 'icons', OUT / 'icons', dirs_exist_ok=True)
print(out, len(s))
