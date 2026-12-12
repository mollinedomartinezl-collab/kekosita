/* =====================================================================
   KEKOSITA · SONIDO "CHIN-CHIN" DE CAJA REGISTRADORA
   Se genera con el propio navegador (Web Audio), así que no necesita
   ningún archivo de audio. Se activa o desactiva en config.js.
   ===================================================================== */
(function () {
  let ctx = null;

  function getCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  // Campanita metálica: un tono con armónicos que se apaga rápido.
  function bell(ac, out, freq, start, dur, gain) {
    [1, 2.76, 5.4].forEach((mult, i) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = i === 0 ? "triangle" : "sine";
      o.frequency.value = freq * mult;
      const peak = gain / (i + 1.4);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(peak, start + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur / (i * 0.8 + 1));
      o.connect(g).connect(out);
      o.start(start);
      o.stop(start + dur + 0.05);
    });
  }

  // "Clac" del cajón: ruido corto y agudo.
  function clack(ac, out, start, gain) {
    const len = Math.floor(ac.sampleRate * 0.06);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = ac.createBufferSource();
    src.buffer = buf;
    const hp = ac.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 2500;
    const g = ac.createGain();
    g.gain.value = gain;
    src.connect(hp).connect(g).connect(out);
    src.start(start);
  }

  window.kekositaChinChin = function () {
    const cfg = window.KEKOSITA_CONFIG || {};
    if (cfg.sonidoCarrito === false) return;
    try {
      const ac = getCtx();
      if (!ac) return;
      const vol = Math.max(0, Math.min(1, cfg.volumenSonido == null ? 0.6 : cfg.volumenSonido));
      const out = ac.createGain();
      out.gain.value = vol;
      out.connect(ac.destination);
      const t = ac.currentTime + 0.01;
      clack(ac, out, t, 0.35);
      bell(ac, out, 1318.5, t + 0.05, 0.45, 0.5);  // "chin"
      bell(ac, out, 1975.5, t + 0.16, 0.9, 0.55);  // "chin" más agudo y largo
    } catch (e) { /* si el navegador no permite audio, simplemente no suena */ }
  };
})();
