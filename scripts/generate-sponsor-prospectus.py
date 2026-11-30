#!/usr/bin/env python3
"""Generate the three-page prospectus from sponsorship.json.
Requires: pip install pymupdf fonttools brotli pillow
Fonts are resolved from the website build and official Roc CSS into a temporary
folder; run `npm run build` first if .next/static/media is missing. No font files
or Python dependencies are copied into the repository.
"""
import json
from PIL import Image, ImageOps
import re
import tempfile
import urllib.request
from pathlib import Path
import pymupdf as fitz
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.recordingPen import DecomposingRecordingPen

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'src/lib/sponsorship.json').read_text())
OUT = ROOT / 'public/downloads/almaden-hacks-sponsor-prospectus.pdf'
PAPER = (253/255, 252/255, 249/255)
INK = (21/255, 27/255, 34/255)
MUTED = (68/255, 77/255, 81/255)
BLUE = (32/255, 61/255, 113/255)
RULE = (.81, .82, .80)
W, H = 612, 792


def fonts(folder):
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    css = opener.open(urllib.request.Request('https://luma.com/fonts/rocgrotesk.css', headers={'User-Agent': 'curl/8.7.1'})).read().decode()
    url = re.search(r'src:url\("([^"]+)', css)[1]
    raw = folder / 'roc.woff2'
    raw.write_bytes(opener.open(url).read())
    f = TTFont(raw)
    if 'fvar' in f:
        f = instantiateVariableFont(f, {'wdth': 100, 'wght': 400}, inplace=True)
    # Convert the official variable CFF face to static TrueType. This avoids
    # duplicate-glyph PDF encoding and preserves searchable ASCII text.
    glyphs = f.getGlyphSet()
    order = f.getGlyphOrder()
    fb = FontBuilder(f['head'].unitsPerEm, isTTF=True)
    fb.setupGlyphOrder(order)
    outlines = {}
    for name in order:
        pen = TTGlyphPen(None)
        recording = DecomposingRecordingPen(glyphs)
        glyphs[name].draw(recording)
        recording.replay(Cu2QuPen(pen, 1.0, reverse_direction=True))
        outlines[name] = pen.glyph()
    fb.setupGlyf(outlines)
    fb.setupHorizontalMetrics({name: f['hmtx'][name] for name in order})
    fb.setupHorizontalHeader(ascent=f['hhea'].ascent, descent=f['hhea'].descent)
    fb.setupCharacterMap({k: v for k, v in f.getBestCmap().items() if k < 0xE000 and k != 0xAD})
    fb.setupNameTable({'familyName': 'Roc Grotesk', 'styleName': 'Regular', 'uniqueFontIdentifier': 'RocGroteskPDF', 'fullName': 'Roc Grotesk Regular', 'psName': 'RocGroteskPDF'})
    fb.setupOS2(sTypoAscender=f['hhea'].ascent, sTypoDescender=f['hhea'].descent, usWinAscent=max(0, f['hhea'].ascent), usWinDescent=abs(f['hhea'].descent))
    fb.setupPost()
    roc = folder / 'roc.ttf'
    fb.save(roc)
    for source in sorted((ROOT / '.next/static/media').glob('*.woff2')):
        f = TTFont(source)
        names = {n.nameID: n.toUnicode() for n in f['name'].names}
        if names.get(1) == 'Instrument Serif' and 101 in f.getBestCmap() and 'Italic' not in names.get(2, ''):
            f.flavor = None
            serif = folder / 'serif.ttf'
            f.save(serif)
            return roc, serif
    raise RuntimeError('Build website first to resolve Instrument Serif.')


with tempfile.TemporaryDirectory(prefix='almaden-prospectus-') as temporary:
    roc, serif = fonts(Path(temporary))
    doc = fitz.open()

    def page(number, label):
        p = doc.new_page(width=W, height=H)
        p.draw_rect(p.rect, color=None, fill=PAPER)
        p.insert_font(fontname=f'Roc{number}', fontfile=str(roc))
        p.insert_font(fontname=f'Serif{number}', fontfile=str(serif))
        text(p, 'ALMADEN HACKS', 48, 33, 11, BLUE)
        text(p, 'SPONSOR PROSPECTUS  /  2027', 330, 34, 9, MUTED)
        p.draw_line((48, 57), (564, 57), color=RULE, width=.6)
        p.draw_line((48, 739), (564, 739), color=RULE, width=.6)
        text(p, 'almadenhacks.com', 48, 751, 9, MUTED)
        text(p, f'{label}  /  {number:02}', 393, 751, 9, MUTED)
        p.insert_link({'kind': fitz.LINK_URI, 'from': fitz.Rect(48, 749, 170, 768), 'uri': DATA['website']})
        return p

    def text(p, value, x, y, size=12, color=INK, width=516, font='Roc', height=650):
        box = fitz.Rect(x, y, x+width, min(y+height, 780 if y > 739 else 730))
        remaining = p.insert_textbox(box, value, fontsize=size, fontname=f'{font}{p.number + 1}', color=color, lineheight=1.25)
        if remaining < 0:
            raise RuntimeError(f'Text overflow: {value[:55]}')
        # Return a stable measured baseline-independent block height.
        measure = fitz.Font(fontfile=str(serif if font == 'Serif' else roc))
        lines = 0
        for para in value.split('\n'):
            running = ''
            lines += 1
            for word in para.split():
                trial = (running + ' ' + word).strip()
                if measure.text_length(trial, fontsize=size) > width and running:
                    lines += 1
                    running = word
                else:
                    running = trial
        return y + lines * size * 1.25

    p = page(1, 'THE IDEA')
    text(p, DATA['title'], 48, 84, 43, width=510, font='Serif', height=125)
    text(p, DATA['intro'], 48, 215, 13, width=500, height=100)
    art = Path(temporary) / 'scene.png'
    scene = Image.open(ROOT / 'public/art/almaden-scene-soft-sky.webp').convert('RGB')
    ImageOps.fit(scene, (1836, 675), centering=(0.5, 0.28)).save(art)
    p.insert_image(fitz.Rect(0, 326, 612, 551), filename=str(art), keep_proportion=True)
    text(p, DATA['date'], 48, 576, 20, BLUE)
    text(p, DATA['location'], 48, 607, 12)
    text(p, DATA['details'], 48, 634, 10.5, MUTED, width=500, height=47)
    text(p, 'Student organized. Built around possibility.', 48, 696, 17, font='Serif')

    p = page(2, 'YOUR SUPPORT')
    text(p, 'Make room for\nthe next idea.', 48, 84, 40, font='Serif', height=120)
    text(p, DATA['purpose'], 48, 205, 12, MUTED, height=83)
    y = 303
    for i, item in enumerate(DATA['support'], 1):
        p.draw_line((48, y-8), (564, y-8), color=RULE, width=.5)
        text(p, f'{i:02}', 48, y+1, 10, BLUE, width=30, height=25)
        text(p, item['title'], 87, y, 15, BLUE, width=470, height=30)
        end = text(p, item['body'], 87, y+26, 10.5, MUTED, width=470, height=90)
        y = end + 25

    p = page(3, 'PARTNER WITH US')
    text(p, 'A useful partnership,\nbuilt together.', 48, 84, 40, font='Serif', height=120)
    text(p, DATA['partnerIntro'], 48, 205, 12, MUTED, height=65)
    y = 281
    for item in DATA['benefits']:
        text(p, item['title'], 48, y, 14, BLUE, height=25)
        end = text(p, item['body'], 218, y, 10.5, MUTED, width=346, height=65)
        y = end + 23
    p.draw_line((48, y-5), (564, y-5), color=RULE, width=.6)
    y = text(p, DATA['terms'], 48, y+10, 9.5, MUTED, height=85) + 20
    y = text(p, DATA['organizers'], 48, y, 10, MUTED, height=70) + 22
    text(p, 'Let’s start a conversation.', 48, y, 25, font='Serif', height=40)
    y += 40
    text(p, DATA['contact'], 48, y, 12, BLUE, height=25)
    p.insert_link({'kind': fitz.LINK_URI, 'from': fitz.Rect(48, y, 330, y+20), 'uri': 'mailto:'+DATA['contact']})
    y += 29
    y = text(p, DATA['fiscal'], 48, y, 9.5, MUTED, height=70) + 13
    text(p, 'hcb.hackclub.com/almaden-hacks', 48, y, 10, BLUE, height=25)
    p.insert_link({'kind': fitz.LINK_URI, 'from': fitz.Rect(48, y, 330, y+20), 'uri': 'https://hcb.hackclub.com/almaden-hacks'})
    doc.set_metadata({'title': 'Almaden Hacks - Sponsor Prospectus', 'author': 'Almaden Hacks', 'subject': 'Support student software and hardware projects in Almaden Valley'})
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUT, garbage=4, deflate=True)
    print(OUT)
