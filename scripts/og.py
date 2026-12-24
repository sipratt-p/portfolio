#!/usr/bin/env python3
"""Render static 1200x630 Open Graph cards for every route.

    node scripts/generate-seo.mjs   # writes scripts/og-routes.json
    python3 scripts/og.py           # writes public/og/<key>.jpg

Each card has the colour of its section, as on the page: papers blue, blog ink, work red, Lab violet with the
series still, everything else near-black. The home card uses the painting from the top of the site
(scripts/og-painting.jpg, a capture of the live canvas). Fonts are the site's own (public/fonts).
Needs Pillow with WOFF2 support (FreeType built with Brotli).
"""
import json
import pathlib
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ROOT / 'public' / 'fonts'
OUT = ROOT / 'public' / 'og'
W, H, PAD = 1200, 630, 72

GROUND = (9, 12, 24)
KINDS = {'papers': (31, 71, 255), 'blog': (42, 51, 80), 'work': (211, 20, 12), 'lab': (11, 10, 28)}
WHITE = (255, 255, 255)
SOFT = {'papers': (226, 231, 255), 'blog': (217, 222, 238), 'work': (255, 226, 223), 'lab': (201, 199, 232)}
VIOLET = (138, 75, 181)


def font(name, size, weight):
    f = ImageFont.truetype(str(FONTS / name), size)
    f.set_variation_by_axes([weight])
    return f


def sans(size, weight=700):
    return font('familjen-grotesk.woff2', size, weight)


def serif(size, weight=400):
    return font('literata.woff2', size, weight)


def wrap(draw, text, fnt, width):
    lines, cur = [], ''
    for w in text.split():
        trial = (cur + ' ' + w).strip()
        if draw.textlength(trial, font=fnt) <= width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    return lines + ([cur] if cur else [])


def title_lines(draw, text, width, max_lines=4):
    for size in (104, 92, 82, 72, 64, 56, 50):
        f = sans(size)
        lines = wrap(draw, text, f, width)
        if len(lines) <= (2 if size > 82 else 3 if size > 60 else max_lines):
            break
    return f, size, lines[:max_lines]


def card(o):
    kind = o.get('kind')
    img = Image.new('RGB', (W, H), KINDS.get(kind, GROUND))
    text_w = W - 2 * PAD
    if o.get('painting'):
        img.paste(Image.open(ROOT / 'scripts' / 'og-painting.jpg').convert('RGB'), (0, 0))
        text_w = int(W * 0.53)
    if kind == 'lab' and o.get('image'):
        src = Image.open(ROOT / 'public' / 'media' / 'lab' / 'img' / f"{o['image']}.jpg").convert('RGB')
        tw = int(W * 0.5)
        s = max(tw / src.width, H / src.height)
        src = src.resize((int(src.width * s) + 1, int(src.height * s) + 1), Image.LANCZOS)
        left, top = (src.width - tw) // 2, (src.height - H) // 2
        img.paste(src.crop((left, top, left + tw, top + H)), (W - tw, 0))
        text_w = W - tw - PAD - 44
    if o.get('portrait'):
        p = Image.open(ROOT / 'public' / 'images' / 'profile.webp').convert('RGB')
        pw = 400
        s = max(pw / p.width, H / p.height)
        p = p.resize((int(p.width * s) + 1, int(p.height * s) + 1), Image.LANCZOS)
        left = (p.width - pw) // 2
        img.paste(p.crop((left, 0, left + pw, H)), (W - pw, 0))
        text_w = W - pw - PAD - 48
    draw = ImageDraw.Draw(img)
    soft = SOFT.get(kind, (199, 205, 222))
    draw.text((PAD, PAD - 10), 'Seth Pratt', font=sans(34), fill=WHITE)
    if kind == 'lab':
        draw.rectangle([PAD, PAD + 40, PAD + 162, PAD + 46], fill=VIOLET)
    f, size, lines = title_lines(draw, o['title'], text_w)
    lh = int(size * 1.04)
    line = o.get('line') or ''
    lf = serif(30)
    sub = wrap(draw, line, lf, text_w) if line else []
    room = H - PAD - 40 - 150 - lh * len(lines) - 26
    rows = max(1, min(3, room // 42))
    if len(sub) > rows:
        sub = sub[:rows]
        sub[-1] = sub[-1].rstrip('.,;:') + '…'
    y = 150 + max(0, (H - PAD - 40 - 150 - lh * len(lines) - 26 - 42 * len(sub)) // 2)
    for ln in lines:
        draw.text((PAD - size * 0.04, y), ln, font=f, fill=WHITE)
        y += lh
    y += 26
    for ln in sub:
        draw.text((PAD, y), ln, font=lf, fill=soft)
        y += 42
    draw.text((PAD, H - PAD - 16), 'sethpratt.com', font=sans(24, 500), fill=soft)
    return img


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    routes = json.loads((ROOT / 'scripts' / 'og-routes.json').read_text())
    for o in routes:
        path = OUT / f"{o['key']}.jpg"
        card(o).save(path, quality=88, optimize=True, progressive=True)
        print(f"{path.relative_to(ROOT)}  {path.stat().st_size // 1024} KB")


if __name__ == '__main__':
    main()
