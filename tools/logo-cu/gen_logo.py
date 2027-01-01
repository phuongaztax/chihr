#!/usr/bin/env python3
"""Dựng lại logo Chị HR dạng vector (SVG) từ mô tả hình ảnh gốc.

Chữ "Chi" dùng font Lobster (chữ i có dấu chấm trên của font, dấu chấm dưới của "ị" được thêm thủ công),
"HR" dùng Be Vietnam Pro Black nghiêng 12 độ. Vòng vàng, dấu tích và tia sáng là path vẽ tay.

Cách chạy:
  python tools/gen_logo.py public/brand
Yêu cầu: pip install fonttools + 2 file font đặt trong /tmp/fonts (xem FONT_DIR).
"""
import math
import os
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONT_DIR = os.environ.get("FONT_DIR", "/tmp/fonts")
LOB = TTFont(f"{FONT_DIR}/Lobster-Regular.ttf")
BVP = TTFont(f"{FONT_DIR}/BeVietnamPro-Black.ttf")

VIEW_W, VIEW_H = 560, 284


def fmt(v):
    s = "%.1f" % v
    if s.endswith(".0"):
        s = s[:-2]
    return "0" if s == "-0" else s


# ---------------------------------------------------------------- chữ
def glyph_run(font, text, s, tx, ty, skew=0.0, tracking=0.0, h=None):
    """Trả (path_d, (xmin, ymin, xmax, ymax, s, tx, h)) trong hệ toạ độ SVG (y hướng xuống)."""
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    t = math.tan(math.radians(skew))
    h = s if h is None else h
    x = 0.0
    parts = []
    box = [1e9, 1e9, -1e9, -1e9]
    for ch in text:
        g = gs[cmap[ord(ch)]]
        m = (h, 0, -s * t, -s, tx + x * h + t * ty, ty)
        pen = SVGPathPen(gs, ntos=fmt)
        g.draw(TransformPen(pen, m))
        parts.append(pen.getCommands())
        bp = BoundsPen(gs)
        g.draw(TransformPen(bp, m))
        if bp.bounds:
            b = bp.bounds
            for i in range(2):
                box[i] = min(box[i], b[i])
                box[i + 2] = max(box[i + 2], b[i + 2])
        x += g.width + tracking
    return " ".join(parts), tuple(box) + (s, tx, h)


def fit(font, text, left, baseline, width, height, skew=0.0, tracking=0.0):
    """Kéo chữ về đúng khung (left, baseline, width, height) của logo gốc."""
    _, box = glyph_run(font, text, 1, 0, 0, skew, tracking)
    s = height / (box[3] - box[1])
    h = width / (box[2] - box[0])
    return glyph_run(font, text, s, left - box[0] * h, baseline, skew, tracking, h=h)


def polys_of(font, ch, s, tx, ty, h, xoff=0.0):
    """Làm phẳng đường viền một glyph thành danh sách polyline (để đo thân chữ)."""
    gs = font.getGlyphSet()
    g = gs[font.getBestCmap()[ord(ch)]]
    rp = RecordingPen()
    g.draw(TransformPen(rp, (h, 0, 0, -s, tx + xoff * h, ty)))

    def bez(p0, p1, p2, p3, n=20):
        out = []
        for i in range(1, n + 1):
            t = i / n
            a, b, c, d = (1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t * t, t**3
            out.append(
                (
                    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
                    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
                )
            )
        return out

    polys, cur = [], None
    for op, args in rp.value:
        if op == "moveTo":
            cur = [args[0]]
            polys.append(cur)
        elif op == "lineTo":
            cur.append(args[0])
        elif op == "curveTo":
            cur.extend(bez(cur[-1], args[0], args[1], args[2]))
        elif op == "qCurveTo":
            pts = [p for p in args if p is not None]
            if len(pts) < 2:
                continue
            prev = cur[-1]
            for i, off in enumerate(pts[:-1]):
                if i + 1 < len(pts) - 1:
                    nxt = ((off[0] + pts[i + 1][0]) / 2, (off[1] + pts[i + 1][1]) / 2)
                else:
                    nxt = pts[-1]
                cur.extend(bez(prev, off, off, nxt, 12))
                prev = nxt
    return polys


def slice_x(polys, y):
    """Khoảng (xmin, xmax) của các điểm cắt ngang đường nằm ngang y."""
    xs = []
    for poly in polys:
        for a, b in zip(poly, poly[1:]):
            if (a[1] - y) * (b[1] - y) <= 0 and a[1] != b[1]:
                xs.append(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]))
    return (min(xs), max(xs)) if xs else None


# ---------------------------------------------------------------- hình
RING_TOP = (
    "M210 68C282 44 348 32 410 31C480 30 541 61 537 100C536 113 533 124 528 134"
    "C532 120 529 105 521 92C506 64 456 47 405 45C350 44 282 51 210 68Z"
)
RING_BOTTOM = (
    "M52 151C34 162 26 178 34 196C50 228 100 248 160 249C250 250 340 232 409 206"
    "C340 226 250 238 162 236C108 234 66 214 54 190C49 178 48 164 52 151Z"
)
CHECK = "M292 138Q295 130 302 125L334 147L423 91Q384 138 336 173Z"
STAR = "M420 58Q421.6 89.4 452 91Q421.6 92.6 420 124Q418.4 92.6 388 91Q418.4 89.4 420 58Z"


def wordmark():
    base_chi, base_hr = 193, 196
    chi, cb = fit(LOB, "Chi", 54, base_chi, 229, 120, tracking=-4)
    hr, _ = fit(BVP, "HR", 300, base_hr, 224, 116, skew=-12, tracking=-6)

    # dấu chấm dưới của chữ "ị"
    s, tx, h = cb[4], cb[5], cb[6]
    upm = LOB["head"].unitsPerEm
    xh = getattr(LOB["OS/2"], "sxHeight", 0) or int(upm * 0.5)
    adv = sum(LOB.getGlyphSet()[LOB.getBestCmap()[ord(c)]].width for c in "Ch")
    polys = polys_of(LOB, "i", s, tx, base_chi, h, xoff=adv + 2 * -4)
    y1, y2 = base_chi - 0.55 * s * xh, base_chi - 0.8 * s * xh
    a1, a2 = slice_x(polys, y1), slice_x(polys, y2)
    c1, c2 = (a1[0] + a1[1]) / 2, (a2[0] + a2[1]) / 2
    c_base = c1 + (base_chi - y1) * (c2 - c1) / (y2 - y1)
    above = [p for poly in polys for p in poly if p[1] < base_chi - 1.02 * s * xh]
    r_above = (max(p[0] for p in above) - min(p[0] for p in above)) / 2 if above else 14
    dot_r = min((a2[1] - a2[0]) * 0.5, r_above * 1.0)
    return chi, hr, (c_base + 1.5, base_chi + 4.5 + dot_r, dot_r)


def logo(tone):
    dark = tone == "dark"
    chi, hr, (dx, dy, dr) = wordmark()
    if dark:
        text_grad = (
            '<linearGradient id="c-text" gradientUnits="userSpaceOnUse" x1="60" y1="70" x2="500" y2="215">'
            '<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dce0ef"/></linearGradient>'
        )
        shadow = '<feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#050918" flood-opacity="0.5"/>'
    else:
        text_grad = (
            '<linearGradient id="c-text" gradientUnits="userSpaceOnUse" x1="60" y1="70" x2="505" y2="215">'
            '<stop offset="0" stop-color="#4364d0"/><stop offset="0.45" stop-color="#173bb3"/>'
            '<stop offset="1" stop-color="#0a2580"/></linearGradient>'
        )
        shadow = '<feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#0d1635" flood-opacity="0.2"/>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {VIEW_W} {VIEW_H}" width="{VIEW_W}" height="{VIEW_H}" role="img" aria-label="Chị HR">
<title>Chị HR</title>
<defs>
{text_grad}
<linearGradient id="c-ring" gradientUnits="userSpaceOnUse" x1="30" y1="230" x2="540" y2="60">
<stop offset="0" stop-color="#c91c78"/><stop offset="0.3" stop-color="#f155a8"/>
<stop offset="0.55" stop-color="#f8a9d3"/><stop offset="0.78" stop-color="#e83c98"/><stop offset="1" stop-color="#c21471"/>
</linearGradient>
<linearGradient id="c-check" gradientUnits="userSpaceOnUse" x1="292" y1="173" x2="423" y2="91">
<stop offset="0" stop-color="#b9106a"/><stop offset="0.45" stop-color="#e63a96"/>
<stop offset="0.82" stop-color="#f580be"/><stop offset="1" stop-color="#fbc8e3"/>
</linearGradient>
<radialGradient id="c-glow" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#f7a2cf" stop-opacity="0.95"/><stop offset="0.45" stop-color="#f25aab" stop-opacity="0.4"/>
<stop offset="1" stop-color="#e33a94" stop-opacity="0"/>
</radialGradient>
<filter id="c-shadow" x="-8%" y="-12%" width="116%" height="130%">{shadow}</filter>
</defs>
<g fill="url(#c-ring)"><path d="{RING_TOP}"/><path d="{RING_BOTTOM}"/></g>
<g filter="url(#c-shadow)" fill="url(#c-text)">
<path d="{chi}"/>
<circle cx="{fmt(dx)}" cy="{fmt(dy)}" r="{fmt(dr)}"/>
<path d="{hr}"/>
</g>
<path d="{CHECK}" fill="url(#c-check)" stroke="#a40d5e" stroke-width="0.8" stroke-linejoin="round"/>
<circle cx="420" cy="91" r="30" fill="url(#c-glow)"/>
<path d="{STAR}" fill="#fef1f8"/>
</svg>
'''


def icon():
    return '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Chị HR">
<defs>
<linearGradient id="i-bg" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#3f62d4"/><stop offset="0.5" stop-color="#1539b0"/><stop offset="1" stop-color="#0a2580"/>
</linearGradient>
<linearGradient id="i-check" gradientUnits="userSpaceOnUse" x1="13" y1="46" x2="53" y2="18">
<stop offset="0" stop-color="#c91c78"/><stop offset="0.5" stop-color="#f155a8"/><stop offset="1" stop-color="#fabdde"/>
</linearGradient>
</defs>
<rect width="64" height="64" rx="15" fill="url(#i-bg)"/>
<path d="M11 35Q12.5 31 15.5 29L26.5 37.5L53 18Q42.5 34.5 28 47Z" fill="url(#i-check)" stroke="#8e0b51" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M51.5 9Q52.5 16.5 59.5 17.5Q52.5 18.5 51.5 26Q50.5 18.5 43.5 17.5Q50.5 16.5 51.5 9Z" fill="#fef1f8"/>
</svg>
'''


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "tools/logo-cu"
    os.makedirs(out, exist_ok=True)
    for tone in ("light", "dark"):
        name = "chi-hr-logo.svg" if tone == "light" else "chi-hr-logo-dark.svg"
        open(f"{out}/{name}", "w").write(logo(tone))
    open(f"{out}/chi-hr-icon.svg", "w").write(icon())
    print("written:", out)
