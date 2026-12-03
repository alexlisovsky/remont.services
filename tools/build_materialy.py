# -*- coding: utf-8 -*-
"""Генерує PDF і прев'ю для друкованих матеріалів.

python3 tools/materialy.py && python3 tools/build_materialy.py [slug ...]
-> public/materialy/{slug}.pdf, public/materialy/{slug}.jpg, src/data/materialy-meta.json
"""
import html, json, pathlib, re, subprocess, sys, tempfile
import segno
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'materialy'
OUT.mkdir(parents=True, exist_ok=True)
SITE = 'https://remont.services'
M = json.loads((ROOT / 'src/data/materialy.json').read_text())
TAX = json.loads((ROOT / 'src/data/taxonomy.json').read_text())
SECTIONS = {s['key']: s['label'] for s in TAX['sections']}
TINT = {'shkira': '#f5d76e', 'tekhnika': '#dce6f6', 'enerhiia': '#d9efdd', 'sad': '#fbdcdc'}
FONT = ROOT / 'node_modules/@fontsource-variable/inter/files'

# статті: id -> (title, url)
ART = {}
for f in (ROOT / 'src/content/porady').glob('*.md'):
    t = f.read_text()
    cat = re.search(r'^category:\s*["\']?([\w-]+)', t, re.M).group(1)
    title = re.search(r'^title:\s*"(.*)"', t, re.M).group(1)
    ART[f.stem] = (title, f"/porady/{TAX['categories'][cat]['slug']}/{f.stem}/")

LOGO = (ROOT / 'public/logo.svg').read_text()
LOGO = re.sub(r'<svg [^>]*>', '<svg viewBox="0 0 833 344" xmlns="http://www.w3.org/2000/svg">', LOGO).replace('fill="black"', 'fill="#111"')
e = html.escape


def mm(v):
    return f'{v}%'


def colgroup(b):
    w = b.get('w')
    return '<colgroup>' + ''.join(f'<col style="width:{x}%">' for x in w) + '</colgroup>' if w else ''


def render_block(b):
    t = b['t']
    h = f'<h2>{e(b["title"])}</h2>' if b.get('title') else ''
    if t == 'page':
        return '<div class="pb"></div>'
    if t == 'fields':
        return '<div class="fields">' + ''.join(f'<div class="f"><span>{e(x)}</span><i></i></div>' for x in b['items']) + '</div>'
    if t == 'check':
        return f'<section class="blk">{h}<ul class="check">' + ''.join(f'<li><b></b>{e(x)}</li>' for x in b['items']) + '</ul></section>'
    if t == 'steps':
        return f'<section class="blk">{h}<ol class="steps">' + ''.join(f'<li>{e(x)}</li>' for x in b['items']) + '</ol></section>'
    if t == 'table':
        head = '<tr>' + ''.join(f'<th>{e(c)}</th>' for c in b['cols']) + '</tr>'
        rows = ''.join('<tr>' + ''.join(f'<td class="{"mk" if c in ("●", "☐", "✓") else ""}">{e(c)}</td>' for c in r) + '</tr>' for r in b['rows'])
        rows += ''.join('<tr class="blank">' + '<td></td>' * len(b['cols']) + '</tr>' for _ in range(b.get('blank', 0)))
        dense = (' dense' if len(b['cols']) > 8 else '') + (' big' if b.get('big') else '')
        return f'<section class="blk">{h}<table class="tb{dense}">{colgroup(b)}<thead>{head}</thead><tbody>{rows}</tbody></table></section>'
    if t == 'cards':
        return f'<section class="blk">{h}<div class="cards">' + ''.join(
            f'<div class="card"><h3>{e(c["h"])}</h3><ul>' + ''.join(f'<li>{e(x)}</li>' for x in c['li']) + '</ul></div>' for c in b['items']) + '</div></section>'
    if t == 'note':
        return f'<div class="note {b.get("kind", "info")}">{e(b["text"])}</div>'
    if t == 'lines':
        return f'<section class="blk">{h}' + '<div class="ln"></div>' * b['n'] + '</section>'
    raise ValueError(t)


CSS = f"""
@font-face {{ font-family: Inter; font-weight: 100 900; src: url('file://{FONT}/inter-cyrillic-wght-normal.woff2') format('woff2'); unicode-range: U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116; }}
@font-face {{ font-family: Inter; font-weight: 100 900; src: url('file://{FONT}/inter-latin-wght-normal.woff2') format('woff2'); }}
@page {{ size: A4; margin: 13mm 13mm 16mm; }}
* {{ box-sizing: border-box; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ margin: 0; font-family: Inter, Arial, sans-serif; font-size: 9.6pt; line-height: 1.38; color: #111; }}
.top {{ display: flex; align-items: center; justify-content: space-between; padding-bottom: 3.5mm; border-bottom: .4mm solid #111; margin-bottom: 5mm; }}
.top svg {{ height: 13mm; width: auto; display: block; }}
.top .meta {{ text-align: right; font-size: 8pt; color: #555; line-height: 1.5; }}
.chip {{ display: inline-block; background: var(--tint); color: #111; font-weight: 650; padding: .6mm 2.6mm; border-radius: 9mm; font-size: 8pt; }}
h1 {{ font-size: 19pt; line-height: 1.15; letter-spacing: -.02em; margin: 0 0 2.5mm; font-weight: 750; }}
.lead {{ color: #444; margin: 0 0 5mm; font-size: 10pt; max-width: 165mm; }}
h2 {{ font-size: 10.5pt; margin: 0 0 2mm; font-weight: 700; }}
.blk {{ margin: 0 0 5mm; }}
.check {{ list-style: none; padding: 0; margin: 0; columns: 2; column-gap: 8mm; }}
.check li {{ display: flex; gap: 2.4mm; align-items: flex-start; padding: 1.2mm 0; break-inside: avoid; }}
.check b {{ flex: none; width: 3.8mm; height: 3.8mm; border: .35mm solid #111; border-radius: .8mm; margin-top: .3mm; }}
.steps {{ margin: 0; padding-left: 5.5mm; }}
.steps li {{ padding: .9mm 0 .9mm 1mm; }}
.steps li::marker {{ font-weight: 700; }}
.tb {{ width: 99.6%; border-collapse: collapse; table-layout: fixed; font-size: 8.6pt; }}
.tb th {{ background: var(--tint); text-align: left; font-weight: 650; padding: 1.6mm 1.8mm; border: .25mm solid #bdbdbd; vertical-align: bottom; }}
.tb td {{ border: .25mm solid #bdbdbd; padding: 1.5mm 1.8mm; vertical-align: top; }}
.tb tr.blank td {{ height: 8mm; }}
.tb td.mk {{ text-align: center; font-size: 9pt; }}
.tb.dense th {{ padding: 1.4mm .6mm; text-align: center; font-size: 7.6pt; }}
.tb.dense th:first-child, .tb.dense td:first-child {{ text-align: left; }}
.tb.dense td {{ padding: 1.4mm .6mm; }}
.tb.big {{ font-size: 13pt; }} .tb.big td, .tb.big th {{ padding: 2.6mm 3mm; }}
.tb thead {{ display: table-header-group; }}
.tb tr {{ break-inside: avoid; }}
.cards {{ display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; }}
.card {{ border: .3mm solid #cfcfcf; border-radius: 2.5mm; padding: 3mm 3.5mm; break-inside: avoid; }}
.card h3 {{ margin: 0 0 1.5mm; font-size: 9.8pt; }}
.card ul {{ margin: 0; padding-left: 4mm; }}
.card li {{ padding: .4mm 0; }}
.note {{ border-radius: 2.5mm; padding: 2.8mm 3.5mm; margin: 0 0 5mm; background: #f2f2f2; break-inside: avoid; }}
.note.warn {{ background: #fdeaea; border-left: 1.2mm solid #b42318; }}
.fields {{ display: grid; grid-template-columns: 1fr 1fr; gap: 1mm 8mm; margin: 0 0 5mm; }}
.f {{ display: flex; flex-direction: column; padding-top: 1mm; }}
.f span {{ font-size: 7.8pt; color: #555; }}
.f i {{ display: block; border-bottom: .3mm solid #999; height: 6.5mm; }}
.ln {{ border-bottom: .3mm solid #bbb; height: 8mm; }}
.pb {{ break-after: page; }}
.more {{ display: flex; gap: 5mm; align-items: center; border-top: .3mm solid #ddd; padding-top: 4mm; margin-top: 2mm; break-inside: avoid; }}
.more svg {{ width: 24mm; height: 24mm; flex: none; }}
.more p {{ margin: 0 0 1mm; }}
.more .u {{ color: #555; font-size: 8pt; }}
"""


def footer_tpl(slug):
    small = LOGO.replace('<svg ', '<svg style="height:4.2mm;width:auto;vertical-align:-1mm;margin-right:2mm" ')
    return f"""<div style="font-family:Arial,sans-serif;font-size:7.2pt;color:#666;width:100%;padding:0 13mm;display:flex;justify-content:space-between;align-items:center">
<span>{small}remont.services/materialy/{slug}/ · безкоштовно для особистого використання</span>
<span>стор. <span class="pageNumber"></span> з <span class="totalPages"></span></span></div>"""


def doc(m):
    rel = [r for r in m['related'] if r in ART]
    main = rel[0] if rel else None
    qr_url = SITE + (ART[main][1] if main else f"/materialy/{m['slug']}/")
    qr = segno.make(qr_url, error='m').svg_inline(border=0, dark='#111', omitsize=True)
    links = ''.join(f'<p>{e(ART[r][0])}<br><span class="u">remont.services{ART[r][1]}</span></p>' for r in rel[:3])
    body = ''.join(render_block(b) for b in m['blocks'])
    return f"""<!doctype html><html lang="uk"><head><meta charset="utf-8"><title>{e(m['title'])} — remont.services</title>
<style>{CSS}</style></head><body style="--tint:{TINT[m['section']]}">
<div class="top">{LOGO}<div class="meta"><span class="chip">{e(m['kind'])}</span><br>{e(SECTIONS[m['section']])} · remont.services</div></div>
<h1>{e(m['title'])}</h1><p class="lead">{e(m['lead'])}</p>
{body}
<div class="more">{qr}<div><p><b>Детальніше і з джерелами — на remont.services</b></p>{links}<p class="u">Майстри з ремонту: remont.services/remont/</p></div></div>
</body></html>"""


def main(only):
    meta = {}
    old = ROOT / 'src/data/materialy-meta.json'
    if old.exists():
        meta = json.loads(old.read_text())
    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        br = p.chromium.launch()
        pg = br.new_page()
        for m in M:
            if only and m['slug'] not in only:
                continue
            pdf = OUT / f"{m['slug']}.pdf"
            target = 1 + sum(1 for b in m['blocks'] if b['t'] == 'page')
            tabs = [b for b in m['blocks'] if b['t'] == 'table' and b.get('blank')]
            fit = tabs[-1] if tabs else None

            def render():
                f = pathlib.Path(tmp) / f"{m['slug']}.html"
                f.write_text(doc(m))
                pg.goto(f.as_uri())
                pg.wait_for_timeout(120)
                pg.pdf(path=str(pdf), format='A4', print_background=True, display_header_footer=True,
                       header_template='<span></span>', footer_template=footer_tpl(m['slug']),
                       margin={'top': '13mm', 'bottom': '16mm', 'left': '13mm', 'right': '13mm'})
                return int(subprocess.run(['qpdf', '--show-npages', str(pdf)], capture_output=True, text=True).stdout.strip())

            pages = render()
            if fit:
                # підганяємо порожні рядки останньої таблиці, щоб заповнити сторінку без переповнення
                if pages <= target:
                    while pages <= target and fit['blank'] < 40:
                        fit['blank'] += 1
                        pages = render()
                    fit['blank'] -= 1
                    pages = render()
                while pages > target and fit['blank'] > 2:
                    fit['blank'] -= 1
                    pages = render()
            # прев'ю першої сторінки
            base = pathlib.Path(tmp) / m['slug']
            subprocess.run(['pdftoppm', '-jpeg', '-r', '70', '-f', '1', '-l', '1', '-singlefile', str(pdf), str(base)], check=True)
            subprocess.run(['convert', f'{base}.jpg', '-resize', '480x', '-strip', '-quality', '78', str(OUT / f"{m['slug']}.jpg")], check=True)
            meta[m['slug']] = {'pages': pages, 'kb': round(pdf.stat().st_size / 1024)}
            print(m['slug'], pages, meta[m['slug']]['kb'], 'KB')
        br.close()
    old.write_text(json.dumps(meta, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main(set(sys.argv[1:]))
