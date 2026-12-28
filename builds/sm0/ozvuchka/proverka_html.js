const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const put = 'file://' + process.cwd() + '/dlya_anny/' + encodeURIComponent('Произношение SM0 — выбрать вариант.html');
  await p.goto(put);
  const audio = await p.$$eval('audio', els => els.map(a => a.src.slice(0, 30) + '…' + a.src.length));
  console.log('плееров:', audio.length);
  const dlit = await p.evaluate(async () => {
    const a = document.querySelector('audio');
    await new Promise(r => { a.addEventListener('loadedmetadata', r, { once: true }); a.load(); setTimeout(r, 3000); });
    return a.duration;
  });
  console.log('длительность первого звука:', dlit);
  await p.click('input[name="zip"][value="2"]');
  await p.click('input[name="shop"][value="3"]');
  await p.click('input[name="tube"][value="2"]');
  console.log('строка:', await p.inputValue('#stroka'));
  await p.setViewportSize({ width: 420, height: 900 });
  await p.screenshot({ path: 'dlya_anny/vid_telefon.png', fullPage: false });
  const shirina = await p.evaluate(() => document.documentElement.scrollWidth);
  console.log('ширина прокрутки на телефоне:', shirina);
  await b.close();
})();
