"""Outline text helpers: glyphs -> SVG path data, with GPOS pair kerning."""
import os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONT_DIR = os.environ.get("LOGO_FONTS", os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts"))
_cache = {}


def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


class Face:
    def __init__(self, name):
        self.font = TTFont(os.path.join(FONT_DIR, name + ".ttf"))
        self.upm = self.font["head"].unitsPerEm
        self.cmap = self.font.getBestCmap()
        self.gs = self.font.getGlyphSet()
        self.hmtx = self.font["hmtx"]
        self.cap = self.font["OS/2"].sCapHeight
        self.xh = self.font["OS/2"].sxHeight
        self._kern = self._build_kern()

    def _build_kern(self):
        pairs = {}
        if "GPOS" not in self.font:
            return pairs
        gpos = self.font["GPOS"].table
        idx = set()
        for fr in gpos.FeatureList.FeatureRecord:
            if fr.FeatureTag == "kern":
                idx.update(fr.Feature.LookupListIndex)
        for i in sorted(idx):
            lk = gpos.LookupList.Lookup[i]
            for st in lk.SubTable:
                if st.LookupType == 9:
                    st = st.ExtSubTable
                if st.LookupType != 2:
                    continue
                cov = st.Coverage.glyphs
                if st.Format == 1:
                    for g1, ps in zip(cov, st.PairSet):
                        for pv in ps.PairValueRecord:
                            v = pv.Value1.XAdvance if pv.Value1 and hasattr(pv.Value1, "XAdvance") else 0
                            pairs.setdefault((g1, pv.SecondGlyph), v or 0)
                elif st.Format == 2:
                    c1 = st.ClassDef1.classDefs
                    c2 = st.ClassDef2.classDefs
                    self._cls = getattr(self, "_cls", [])
                    self._cls.append((set(cov), c1, c2, st.Class1Record))
        return pairs

    def kern(self, g1, g2):
        if (g1, g2) in self._kern:
            return self._kern[(g1, g2)]
        for cov, c1, c2, recs in getattr(self, "_cls", []):
            if g1 in cov:
                r = recs[c1.get(g1, 0)].Class2Record[c2.get(g2, 0)]
                v = getattr(r.Value1, "XAdvance", 0) if r.Value1 else 0
                if v:
                    return v
        return 0

    def gname(self, ch):
        return self.cmap[ord(ch)]

    def glyph_d(self, ch, size, x, baseline):
        """Path data for one glyph, origin at (x, baseline)."""
        s = size / self.upm
        pen = SVGPathPen(self.gs, ntos=fmt)
        self.gs[self.gname(ch)].draw(TransformPen(pen, (s, 0, 0, -s, x, baseline)))
        return pen.getCommands()

    def bounds(self, ch):
        bp = BoundsPen(self.gs)
        self.gs[self.gname(ch)].draw(bp)
        return bp.bounds  # xmin, ymin, xmax, ymax in font units

    def adv(self, ch):
        return self.hmtx[self.gname(ch)][0]

    def layout(self, text, size, tracking=0, kern=True, adjust=None):
        """Return list of (char, x_offset) and total visual width (ink to ink)."""
        s = size / self.upm
        x = 0
        out = []
        prev = None
        for i, ch in enumerate(text):
            g = self.gname(ch)
            if prev is not None:
                if kern:
                    x += self.kern(prev, g) * s
                x += tracking * s
                if adjust and (i - 1) in adjust:
                    x += adjust[i - 1] * s
            out.append((ch, x))
            x += self.adv(ch) * s
            prev = g
        first = self.bounds(text[0])[0] * s
        last_ch, last_x = out[-1]
        right = last_x + self.bounds(last_ch)[2] * s
        return out, first, right

    def text_d(self, text, size, x, baseline, tracking=0, kern=True, adjust=None, per_char=False):
        """Outline text whose ink starts exactly at x. Returns (d or list, ink_width)."""
        lay, first, right = self.layout(text, size, tracking, kern, adjust)
        ds = [self.glyph_d(ch, size, x - first + ox, baseline) for ch, ox in lay]
        return (ds if per_char else " ".join(ds)), right - first


def _replay(rec, pen):
    for op, args in rec:
        getattr(pen, op)(*args)


def cormorant_E_parts(f):
    """Cormorant's E is two overlapping contours (body + middle arm).
    Returns (body, arm, stem_x, y_lo, y_hi) as recordings, in font units."""
    from fontTools.pens.recordingPen import RecordingPen
    rp = RecordingPen()
    f.gs[f.gname("E")].draw(rp)
    cs, cur = [], []
    for c in rp.value:
        cur.append(c)
        if c[0] == "closePath":
            cs.append(cur)
            cur = []
    body, arm = cs
    return body, arm


def cormorant_E_merged(f):
    """One clean contour for the E (arm welded onto the stem), as a recording."""
    body, arm = cormorant_E_parts(f)
    # arm: moveTo p0, curve.., lineTo (xl,ylo), lineTo (xl,yhi), lineTo (x,yhi), curves.., close
    i = next(k for k in range(len(arm) - 1) if arm[k][0] == "lineTo" and arm[k + 1][0] == "lineTo")
    ylo = arm[i][1][0][1]
    yhi = arm[i + 1][1][0][1]
    start = arm[0][1][0]
    # body: find the long vertical lineTo that runs down the inside of the stem
    out = []
    prev = None
    for c in body:
        if c[0] == "lineTo" and prev is not None and prev[0] == c[1][0][0] and prev[1] > yhi and c[1][0][1] < ylo and prev[0] > 150:
            sx = prev[0]
            out.append(("lineTo", ((sx, yhi),)))
            out.extend(arm[i + 2:-1])          # top edge of the arm, round the serif
            out.append(("lineTo", (start,)))    # back to the arm's start point
            out.extend(arm[1:i])                # under-side curve back toward the stem
            out.append(("lineTo", ((sx, ylo),)))
            out.append(c)
        else:
            out.append(c)
        if c[0] in ("moveTo", "lineTo"):
            prev = c[1][0]
        elif c[0] == "qCurveTo":
            prev = c[1][-1]
    return out


def cormorant_E_split(f):
    """(body, arm) recordings with the arm trimmed to start flush at the stem."""
    body, arm = cormorant_E_parts(f)
    sx = None
    prev = None
    for c in body:
        if c[0] == "lineTo" and prev is not None and prev[0] == c[1][0][0] and abs(prev[1] - c[1][0][1]) > 300 and prev[0] > 150:
            sx = prev[0]
        if c[0] in ("moveTo", "lineTo"):
            prev = c[1][0]
        elif c[0] == "qCurveTo":
            prev = c[1][-1]
    arm2 = []
    for c in arm:
        if c[0] == "lineTo" and c[1][0][0] < sx:
            arm2.append(("lineTo", ((sx, c[1][0][1]),)))
        else:
            arm2.append(c)
    return body, arm2


def rec_d(f, rec, size, x, baseline):
    s = size / f.upm
    pen = SVGPathPen(f.gs, ntos=fmt)
    _replay(rec, TransformPen(pen, (s, 0, 0, -s, x, baseline)))
    return pen.getCommands()


def face(name):
    if name not in _cache:
        _cache[name] = Face(name)
    return _cache[name]
