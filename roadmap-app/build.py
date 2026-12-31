"""Builds the interactive Trading Roadmap.
  python3 roadmap-app/build.py             -> public/roadmap/access/ (the live app files)
  python3 roadmap-app/build.py preview DIR -> one self-contained preview page in DIR
Edit app.html, then run this. No packages needed."""
import base64, pathlib, re, shutil, sys
HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent
OUT = ROOT / 'public/roadmap/access'
PREVIEW = sys.argv[1:2] == ['preview']
LINKS = {
    'COMMUNITY': 'https://www.skool.com/trading-roadmap-for-busy-women-6128/about',
    'CLASSROOM': 'https://www.skool.com/trading-roadmap-for-busy-women-6128/classroom',
    'KITFORM': '10234984',  # the roadmap form, same as kitRoadmapFormId in src/config.ts
    'IG': 'https://instagram.com/theprofitpenthouse',
    'DEMO': 'https://secure.gatesfx.com/links/go/1664',
    'INNER': 'https://theprofitpenthouse.com',
    'CIRCLE': 'https://www.skool.com/the-profit-penthouse-6394',  # members open it; Skool stops everyone else
    'CCTP': 'https://cctrendpro.com/ref/theprofitpenthouse',
    'YOUTUBE': 'https://youtube.com/playlist?list=PLEnKG8lRvnT4&amp;si=kISBC-LisIyg33ED',
    'TV': 'https://www.tradingview.com/pricing/?share_your_love=TheFXQueen&amp;mobileapp=true',
    'EBOOK': 'https://drive.google.com/file/d/1ADUvhUzfMV9otRLQq9oDxqg_SZmmwAI-/view?usp=drivesdk',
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
OGIMG = 'https://theprofitpenthouse.com/og-image.jpg'
TITLE, DESC = 'Learn to Trade Around the Life You Already Have', 'A free interactive Trading Roadmap for busy women: 12 short lessons, planned around your week.'
SHEAD = f'''<meta name="description" content="{DESC} From The Profit Penthouse.">
<meta name="theme-color" content="#0b0b0f">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="canonical" href="https://theprofitpenthouse.com/roadmap">
<meta property="og:type" content="website"><meta property="og:site_name" content="The Profit Penthouse">
<meta property="og:url" content="https://theprofitpenthouse.com/roadmap">
<meta property="og:title" content="{TITLE}"><meta property="og:description" content="{DESC}">
<meta property="og:image" content="{OGIMG}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{TITLE}">
<meta name="twitter:description" content="{DESC}"><meta name="twitter:image" content="{OGIMG}">'''


def render(kind):
    """kind: access (the Roadmap, no form), signup (/roadmap, form required) or preview (both in one page)"""
    s = (HERE / 'app.html').read_text()
    s = s.replace('<!--HEAD-->', {'access': HEAD, 'signup': SHEAD, 'preview': PHEAD}[kind])
    if kind == 'signup':
        s = re.sub(r'<span class="inside">.*?</span>', '', s)  # shorter small print on the sign-up page
        s = s.replace('<title>Your Trading Roadmap</title>', '<title>Free Interactive Trading Roadmap | The Profit Penthouse</title>')
    s = s.replace('@@PREVIEW@@', str(kind == 'preview').lower()).replace('@@GATE@@', str(kind != 'access').lower())
    s = s.replace('@@BOOKS@@', ''.join(f'<a href="{u}" target="_blank" rel="noopener"><div><b>{t}</b><p class="sm soft">{d}</p></div><span class="go">See book</span></a>' for t, d, u in BOOKS))
    for k, v in LINKS.items():
        s = s.replace(f'@@{k}@@', v)
    for k, (src, dst, mime) in FILES.items():
        url = {'access': dst, 'signup': '/roadmap/access/' + dst, 'preview': ''}[kind] or f'data:{mime};base64,' + base64.b64encode(src.read_bytes()).decode()
        s = s.replace(f'@@{k}@@', url)
    if kind == 'signup':  # opt-in first: no Skool link in the public page's code; the Roadmap opens after sign-up
        s = re.sub(r'https://www\.skool\.com/[\w/-]+', '/roadmap/access/', s)
    assert '@@' not in s
    return s


if PREVIEW:
    out = pathlib.Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    (out / 'index.html').write_text(render('preview'))
else:
    for src, dst, _ in FILES.values():
        (OUT / dst).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, OUT / dst)
    (OUT / 'index.html').write_text(render('access'))
    (HERE / 'roadmap-page.html').write_text(render('signup'))
    for f in ('sw.js', 'manifest.webmanifest'):
        shutil.copyfile(HERE / f, OUT / f)
    shutil.copytree(HERE / 'icons', OUT / 'icons', dirs_exist_ok=True)
print('built')
