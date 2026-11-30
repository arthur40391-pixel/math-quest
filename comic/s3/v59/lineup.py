# 人物比例對照圖：python3 lineup.py scale.json out.png
# scale.json：{"檔名(不含 .webp)": 顯示高度px, ...}；每張圖以腳底對齊同一條地平線，旁邊固定放 hero_idle（170px）當基準，背景有 10px 格線。
import sys, json
from PIL import Image, ImageDraw
sc = json.load(open(sys.argv[1], encoding='utf-8'))
base = '/home/user/math-quest/comic/s3/'
def load(n):
    p = base + ('v46/' + n[4:] if n.startswith('v46:') else 'v59/' + n) + '.webp'
    return Image.open(p).convert('RGBA')
ref = load('v46:hero_idle'); ref = ref.resize((round(ref.width * 170 / ref.height), 170), Image.LANCZOS)
items = []
for n, h in sc.items():
    im = load(n); items.append((n, im.resize((max(1, round(im.width * h / im.height)), int(h)), Image.LANCZOS)))
cols = 5; cw = 330; ch = 290
W = Image.new('RGBA', (cols * cw, ((len(items) + cols - 1) // cols) * ch), (40, 32, 64, 255)); d = ImageDraw.Draw(W)
for k, (n, im) in enumerate(items):
    x0 = (k % cols) * cw; y0 = (k // cols) * ch; ground = y0 + ch - 30
    for y in range(ground, y0, -10): d.line([(x0, y), (x0 + cw - 4, y)], fill=(70, 60, 100, 255) if (ground - y) % 50 else (110, 95, 150, 255))
    W.alpha_composite(ref, (x0 + 6, ground - ref.height)); W.alpha_composite(im, (x0 + 6 + ref.width + 8, ground - im.height))
    d.text((x0 + 6, ground + 6), n + '  h=' + str(sc[n]), fill=(253, 230, 138, 255))
W.save(sys.argv[2])
