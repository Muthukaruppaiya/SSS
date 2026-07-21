import re
from pathlib import Path

official = Path('_official')
out_dir = Path('_official/extracted')
out_dir.mkdir(exist_ok=True)

def strip_tags(html: str) -> str:
    html = re.sub(r'(?is)<script.*?</script>', '', html)
    html = re.sub(r'(?is)<style.*?</style>', '', html)
    html = re.sub(r'(?is)<!--.*?-->', '', html)
    text = re.sub(r'(?is)<br\s*/?>', '\n', html)
    text = re.sub(r'(?is)</p>', '\n\n', text)
    text = re.sub(r'(?is)</li>', '\n', text)
    text = re.sub(r'(?is)</h[1-6]>', '\n\n', text)
    text = re.sub(r'(?is)<[^>]+>', '', text)
    repl = {
        '&nbsp;': ' ', '&ldquo;': '"', '&rdquo;': '"', '&amp;': '&',
        '&lt;': '<', '&gt;': '>', '&#x203A;': '›', '&times;': 'x',
    }
    for a, b in repl.items():
        text = text.replace(a, b)
    text = re.sub(r'[ \t]+\n', '\n', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

for p in sorted(official.glob('*.html')):
    if p.name.endswith('_text.txt'):
        continue
    html = p.read_text(encoding='utf-8', errors='ignore')
    # Prefer main content area markers used on SSS site
    chunk = html
    for pat in [
        r'(?is)<div[^>]+id=["\']middle["\'][^>]*>(.*?)<div[^>]+id=["\']footer',
        r'(?is)<div[^>]+class=["\'][^"\']*content[^"\']*["\'][^>]*>(.*)',
    ]:
        m = re.search(pat, html)
        if m:
            chunk = m.group(1)
            break
    text = strip_tags(chunk)
    (out_dir / (p.stem + '.txt')).write_text(text, encoding='utf-8')
    print(f'{p.name}: {len(text)} chars')
