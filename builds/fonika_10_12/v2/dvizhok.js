function fit() {
 const sc = document.getElementById('scr'), f = document.getElementById('fit'); if (!f) return;
 f.style.transform = ''; f.style.marginBottom = ''; f.style.minHeight = '0';
 // 34: содержимое задания (всё, кроме ярлыка и заголовка) растягиваем на свободное место доски, до 1.5 раза.
 // Внутри одного экрана масштаб только уменьшается — чтобы при открытии картинки задание не прыгало.
 const kids = [...f.children].filter(c => !c.matches('.lab,.ins,h1,script,style'));
 const cs = getComputedStyle(sc), avail = sc.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
 let z = +(f.dataset.z || 1.5);
 const set = k => kids.forEach(c => c.style.zoom = k);
 set(z); while (z > 1 && (f.scrollHeight > avail - 16 || f.scrollWidth > f.clientWidth + 1)) { z = Math.max(1, +(z - .05).toFixed(2)); set(z); }
 f.dataset.z = z;
 const h = f.scrollHeight;
 if (h > avail) { const k = Math.max(.55, avail / h); f.style.transform = `scale(${k})`; f.style.marginBottom = `${-(h * (1 - k))}px`; }
 else f.style.minHeight = avail + 'px';
}
addEventListener('resize', fit);
new MutationObserver(() => requestAnimationFrame(fit)).observe(document.getElementById('scr'), { childList: true, subtree: true });
document.addEventListener('load', e => { if (e.target.tagName === 'IMG') { const f = $('fit'); if (f) delete f.dataset.z; fit(); } }, true);
const list = () => extra ? X : S.filter(s => mode === 40 || !s.plus);
function go(n) {
 clearInterval(window._tm); clearInterval(window._bt); document.querySelectorAll('.flyc').forEach(x => x.remove());
 const L = list(); i = Math.max(0, Math.min(L.length - 1, n)); const s = L[i];
 opened = new Set(OLD); const si = S.indexOf(s); if (extra) NEW.forEach(l => opened.add(l)); else S.forEach((x, k) => { if (x.newl && k < si) opened.add(x.newl); });
 const sc = document.getElementById('scr'); sc.style.animation = 'none'; sc.offsetHeight; sc.style.animation = ''; sc.innerHTML = `<div id="fit">${s.html()}</div>` + (s.t === 'Mission' ? '<div class="stamp top">TOP SECRET</div>' : ''); caption(s.t); if (s.after) s.after(); fit();
 document.getElementById('dots').innerHTML = L.map((x, k) => `<i onclick="go(${k})" class="${k === i ? 'on' : ''} ${x.plus ? 'p' : ''}" title="${x.t}"></i>`).join('');
 document.getElementById('prev').style.visibility = i ? 'visible' : 'hidden';
 document.getElementById('next').textContent = i === L.length - 1 ? (extra ? '← Back' : '🏁 Finish') : 'Next';
 document.getElementById('fwd').style.visibility = i < L.length - 1 ? 'visible' : 'hidden';
 renderKey(); sc.scrollTop = 0;
}
document.getElementById('prev').onclick = () => go(i - 1);
// Стрелки по краям — на соседнее задание сразу, Next посередине — следующее действие на экране (Анна 03.12.2026)
document.getElementById('fwd').onclick = () => go(i + 1);
// Next сначала делает то, что на экране ждёт нажатия преподавателя (решение Анны 02.12.2026):
// шаги — элементы с data-step по порядку (число — очередь, «r» — кнопка «следующее слово»,
// жмётся сколько угодно). Нажатое вручную помечается .stepped, и Next его уже не повторит.
document.addEventListener('click', e => { const b = e.target.closest('button,[data-step]'); if (b && b.hasAttribute('data-step') && b.dataset.step !== 'r') b.classList.add('stepped'); }, true);
function nextStep() {
 const pr = e => e.dataset.step === 'r' ? 99 : (+e.dataset.step || 1);
 const els = [...document.querySelectorAll('#scr [data-step]')].filter(e => !e.classList.contains('stepped') && !e.disabled && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').sort((a, b) => pr(a) - pr(b));
 if (!els.length) return false; els[0].click(); return true;
}
// 36: экран с заданием закрыт — штамп DECODED ✓ и звук печати, потом следующий экран (один раз на экран)
const stamped = new Set(); let stamping = false;
function thud() { try { const a = window._ac || (window._ac = new AudioContext()), n = a.createBufferSource(), b = a.createBuffer(1, a.sampleRate * .18, a.sampleRate), d = b.getChannelData(0);
 for (let k = 0; k < d.length; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / d.length, 3);
 const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; const g = a.createGain(); g.gain.value = .9; n.buffer = b; n.connect(lp).connect(g).connect(a.destination); n.start(); } catch (e) {} }
function decoded() {
 const s = list()[i], sc = document.getElementById('scr');
 if (stamping || stamped.has(s) || !sc.querySelector('[data-step]')) return false;
 stamped.add(s); stamping = true; sc.insertAdjacentHTML('beforeend', '<div class="stamp dec">DECODED ✓</div>'); thud();
 setTimeout(() => { stamping = false; document.getElementById('next').click(); }, 900); return true;
}
document.getElementById('next').onclick = () => { if (stamping) return; if (nextStep()) return; if (decoded()) return; const L = list(); if (i === L.length - 1) { if (extra) { extra = false; document.getElementById('extra').classList.remove('on'); go(0); } } else go(i + 1); };
document.getElementById('extra').onclick = e => { extra = !extra; e.currentTarget.classList.toggle('on', extra); go(0); };
document.querySelectorAll('#mode button').forEach(b => { b.classList.toggle('on', +b.dataset.m === mode); b.onclick = () => { const c = list()[i]; mode = +b.dataset.m; try { localStorage.setItem('rc10_mode', mode); } catch (e) {} document.querySelectorAll('#mode button').forEach(x => x.classList.toggle('on', x === b)); go(Math.max(0, list().indexOf(c))); }; });
document.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.key === 'ArrowRight') document.getElementById('next').click(); if (e.key === 'ArrowLeft' && i) go(i - 1); });
go(0);
setTimeout(() => { const L = [...new Set([...OLD, ...NEW].map(l => CIP + l + '.webp').concat([D.sceneMsg, ...(D.parts || []).map(p => p[0]), ...Object.values(PIC), ...(D.preload || [])].map(f => MED + f + '.webp')).concat(NEW.map(l => MED + 'write2/' + l + '.svg')))];
 window._pre = L.map(u => { const im = new Image(); im.src = u; return im; }); }, 300);
