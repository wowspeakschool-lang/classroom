/* Пингвинёнок моргает (Анна, 17.12.2026: «везде, как он моргает»).
   У поз с открытыми глазами есть пара *_blink.webp — та же картинка, глаза закрыты.
   Раз в 1,7–4 с (чаще в 1,5 раза — Анна, 17.12.2026) на 140 мс подменяем src; картинки заранее загружены, поэтому без мигания. */
(() => {
  const RX = /(ph_stand|ph_brush|p_wave)_hd\.webp/;
  ['ph_stand', 'ph_brush', 'p_wave'].forEach(n => { const i = new Image(); i.src = 'media/lesson/' + n + '_blink.webp'; });
  const next = new WeakMap();
  setInterval(() => {
    const now = Date.now();
    document.querySelectorAll('img').forEach(im => {
      const s = im.getAttribute('src') || ''; if (!RX.test(s)) return;
      if (!next.has(im)) { next.set(im, now + 1000 + Math.random() * 2000); return; }
      if (now < next.get(im)) return;
      next.set(im, now + 1700 + Math.random() * 2300);
      const b = s.replace('_hd.webp', '_blink.webp'); im.setAttribute('src', b);
      setTimeout(() => { if (im.getAttribute('src') === b) im.setAttribute('src', s); }, 140);
    });
  }, 100);
})();
