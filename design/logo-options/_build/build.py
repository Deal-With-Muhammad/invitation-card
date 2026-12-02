"""Builds the five Enveloved logo options: marks, lockups, app icons, comparison sheets.

    python3 build.py <output-dir>

Needs fontTools and rsvg-convert, and three OFL fonts from Google Fonts saved as
./fonts/cormorant600.ttf, ./fonts/cormorant700.ttf (Cormorant Garamond 600 / 700)
and ./fonts/geist500.ttf (Geist 500, sheet labels only). To fetch one:

    curl -s -A "Mozilla/4.0" "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600"
    # then download the https://...ttf URL it prints

marks.py holds the five marks (all geometry is computed there); typo.py turns
glyphs into outlines so the SVGs need no installed fonts.
"""
import os, subprocess, sys
from typo import face, fmt
from marks import *

OUT = sys.argv[1] if len(sys.argv) > 1 else "out"
os.makedirs(OUT, exist_ok=True)
WORD_FONT = "cormorant600"
TRACK = 6


def svg(w, h, body, vb=None):
    vb = vb or f"0 0 {fmt(w)} {fmt(h)}"
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{fmt(w)}" height="{fmt(h)}" '
            f'viewBox="{vb}">{body}</svg>\n')


def write(name, text):
    with open(os.path.join(OUT, name), "w") as fh:
        fh.write(text)


def wordmark(x, baseline, size, main, accent=None):
    """'Enveloved' in outlines. With an accent, the letters l-o-v-e take it."""
    f = face(WORD_FONT)
    ds, w = f.text_d("Enveloved", size, x, baseline, tracking=TRACK, per_char=True)
    if not accent:
        return f'<path fill="{main}" d="{" ".join(ds)}"/>', w
    a = " ".join(ds[:4] + ds[8:])
    b = " ".join(ds[4:8])
    return f'<path fill="{main}" d="{a}"/><path fill="{accent}" d="{b}"/>', w


def place(n, x, y, h, main, accent):
    """Mark n scaled so its ink is h tall, ink box top-left at (x, y). Returns (svg, ink width)."""
    x0, y0, x1, y1 = BOXES[n]
    s = h / (y1 - y0)
    body = MARKS[n](main, accent) if accent else MARKS[n](main)
    return (f'<g transform="translate({fmt(x - x0 * s)} {fmt(y - y0 * s)}) scale({fmt(s) if s > 1 else f"{s:.5f}"})">'
            f'{body}</g>'), (x1 - x0) * s


# ink height of the mark in a lockup whose wordmark is set at 150 px
LOCK_H = {1: 196, 2: 150, 3: 136, 5: 168}
PAD = 20


def lockup(n, main=None, accent=None, dark=False):
    main = main or MAIN[n]
    size, H = 150, 236
    base = 164
    if n == 4:
        wm, w = wordmark(PAD, base, size, main, accent or GOLD)
        return wm, w + 2 * PAD, H
    acc = accent if n == 5 else None
    if n == 5 and not acc:
        acc = GOLD
    mk, mw = place(n, PAD, (H - LOCK_H[n]) / 2, LOCK_H[n], main, acc)
    gap = 50
    wm, w = wordmark(PAD + mw + gap, base, size, main)
    return mk + wm, PAD + mw + gap + w + PAD, H


TILE_R = 116


def appicon(n):
    """(body) of a 512 app-icon tile."""
    cfg = {  # tile colour, main, accent, ink height
        1: (IVORY, GREEN, None, 384),
        2: (TEAL, IVORY, None, 300),
        3: (TEAL, IVORY, None, 250),
        4: (TEAL, IVORY, LGOLD, 300),
        5: (IVORY, TEAL, GOLD, 290),
    }[n]
    tile, main, accent, h = cfg
    x0, y0, x1, y1 = BOXES[n]
    w = (x1 - x0) * h / (y1 - y0)
    mk, _ = place(n, 256 - w / 2, 256 - h / 2, h, main, accent)
    return f'<rect width="512" height="512" rx="{TILE_R}" fill="{tile}"/>' + mk, tile


def label(text, x, y, size, col, font="geist500", track=0, anchor="start"):
    f = face(font)
    d, w = f.text_d(text, size, 0, 0, tracking=track)
    if anchor == "middle":
        x -= w / 2
    return f'<path transform="translate({fmt(x)} {fmt(y)})" fill="{col}" d="{d}"/>'


def embed(body, x, y, s):
    return f'<g transform="translate({fmt(x)} {fmt(y)}) scale({s:.5f})">{body}</g>'


def sheet_light():
    W, H = 2000, 1500
    RULE = "#e3d8c2"
    els = [f'<rect width="{W}" height="{H}" fill="{IVORY}"/>']
    cols = {"mark": 372, "lockup": 660, "app": 1490, "s32": 1774}
    els.append(label("Enveloved", 70, 92, 46, TEAL, WORD_FONT, TRACK))
    els.append(label("Logo options", 70, 124, 17, GOLD, "geist500", 40))
    for key, txt in (("mark", "MARK"), ("lockup", "LOCKUP"), ("app", "APP ICON"), ("s32", "AT 32 PX")):
        els.append(label(txt, cols[key], 124, 15, GOLD, "geist500", 120))
    top, rh = 150, 262
    for i, n in enumerate(range(1, 6)):
        y = top + i * rh
        cy = y + rh / 2
        els.append(f'<rect x="70" y="{y}" width="{W - 140}" height="1.5" fill="{RULE}"/>')
        els.append(label(f"Option {n} \u2014 {NAMES[n]}", 70, cy + 8, 22, TEAL, "geist500", 10))
        # mark, drawn in its 512 box at 210 px
        acc = GOLD if n in (4, 5) else None
        mk = MARKS[n](MAIN[n], acc) if acc else MARKS[n](MAIN[n])
        els.append(embed(mk, cols["mark"], cy - 105, 210 / 512))
        # lockup
        lk, lw, lh = lockup(n)
        s = min(740 / lw, 150 / lh)
        els.append(embed(lk, cols["lockup"], cy - lh * s / 2, s))
        # app icon
        ai, tile = appicon(n)
        els.append(embed(ai, cols["app"], cy - 95, 190 / 512))
        if tile == IVORY:
            els.append(f'<rect x="{cols["app"]}" y="{cy - 95}" width="190" height="190" rx="{TILE_R * 190 / 512:.2f}" '
                       f'fill="none" stroke="{LGOLD}" stroke-width="1.5"/>')
        # 32 px: bare mark, then the app icon
        els.append(embed(mk, cols["s32"], round(cy) - 16, 32 / 512))
        els.append(embed(ai, cols["s32"] + 70, round(cy) - 16, 32 / 512))
        if tile == IVORY:
            els.append(f'<rect x="{cols["s32"] + 70}" y="{round(cy) - 16}" width="32" height="32" rx="7.25" '
                       f'fill="none" stroke="{LGOLD}" stroke-width="1"/>')
    els.append(f'<rect x="70" y="{top + 5 * rh}" width="{W - 140}" height="1.5" fill="{RULE}"/>')
    return svg(W, H, "".join(els))


def sheet_dark():
    W, H = 2000, 1500
    RULE = "#2f6763"
    els = [f'<rect width="{W}" height="{H}" fill="{TEAL}"/>']
    els.append(label("Enveloved", 70, 92, 46, IVORY, WORD_FONT, TRACK))
    els.append(label("Logo options, reversed on teal", 70, 124, 17, LGOLD, "geist500", 40))
    els.append(label("LOCKUP", 420, 124, 15, LGOLD, "geist500", 120))
    els.append(label("MARK IN GOLD", 1700, 124, 15, LGOLD, "geist500", 120, anchor="middle"))
    top, rh = 150, 262
    for i, n in enumerate(range(1, 6)):
        y = top + i * rh
        cy = y + rh / 2
        els.append(f'<rect x="70" y="{y}" width="{W - 140}" height="1.5" fill="{RULE}"/>')
        els.append(label(f"Option {n} \u2014 {NAMES[n]}", 70, cy + 8, 22, IVORY, "geist500", 10))
        lk, lw, lh = lockup(n, IVORY, LGOLD if n in (4, 5) else None)
        s = min(900 / lw, 170 / lh)
        els.append(embed(lk, 420, cy - lh * s / 2, s))
        # the mark alone in gold, to show the one-colour gold version
        acc = IVORY if n in (4, 5) else None
        mk = MARKS[n](LGOLD, acc) if acc else MARKS[n](LGOLD)
        x0, y0, x1, y1 = BOXES[n]
        hh = 150 if n != 3 else 116
        ss = hh / (y1 - y0)
        els.append(embed(mk, 1700 - (x0 + x1) / 2 * ss, cy - (y0 + y1) / 2 * ss, ss))
    els.append(f'<rect x="70" y="{top + 5 * rh}" width="{W - 140}" height="1.5" fill="{RULE}"/>')
    return svg(W, H, "".join(els))


def main():
    for n in range(1, 6):
        acc = GOLD if n in (4, 5) else None
        mk = MARKS[n](MAIN[n], acc) if acc else MARKS[n](MAIN[n])
        write(f"option-{n}-mark.svg", svg(512, 512, mk))
        lk, lw, lh = lockup(n)
        write(f"option-{n}-lockup.svg", svg(round(lw), lh, lk))
        ai, _ = appicon(n)
        write(f"option-{n}-appicon.svg", svg(512, 512, ai))
    for name, fn in (("logo-options", sheet_light), ("logo-options-dark", sheet_dark)):
        tmp = os.path.join(OUT, name + ".tmp.svg")
        with open(tmp, "w") as fh:
            fh.write(fn())
        subprocess.run(["rsvg-convert", "-w", "2000", tmp, "-o", os.path.join(OUT, name + ".png")], check=True)
        os.remove(tmp)


main()
