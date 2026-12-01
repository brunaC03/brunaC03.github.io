/* =========================================================
   ENTRE A VITÓRIA E A GLÓRIA — áudio chiptune (Web Audio)
   Efeitos e trilha gerados em tempo real: nenhum arquivo
   de som externo. O áudio só começa após um clique.
   ========================================================= */
window.EVG_AUDIO = (function () {
  "use strict";
  let ctx = null, master = null, musicGain = null;
  let sfxOn = true, musicOn = false, timer = null, nextT = 0, step = 0;

  function ensure() {
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
        musicGain = ctx.createGain(); musicGain.gain.value = 0.35; musicGain.connect(master);
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    } catch (e) { return null; }
  }
  const N = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function tone(midi, start, dur, type, vol, dest, slide) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "square";
    o.frequency.setValueAtTime(N(midi), start);
    if (slide) o.frequency.linearRampToValueAtTime(N(midi + slide), start + dur);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol || 0.06, start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g); g.connect(dest || master);
    o.start(start); o.stop(start + dur + 0.03);
  }
  function seq(notes, type, vol, gap) {
    let t = ctx.currentTime + 0.01;
    notes.forEach(([m, d]) => { if (m) tone(m, t, d, type, vol); t += gap || d; });
  }
  const SFX = {
    click: () => seq([[84, 0.04]], "square", 0.035),
    select: () => seq([[76, 0.05], [83, 0.07]], "square", 0.04, 0.05),
    type: () => seq([[90, 0.015]], "square", 0.012),
    correct: () => seq([[72, 0.09], [76, 0.09], [79, 0.09], [84, 0.22]], "square", 0.05, 0.08),
    wrong: () => { seq([[64, 0.14], [60, 0.26]], "triangle", 0.09, 0.13); },
    achieve: () => seq([[67, 0.08], [72, 0.08], [76, 0.08], [79, 0.08], [84, 0.12], [79, 0.08], [84, 0.35]], "square", 0.05, 0.08),
    phase: () => seq([[62, 0.12], [69, 0.12], [74, 0.3]], "triangle", 0.09, 0.12),
    tick: () => seq([[96, 0.03]], "square", 0.03),
    timeout: () => seq([[60, 0.2], [55, 0.4]], "sawtooth", 0.04, 0.18)
  };
  function play(name) { if (!sfxOn || !ensure() || !SFX[name]) return; try { SFX[name](); } catch (e) { /* sem áudio */ } }

  // trilha em ré dório: melodia (triângulo) + baixo (quadrada)
  const MEL = [69, 0, 72, 74, 72, 69, 67, 0, 65, 67, 69, 0, 67, 65, 64, 0, 62, 0, 65, 67, 69, 72, 71, 69, 67, 0, 65, 64, 62, 0, 0, 0];
  const BASS = [50, 50, 57, 57, 53, 53, 48, 48, 50, 50, 57, 57, 55, 55, 57, 57];
  const STEP = 0.22;
  function schedule() {
    while (nextT < ctx.currentTime + 0.3) {
      const m = MEL[step % MEL.length];
      if (m) tone(m, nextT, STEP * 0.9, "triangle", 0.07, musicGain);
      if (step % 2 === 0) tone(BASS[(step / 2) % BASS.length], nextT, STEP * 1.6, "square", 0.025, musicGain);
      if (step % 4 === 2) tone(86, nextT, 0.02, "square", 0.01, musicGain);
      nextT += STEP; step++;
    }
  }
  function startMusic() { if (!ensure() || timer) return; nextT = ctx.currentTime + 0.05; timer = setInterval(schedule, 60); }
  function stopMusic() { if (timer) { clearInterval(timer); timer = null; } }

  return {
    play,
    unlock: ensure,
    setSfx(v) { sfxOn = !!v; },
    setMusic(v) { musicOn = !!v; if (musicOn) startMusic(); else stopMusic(); },
    get sfx() { return sfxOn; },
    get music() { return musicOn; }
  };
})();
