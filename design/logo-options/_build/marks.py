"""The five Enveloved marks. Every mark is drawn in a 512 x 512 box.

Each mark function takes (main, accent) colours and returns SVG elements.
Shapes that must read as "paper showing through" are real holes (even-odd
compound paths), so the marks sit on any background.
"""
import math
from typo import face, fmt, cormorant_E_merged, cormorant_E_split, rec_d

TEAL = "#1c5652"
GREEN = "#01624a"
GOLD = "#b08d57"
LGOLD = "#d8be8a"
IVORY = "#f5f0e6"

C = 256.0  # centre of the box


def P(x, y):
    return f"{fmt(x)} {fmt(y)}"


# ---------------------------------------------------------------- helpers
def scallop(n, R, depth, lobe, cx=C, cy=C, rot=-90.0):
    """Closed seal edge: n convex lobes (radius `lobe`) joined by concave arcs.
    R = outer radius, depth = how far the valleys sit inside R."""
    phi = math.pi / n
    c = R - lobe
    rv = R - depth
    d = (c * c - (lobe - rv) ** 2) / (2 * (lobe - rv + c * math.cos(phi)))
    b = d - rv
    pts = []
    for k in range(n):
        t0 = math.radians(rot) + 2 * phi * k
        lc = (cx + c * math.cos(t0), cy + c * math.sin(t0))
        for side in (-1, 1):
            tv = t0 + side * phi
            vc = (cx + d * math.cos(tv), cy + d * math.sin(tv))
            ux, uy = vc[0] - lc[0], vc[1] - lc[1]
            L = math.hypot(ux, uy)
            pts.append((lc[0] + ux / L * lobe, lc[1] + uy / L * lobe))
    # pts: [in0, out0, in1, out1 ...] ; in_k -> out_k is a lobe, out_k -> in_k+1 a valley
    dd = [f"M{P(*pts[0])}"]
    for k in range(n):
        o = pts[2 * k + 1]
        nxt = pts[(2 * k + 2) % (2 * n)]
        dd.append(f"A{fmt(lobe)} {fmt(lobe)} 0 0 1 {P(*o)}")
        dd.append(f"A{fmt(b)} {fmt(b)} 0 0 0 {P(*nxt)}")
    return "".join(dd) + "Z"


def chevron_outline(p0, p1, p2, w):
    """Outline of a two-segment stroke (mitred point, round ends) as a closed path."""
    h = w / 2

    def nrm(a, b):
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy)
        return (-dy / L, dx / L), (dx / L, dy / L)

    n0, d0 = nrm(p0, p1)
    n1, d1 = nrm(p1, p2)

    def miter(sign):
        # intersection of the two offset lines
        a = (p0[0] + sign * n0[0] * h, p0[1] + sign * n0[1] * h)
        b = (p2[0] + sign * n1[0] * h, p2[1] + sign * n1[1] * h)
        # a + t*d0 = b + s*d1
        det = d0[0] * (-d1[1]) - (-d1[0]) * d0[1]
        t = ((b[0] - a[0]) * (-d1[1]) - (-d1[0]) * (b[1] - a[1])) / det
        return (a[0] + t * d0[0], a[1] + t * d0[1])

    a_l = (p0[0] + n0[0] * h, p0[1] + n0[1] * h)
    a_r = (p0[0] - n0[0] * h, p0[1] - n0[1] * h)
    c_l = (p2[0] + n1[0] * h, p2[1] + n1[1] * h)
    c_r = (p2[0] - n1[0] * h, p2[1] - n1[1] * h)
    return (
        f"M{P(*a_l)}L{P(*miter(1))}L{P(*c_l)}A{fmt(h)} {fmt(h)} 0 0 0 {P(*c_r)}"
        f"L{P(*miter(-1))}L{P(*a_r)}A{fmt(h)} {fmt(h)} 0 0 0 {P(*a_l)}Z"
    )


def letter(font, ch, cap_px, cx, top, split=False):
    """Glyph outline with its cap height = cap_px, ink centred on cx, cap top at `top`.
    Cormorant's E is welded into one contour so it can be used as a hole."""
    f = face(font)
    size = cap_px * f.upm / f.cap
    s = size / f.upm
    x0, y0, x1, y1 = f.bounds(ch)
    x = cx - (x0 + x1) / 2 * s
    if ch == "E" and font.startswith("cormorant"):
        if split:
            body, arm = cormorant_E_split(f)
            return rec_d(f, body, size, x, top + cap_px), rec_d(f, arm, size, x, top + cap_px)
        return rec_d(f, cormorant_E_merged(f), size, x, top + cap_px), (x + x0 * s, x + x1 * s)
    return f.glyph_d(ch, size, x, top + cap_px), (x + x0 * s, x + x1 * s)


def rrect(x, y, w, h, r):
    return (
        f"M{P(x + r, y)}H{fmt(x + w - r)}A{fmt(r)} {fmt(r)} 0 0 1 {P(x + w, y + r)}"
        f"V{fmt(y + h - r)}A{fmt(r)} {fmt(r)} 0 0 1 {P(x + w - r, y + h)}"
        f"H{fmt(x + r)}A{fmt(r)} {fmt(r)} 0 0 1 {P(x, y + h - r)}"
        f"V{fmt(y + r)}A{fmt(r)} {fmt(r)} 0 0 1 {P(x + r, y)}Z"
    )


def stroke(d, col, sw, cap="round", join="round"):
    return (f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{fmt(sw)}" '
            f'stroke-linecap="{cap}" stroke-linejoin="{join}"/>')


# ---------------------------------------------------------------- option 1
def mark1(main=GREEN, accent=None):
    """Seal: a twelve-scallop wax seal; the flap chevron and the E are holes in it."""
    edge = scallop(12, 244, 14, 58)
    top, drop, gap, cap = 118, 62, 26, 190
    e, _ = letter("cormorant700", "E", cap, C + 2, top + drop + gap)
    flap = chevron_outline((C - 118, top), (C, top + drop), (C + 118, top), 14)
    return f'<path fill="{main}" fill-rule="evenodd" d="{edge} {flap} {e}"/>'


BOX1 = (12, 12, 500, 500)


# ---------------------------------------------------------------- option 2
def mark2(main=TEAL, accent=None, sw=34):
    """Monogram: a lowercase e in one line; its crossbar is the envelope flap."""
    r = 160
    a = math.radians(38)
    d = (f"M{P(C - r, C)}L{P(C, C + 78)}L{P(C + r, C)}"
         f"A{r} {r} 0 1 0 {P(C + r * math.cos(a), C + r * math.sin(a))}")
    return stroke(d, main, sw)


BOX2 = (79, 79, 433, 433)


# ---------------------------------------------------------------- option 3
def mark3(main=TEAL, accent=None, sw=28):
    """Envelope: one line weight. The flap is a heart: the top corners are its
    lobes, a small notch in the top edge is its cleft, the flap lines its point."""
    xl, xr, yt, yb = 80, 432, 128, 384
    r, cleft, fy, drop = 46, 26, 50, 180
    body = (f"M{P(xr - r, yt)}H{fmt(C + cleft)}L{P(C, yt + cleft)}L{P(C - cleft, yt)}"
            f"H{xl + r}A{r} {r} 0 0 0 {P(xl, yt + r)}"
            f"V{yb - r}A{r} {r} 0 0 0 {P(xl + r, yb)}H{xr - r}A{r} {r} 0 0 0 {P(xr, yb - r)}"
            f"V{yt + r}A{r} {r} 0 0 0 {P(xr - r, yt)}Z")
    flap = f"M{P(xl, yt + fy)}L{P(C, yt + drop)}L{P(xr, yt + fy)}"
    return stroke(body + flap, main, sw)


BOX3 = (66, 114, 446, 398)


# ---------------------------------------------------------------- option 4
def mark4(main=TEAL, accent=GOLD, cap=336):
    """Initial from the wordmark: the E, with its middle arm (the heart of the
    letter, as "love" is the heart of the word) in gold."""
    body, arm = letter("cormorant700", "E", cap, C, C - cap / 2, split=True)
    return f'<path fill="{main}" d="{body}"/><path fill="{accent}" d="{arm}"/>'


BOX4 = (128, 88, 384, 424)


# ---------------------------------------------------------------- option 5
def mark5(main=TEAL, accent=GOLD):
    """Opening: the card rising out of the envelope. The envelope is two solid
    pieces (flap and pocket) parted by a V-shaped gap; the card sits above."""
    xl, xr, yt, yb = 76, 436, 204, 436
    drop, r, g = 128, 28, 16           # depth of the V, corner radius, gap width
    cl, cr, ct, rc = 124, 388, 72, 16  # card
    ay = yt + drop
    dx = C - xl
    sv = (g / 2) * math.hypot(dx, drop) / dx   # vertical shift that opens a gap of g
    xt = xl + sv * dx / drop
    flap = f"M{P(xt, yt)}H{fmt(xr - (xt - xl))}L{P(C, ay - sv)}Z"
    pocket = (f"M{P(xl, yt + sv)}L{P(C, ay + sv)}L{P(xr, yt + sv)}V{yb - r}A{r} {r} 0 0 1 {P(xr - r, yb)}"
              f"H{xl + r}A{r} {r} 0 0 1 {P(xl, yb - r)}Z")
    card = (f"M{P(cl, yt - g)}V{ct + rc}A{rc} {rc} 0 0 1 {P(cl + rc, ct)}H{cr - rc}"
            f"A{rc} {rc} 0 0 1 {P(cr, ct + rc)}V{yt - g}Z")
    return f'<path fill="{accent}" d="{card}"/><path fill="{main}" d="{flap}{pocket}"/>'


BOX5 = (76, 72, 436, 436)

MARKS = {1: mark1, 2: mark2, 3: mark3, 4: mark4, 5: mark5}
BOXES = {1: BOX1, 2: BOX2, 3: BOX3, 4: BOX4, 5: BOX5}
NAMES = {1: "Seal", 2: "Monogram", 3: "Envelope", 4: "Wordmark", 5: "Opening"}
MAIN = {1: GREEN, 2: TEAL, 3: TEAL, 4: TEAL, 5: TEAL}
