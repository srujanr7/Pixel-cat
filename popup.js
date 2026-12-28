const DEF = { enabled: true, color: '#e8943b', pattern: 'tabby', name: '', size: 0.6, pinned: '',
  stretchOn: true, stretchMin: 45, waterOn: true, waterMin: 30, pomoFocus: 25, pomoBreak: 5 };
chrome.storage.sync.get(null).then(s => {
  const c = { ...DEF, ...s };
  document.querySelectorAll('[data-k]').forEach(el => {
    const k = el.dataset.k;
    if (el.type === 'checkbox') el.checked = !!c[k]; else el.value = c[k];
    el.addEventListener('input', () => {
      let v = el.type === 'checkbox' ? el.checked : el.value;
      if (el.type === 'number' || el.type === 'range') { v = parseFloat(v); if (!isFinite(v)) return; }
      chrome.storage.sync.set({ [k]: v });
    });
  });
  for (const col of ['#e8943b', '#8f9aa3', '#3b3548', '#f1ece2', '#a8744a', '#f2c9a0']) {
    const b = document.createElement('button'); b.style.background = col; b.title = col;
    b.onclick = () => { const i = document.querySelector('[data-k=color]'); i.value = col; i.dispatchEvent(new Event('input')); };
    document.getElementById('sw').appendChild(b);
  }
});
document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => chrome.runtime.sendMessage({ type: 'cmd', c: b.dataset.c }));
