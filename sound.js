// Real cat recordings (sound-data.js) played through Web Audio. Shared by the page cat and the popup.
const sfx = {
  on: true, ctx: null, purring: null, bufs: {},
  // Chrome only allows audio after the user has clicked or typed on the page; until then stay silent.
  async load(name) {
    if (!this.on || !navigator.userActivation?.hasBeenActive) return null;
    try {
      this.ctx ||= new AudioContext();
      if (this.ctx.state !== 'running') await this.ctx.resume();
      this.bufs[name] ||= await this.ctx.decodeAudioData(Uint8Array.from(atob(SOUND_DATA[name]), c => c.charCodeAt(0)).buffer);
      return this.on ? this.bufs[name] : null;
    } catch { return null; }
  },
  start(buf, gain) {
    const src = this.ctx.createBufferSource(), out = this.ctx.createGain();
    src.buffer = buf; out.gain.value = gain; src.connect(out).connect(this.ctx.destination);
    return { src, out };
  },
  async meow() {
    const buf = await this.load('meow'); if (!buf) return;
    const { src } = this.start(buf, .6);
    src.playbackRate.value = .95 + Math.random() * .1; // so repeats don't sound identical
    src.start();
  },
  // Call repeatedly while petting; the purr fades out shortly after the calls stop.
  async purr() {
    const buf = await this.load('purr'); if (!buf) return;
    if (!this.purring) {
      const p = this.purring = this.start(buf, 0), t = this.ctx.currentTime;
      p.src.loop = true; [p.src.loopStart, p.src.loopEnd] = SOUND_DATA.purrLoop;
      p.out.gain.setValueAtTime(0, t); p.out.gain.linearRampToValueAtTime(.5, t + .5);
      p.src.start(t, p.src.loopStart);
    }
    clearTimeout(this.purring.timer); this.purring.timer = setTimeout(() => this.hush(), 900);
  },
  hush() {
    const p = this.purring; if (!p) return;
    this.purring = null; clearTimeout(p.timer);
    const t = this.ctx.currentTime; p.out.gain.cancelScheduledValues(t); p.out.gain.setTargetAtTime(0, t, .15); p.src.stop(t + 1);
  },
  mute(off) { this.on = !off; if (off) { this.hush(); this.ctx?.suspend(); } },
};
