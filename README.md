# Pixel cat for Chrome

A pixel cat that stands on the bottom edge of every page you open.

## Install (unpacked)
1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.
3. Open any website. The cat appears at the bottom. Click the toolbar icon for settings.
To also see it on local `file://` pages, open the extension's details and turn on **Allow access to file URLs**.

## What it does
- **Always at the bottom:** rests on the browser's bottom edge and follows window resizes. Its position carries across tabs.
- **Drag and drop:** pick it up (it stretches like mochi, wobbles when shaken), drop it anywhere and it falls back down. Double-click for a meow.
- **Click-through:** only the cat's own pixels take clicks. The rest of the page works normally.
- **Reactions on the page:** eyes follow the mouse, fast swipes trigger a hunt, stroking its head makes it purr, typing makes it knead, mashing keys overheats it, scrolling unrolls paper. Only counts are used. Which keys you press is never read or stored.
- **Reminders and focus:** stretch and water reminders, Pomodoro timer, your name, a pinned note, fur color, pattern and size. Timers run in the background and the cat in your active tab reacts.
- **Fullscreen video:** the cat hides automatically while a page is fullscreen.

## Limits of Chrome extensions
- No cat on `chrome://` pages, the Chrome Web Store, the new tab page or inside Chrome's PDF viewer. Chrome blocks extensions there.
- Reactions only cover the page you're on, not other apps. The desktop app covers the whole computer.
- Reminders can't fire faster than every 30 seconds.
- AI agent reactions need a local server, which extensions can't run. The desktop app has it.
