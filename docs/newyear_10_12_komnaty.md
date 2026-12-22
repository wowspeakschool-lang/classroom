# New Year 10-12 (beginners и advanced): «What can you see?» - комната за краем экрана

Заявка преподавателя 22.12.2026: «bedroom и bathroom не показываются эти комнаты,
показывается другие». Проверено в браузере на окнах 1024x700, 1280x560, 1366x650, 1920x950:
на трёх меньших при переходе от прихожей к спальне рамка уезжает за левый край, на экране
остаются ванная и игровая. На 1920x950 всё верно (там нет приближения).

Причина: `zoom` в `SETUP.look` меряет `getBoundingClientRect()`, пока `#lookStage` ещё едет
от прошлой комнаты (`transition:transform 1.3s`), и считает сдвиг от промежуточного места.

Правка (проверена на копии beginners, все шесть комнат в кадре на всех четырёх окнах):

1. в `zoom` вместо `const b=s.getBoundingClientRect();`

```js
const old=getComputedStyle(s).transform;s.style.transition="none";s.style.transform="none";const b=s.getBoundingClientRect();s.style.transform=old;void s.offsetWidth;s.style.transition="";
```

2. в `go` убрать `s.style.transform="";` перед `requestAnimationFrame(()=>zoom(r))`.

Файлы: `lessons/newyear/10-12_beginners.html` и `10-12_advanced.html`.
