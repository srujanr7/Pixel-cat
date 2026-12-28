// Creates the overlay in a closed shadow root so page styles and scripts can't touch the cat.
const host = document.createElement('div');
host.style.cssText = 'all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483647;display:block';
const root = host.attachShadow({ mode: 'closed' });
const sheet = new CSSStyleSheet(); // constructed sheets are not blocked by a page's CSP
sheet.replaceSync(`
#cat{position:absolute;left:0;top:0;pointer-events:none}
#sprite{position:absolute;left:0;bottom:0;transform-origin:50% 100%;cursor:grab;pointer-events:none;
 filter:drop-shadow(2px 0 0 #1c1a2e) drop-shadow(-2px 0 0 #1c1a2e) drop-shadow(0 2px 0 #1c1a2e) drop-shadow(0 -2px 0 #1c1a2e)}
canvas{display:block;width:100%;height:100%;image-rendering:pixelated}
#bubble,#note,#timer{position:absolute;font:bold 12px/1.4 ui-monospace,Menlo,Consolas,monospace;border:2px solid #1c1a2e;white-space:nowrap}
#bubble{left:50%;bottom:calc(100% + 28px);transform:translateX(-50%);background:#fff;color:#1c1a2e;padding:6px 8px;z-index:2}
#note{left:50%;bottom:calc(100% + 4px);transform:translateX(-50%);background:#ffe27a;color:#1c1a2e;padding:2px 6px;max-width:220px;overflow:hidden;text-overflow:ellipsis}
#timer{right:100%;bottom:30px;background:#1c1a2e;color:#ffcf4a;padding:4px 6px}
[hidden]{display:none!important}`);
root.adoptedStyleSheets = [sheet];
const mk = (tag, id, parent) => { const e = document.createElement(tag); if (id) e.id = id; (parent || root).appendChild(e); return e; };
const catEl = mk('div', 'cat');
mk('div', 'bubble', catEl).hidden = true; mk('div', 'note', catEl).hidden = true; mk('div', 'timer', catEl).hidden = true;
mk('canvas', 'c', mk('div', 'sprite', catEl));
document.documentElement.appendChild(host);
const $ = id => root.getElementById(id);
