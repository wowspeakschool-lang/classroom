"""Планы уроков New Year (новый вид, plan_v2) в Word и PDF → lessons/newyear/plans/newyear_<урок>_v3.{docx,pdf}.
Кнопки «Скачать план» в плане ведут на эти файлы в хранилище (site/lessons/newyear/plans/).
Картинки экранов берутся из media/newyear/plan/ локально. Запуск: python3.13 builds/newyear/make_plans_v3.py"""
import os, re, sys, subprocess, importlib.util, pypandoc, docx
from docx.enum.section import WD_ORIENT
from docx.shared import Cm, Pt
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

H = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(H + '/../..')
sys.path.insert(0, H)
import plan_v2
OUT = REPO + '/lessons/newyear/plans/'; W = '/tmp/claude-0/s/974123487972/scratchpad/plans_v3/'
os.makedirs(OUT, exist_ok=True); os.makedirs(W, exist_ok=True)


def load(d):
    spec = importlib.util.spec_from_file_location('pd_' + d.replace('-', '_'), f'{H}/{d}/plan_data.py')
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m


items = [('4-6', load('4-6').data())]
for d in ['7-9', '10-12', '13']:
    m = load(d)
    for adv in (False, True):
        items.append((('13plus' if d == '13' else d) + '_' + ('advanced' if adv else 'beginners'), m.data(adv)))

P_ = pypandoc.get_pandoc_path()
subprocess.run([P_, '-o', W + 'ref.docx', '--print-default-data-file', 'reference.docx'], check=True)
d0 = docx.Document(W + 'ref.docx')
for s in d0.sections:
    s.orientation = WD_ORIENT.LANDSCAPE; s.page_width, s.page_height = Cm(29.7), Cm(21.0)
    s.left_margin = s.right_margin = s.top_margin = s.bottom_margin = Cm(1.2)
for n in ['Normal', 'Body Text', 'First Paragraph', 'Compact']:
    try: d0.styles[n].font.name = 'Arial'; d0.styles[n].font.size = Pt(9.5)
    except KeyError: pass
d0.save(W + 'ref_land.docx')

ONLY = sys.argv[1:2]; VER = sys.argv[2] if len(sys.argv) > 2 else '_v3'   # напр.: 7-9_beginners _v4
items = [it for it in items if not ONLY or it[0] in ONLY]
for key, P in items:
    name = 'newyear_' + key + VER
    local = 'file://' + REPO + '/media/newyear/plan/' + key + '/'
    h = plan_v2.render(P, local)                        # без кнопок скачивания
    h = re.sub(r'(<table style="width:100%;border-collapse:collapse;font-size:13px;line-height:1.4">)\n(<tr style="background:#2c6bed;color:#fff">.*?</tr>)',
               r'\1<thead>\2</thead><tbody>', h, count=1, flags=re.S).replace('</table>', '</tbody></table>', 1)
    page = ('<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"></head>'
            '<body style="margin:0;background:#fff;color:#1d2a50;font:13px/1.45 Arial,sans-serif">' + h + '</body></html>')
    open(W + name + '.html', 'w').write(page)
    # Word: картинки меньше, переводим в локальные пути без file://
    hw = page.replace('file://', '').replace('width="180"', 'width="120"')
    hw = re.sub(r'</span>(?=<span style="display:inline-block;background:)', '</span> · ', hw)
    hw = re.sub(r'</span></span>(?=<span style="display:inline-block;min-width:31%)', '</span></span>   ·   ', hw)
    hw = re.sub(r'(<img [^>]*>)<b>', r'<p>\1</p><b>', hw)
    open(W + 'in.html', 'w').write(hw)
    subprocess.run([P_, W + 'in.html', '-f', 'html', '-t', 'docx', '--reference-doc=' + W + 'ref_land.docx',
                    '--resource-path=/', '-o', OUT + name + '.docx'], check=True)
    dd = docx.Document(OUT + name + '.docx')
    for t in dd.tables:
        pr = t._tbl.tblPr; b = OxmlElement('w:tblBorders')
        for e in ['top', 'left', 'bottom', 'right', 'insideH', 'insideV']:
            x = OxmlElement('w:' + e); x.set(qn('w:val'), 'single'); x.set(qn('w:sz'), '4'); x.set(qn('w:color'), 'C9D4EA'); b.append(x)
        for o in pr.findall(qn('w:tblBorders')): pr.remove(o)
        pr.append(b)
        if len(t.columns) == 7:
            ws = [1.0, 6.4, 3.8, 3.8, 3.8, 3.4, 3.4]
            lay = OxmlElement('w:tblLayout'); lay.set(qn('w:type'), 'fixed'); pr.append(lay)
            grid = t._tbl.tblGrid
            for gc, w in zip(grid.findall(qn('w:gridCol')), ws): gc.set(qn('w:w'), str(int(w * 567)))
            for row in t.rows:
                for c, w in zip(row.cells, ws):
                    c.width = Cm(w)
        for row in t.rows:
            for c in row.cells:
                for p in c.paragraphs:
                    for r in p.runs: r.font.size = Pt(9)
    dd.save(OUT + name + '.docx')
    print(name)

js = """const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const f of fs.readdirSync('%s').filter(x=>x.startsWith('newyear_')&&x.endsWith('.html'))){await p.goto('file://%s'+f);await p.waitForTimeout(300);
await p.addStyleTag({content:'tr{page-break-inside:avoid} body{padding:0!important}'});
await p.pdf({path:'%s'+f.replace('.html','.pdf'),format:'A4',landscape:true,printBackground:true,margin:{top:'10mm',bottom:'10mm',left:'10mm',right:'10mm'}});}
await b.close();})();""" % (W, W, OUT)
open(W + 'pdf.js', 'w').write(js)
subprocess.run('NODE_PATH=$(npm root -g) node ' + W + 'pdf.js', shell=True, check=True)
