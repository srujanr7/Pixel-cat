// Reminders and Pomodoro run here so they keep time across tabs; the active tab's cat reacts.
const DEF = { stretchOn: true, stretchMin: 45, waterOn: true, waterMin: 30, pomoFocus: 25, pomoBreak: 5 };
const getCfg = async () => ({ ...DEF, ...(await chrome.storage.sync.get(null)) });
const mins = v => Math.max(.5, parseFloat(v) || 1); // Chrome alarms fire no faster than every 30 seconds

async function tell(msg) {
  for (const t of await chrome.tabs.query({ active: true })) chrome.tabs.sendMessage(t.id, msg).catch(() => {});
}
async function schedule() {
  const c = await getCfg();
  await chrome.alarms.clear('stretch'); await chrome.alarms.clear('water');
  if (c.stretchOn) chrome.alarms.create('stretch', { periodInMinutes: mins(c.stretchMin) });
  if (c.waterOn) chrome.alarms.create('water', { periodInMinutes: mins(c.waterMin) });
}
async function startPhase(ph) {
  const c = await getCfg(), end = Date.now() + mins(ph === 'focus' ? c.pomoFocus : c.pomoBreak) * 60000;
  await chrome.storage.local.set({ pomo: { ph, end } });
  chrome.alarms.create('pomo', { when: end });
  tell({ type: 'phase', ph });
}
async function togglePomo() {
  const { pomo } = await chrome.storage.local.get('pomo');
  if (pomo) { await chrome.alarms.clear('pomo'); await chrome.storage.local.remove('pomo'); } else startPhase('focus');
}

chrome.runtime.onInstalled.addListener(schedule);
chrome.runtime.onStartup.addListener(schedule);
chrome.storage.onChanged.addListener((ch, area) => { if (area === 'sync') schedule(); });
chrome.alarms.onAlarm.addListener(async a => {
  if (a.name === 'stretch' || a.name === 'water') tell({ type: 'fire', k: a.name });
  if (a.name === 'pomo') { const { pomo } = await chrome.storage.local.get('pomo'); if (pomo) startPhase(pomo.ph === 'focus' ? 'break' : 'focus'); }
});
chrome.runtime.onMessage.addListener(m => {
  if (m.type !== 'cmd') return;
  if (m.c === 'pomo') togglePomo(); else tell({ type: 'fire', k: m.c });
});
