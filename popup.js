const DEF = { enabled: true, sound: true, color: '#e8943b', pattern: 'tabby', name: '', size: 0.6, pinned: '',
  stretchOn: true, stretchMin: 45, waterOn: true, waterMin: 30, pomoFocus: 25, pomoBreak: 5 };
const FURS = { Orange: '#e8943b', Gray: '#8f9aa3', Black: '#3b3548', Cream: '#f1ece2', Brown: '#a8744a', Peach: '#f2c9a0' };
const calm = matchMedia('(prefers-reduced-motion:reduce)');

// ---- live preview: the same sprite.js the page cat uses ----
function preview(c) {
  sfx.mute(!c.sound);
  st.color = c.color; st.pattern = c.pattern;
  document.documentElement.style.setProperty('--fur', c.color);
  cv.style.transform = `translateX(-50%) scale(${(.55 + c.size * .5).toFixed(3)})`;
  document.querySelectorAll('#sw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.col === c.color));
  if (calm.matches) draw(1000); // reduced motion: one still frame per change
}
function frame(t) { if (!calm.matches) draw(t); requestAnimationFrame(frame); }
addEventListener('mousemove', e => {
  const r = cv.getBoundingClientRect();
  look.x = clamp((e.clientX - (r.left + r.width / 2)) / 60, -1, 1); look.y = clamp((e.clientY - (r.top + r.height * .45)) / 60, -1, 1);
});
$('stage').addEventListener('mousemove', e => { petAmt += Math.hypot(e.movementX, e.movementY); if (petAmt > 70) { petAmt = 0; setM('purr', 1200); sfx.purr(); } });
$('stage').onclick = () => { setM('happy', 1200); sfx.meow(); };

// ---- settings ----
// Dragging the color picker or slider fires many events; chrome.storage.sync limits writes, so save once it settles.
const timers = {};
function save(k, v, wait) {
  clearTimeout(timers[k]);
  if (wait) timers[k] = setTimeout(() => save(k, v), 200); else chrome.storage.sync.set({ [k]: v });
}
chrome.storage.sync.get(null).then(s => {
  const c = { ...DEF, ...s };
  for (const [name, col] of Object.entries(FURS)) {
    const b = document.createElement('button'); b.type = 'button'; b.style.background = col; b.title = name; b.setAttribute('aria-label', name); b.dataset.col = col;
    b.onclick = () => { const i = document.querySelector('[data-k=color]'); i.value = col; i.dispatchEvent(new Event('input')); i.dispatchEvent(new Event('change')); };
    $('sw').appendChild(b);
  }
  document.querySelectorAll('[data-k]').forEach(el => {
    const k = el.dataset.k, slides = el.type === 'color' || el.type === 'range';
    if (el.type === 'checkbox') el.checked = !!c[k]; else if (el.type === 'radio') el.checked = el.value === c[k]; else el.value = c[k];
    const update = wait => {
      let v = el.type === 'checkbox' ? el.checked : el.value;
      if (el.type === 'number' || el.type === 'range') { v = parseFloat(v); if (!isFinite(v)) return; }
      c[k] = v; preview(c); save(k, v, wait);
    };
    el.addEventListener('input', () => { update(slides); if (k === 'pattern') setM('happy', 700); });
    if (slides) el.addEventListener('change', () => update(false));
  });
  preview(c); requestAnimationFrame(frame);
});
document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => chrome.runtime.sendMessage({ type: 'cmd', c: b.dataset.c }));
