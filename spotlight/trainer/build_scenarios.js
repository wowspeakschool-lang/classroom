// Сценарии видео NotebookLM → Word. Запуск из spotlight/:
//   node trainer/build_scenarios.js <папка со сценариями J1.json…> <выходной .docx>
const fs = require('fs'), path = require('path');
const D = require('docx');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat,
        TableOfContents, ShadingType, BorderStyle, PageBreak } = D;
const [dir, out] = process.argv.slice(2);
const VT = JSON.parse(fs.readFileSync('data/video_themes.json', 'utf8'));
// названия уроков по id
const titles = {};
for (const f of fs.readdirSync('trainer/lessons')) {
  const dd = path.join('trainer/lessons', f);
  if (!fs.statSync(dd).isDirectory()) continue;
  for (const g of fs.readdirSync(dd).filter(x => x.endsWith('.js'))) {
    const s = fs.readFileSync(path.join(dd, g), 'utf8');
    const id = (s.match(/["']?id["']?\s*:\s*["']([^"']+)["']/) || [])[1];
    const t = (s.match(/["']?title["']?\s*:\s*["']([^"']+)["']/) || [])[1];
    const gr = (s.match(/["']?grade["']?\s*:\s*(\d+)/) || [])[1];
    if (id) titles[id] = { t, gr: +gr };
  }
}
const F = 'Arial';
const p = (text, o = {}) => new Paragraph({ spacing: { after: 100 }, ...o.para,
  children: [new TextRun({ text, font: F, size: o.size || 22, bold: o.bold, color: o.color, italics: o.it })] });
const body = [];
body.push(new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun({ text: 'Сценарии видео для NotebookLM', font: F })] }));
body.push(p('Тренажёр Spotlight 2–11 · 99 видео для уроков, у которых нет записи вебинара', { color: '555555' }));
body.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: 'Как пользоваться', font: F })] }));
[
  'В NotebookLM создайте новый блокнот: одно видео — один блокнот.',
  'Добавьте источник: «Скопированный текст» → вставьте раздел «Сценарий» нужного видео целиком.',
  'В панели «Студия» выберите «Видеопересказ» (Video Overview) → значок карандаша «Настроить» → вставьте «Указание для NotebookLM».',
  'Язык вывода в настройках NotebookLM — русский.',
  'Готовое видео назовите кодом из заголовка, например J7.mp4 или S26.mp4, и загрузите в Supabase. По коду я поставлю видео во все уроки этой темы.',
  'Сгенерировали видео — удалите его раздел из этого документа (каждое видео начинается с новой страницы).',
].forEach((t, i) => body.push(new Paragraph({ numbering: { reference: 'num', level: 0 }, spacing: { after: 80 },
  children: [new TextRun({ text: t, font: F, size: 22 })] })));
body.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: 'Список видео', font: F })] }));
for (const [g, gname] of [['7–9', 'Младшая группа'], ['10+', 'Старшая группа']]) {
  body.push(p(gname, { bold: true, para: { spacing: { before: 120, after: 60 } } }));
  for (const [code, , name] of VT.T.filter(t => t[1] === g))
    body.push(p(`${code} · ${name}`, { size: 20, para: { spacing: { after: 20 } } }));
}
let missing = [];
const groups = [['7–9', 'Младшая группа · 7–9 лет · Spotlight 2–4'], ['10+', 'Старшая группа · 10+ · Spotlight 5–11']];
for (const [g, gname] of groups) {
  body.push(new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun({ text: gname, font: F })] }));
  for (const [code, grp, name] of VT.T.filter(t => t[1] === g)) {
    const fn = path.join(dir, code + '.json');
    if (!fs.existsSync(fn)) { missing.push(code); continue; }
    const S = JSON.parse(fs.readFileSync(fn, 'utf8'));
    const ls = (VT.assign[code] || []).map(id => titles[id]).filter(Boolean).sort((a, b) => a.gr - b.gr);
    const grades = [...new Set(ls.map(x => x.gr))].join(', ');
    body.push(new Paragraph({ heading: HeadingLevel.HEADING_2, pageBreakBefore: true,
      children: [new TextRun({ text: `${code} · ${name}`, font: F })] }));
    body.push(p(`Классы: ${grades} · уроков: ${ls.length}`, { color: '666666', size: 20 }));
    body.push(p('Уроки: ' + ls.map(x => `${x.gr} кл. — ${x.t}`).join('; '), { color: '666666', size: 20, it: true }));
    body.push(p('Указание для NotebookLM (поле «Настроить»)', { bold: true, color: '1F4E79', para: { spacing: { before: 200, after: 80 } } }));
    body.push(new Paragraph({ spacing: { after: 160 }, shading: { type: ShadingType.CLEAR, fill: 'EAF2FB', color: 'auto' },
      border: { left: { style: BorderStyle.SINGLE, size: 18, color: '2E75B6', space: 6 } },
      children: [new TextRun({ text: S.prompt.trim(), font: F, size: 22 })] }));
    body.push(p('Сценарий (вставить в NotebookLM как источник)', { bold: true, color: '1F4E79', para: { spacing: { before: 120, after: 80 } } }));
    for (let line of S.scenario.split('\n')) {
      line = line.trimEnd();
      if (!line.trim()) continue;
      if (line.startsWith('## ')) body.push(new Paragraph({ heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: line.slice(3).trim(), font: F })] }));
      else if (/^\s*-\s+/.test(line)) body.push(new Paragraph({ numbering: { reference: 'bul', level: 0 }, spacing: { after: 60 },
        children: [new TextRun({ text: line.replace(/^\s*-\s+/, ''), font: F, size: 22 })] }));
      else body.push(p(line.trim()));
    }
  }
}
const doc = new Document({
  styles: {
    default: { document: { run: { font: F, size: 22 } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: F, size: 40, bold: true, color: '1F3864' }, paragraph: { spacing: { before: 0, after: 120 } } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: F, size: 32, bold: true, color: '1F3864' }, paragraph: { spacing: { before: 240, after: 160 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: F, size: 28, bold: true, color: '2E75B6' }, paragraph: { spacing: { before: 0, after: 100 }, keepNext: true, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: F, size: 23, bold: true, color: '333333' }, paragraph: { spacing: { before: 160, after: 60 }, keepNext: true, outlineLevel: 2 } },
    ],
  },
  numbering: { config: [
    { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] },
    { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] },
  ] },
  sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children: body }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(out, b); console.log('ok', out, 'missing:', missing.join(' ') || 'нет'); });
