// צליל הפיכת דף, משותף לעמודי ורשה. מסונתז ב-WebAudio, בלי קבצים, ולכן עובד גם לא מקוון.
// ההגדרה נשמרת ב-localStorage תחת 'fbSound' (אותו מפתח כמו בפראג, ולכן ההשתקה משותפת).
(function () {
  let actx = null, on = true;
  try { on = localStorage.getItem('fbSound') !== 'off'; } catch (e) {}
  function play() {
    if (!on) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      actx = actx || new AC(); if (actx.state === 'suspended') actx.resume();
      const t = actx.currentTime, dur = 0.26, n = Math.floor(actx.sampleRate * dur);
      const buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) { const k = i / n; d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * k) * (1 - k * 0.4); }
      const src = actx.createBufferSource(); src.buffer = buf;
      const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.9;
      bp.frequency.setValueAtTime(1200, t); bp.frequency.exponentialRampToValueAtTime(4200, t + dur);
      const g = actx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(bp); bp.connect(g); g.connect(actx.destination); src.start(t);
      const o = actx.createOscillator(), og = actx.createGain(); o.type = 'triangle';
      o.frequency.setValueAtTime(900, t + dur - 0.05); o.frequency.exponentialRampToValueAtTime(260, t + dur + 0.04);
      og.gain.setValueAtTime(0.0001, t + dur - 0.05); og.gain.exponentialRampToValueAtTime(0.18, t + dur - 0.04); og.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
      o.connect(og); og.connect(actx.destination); o.start(t + dur - 0.05); o.stop(t + dur + 0.06);
    } catch (e) {}
  }
  function mount() {
    if (document.getElementById('fs-toggle')) return;
    const b = document.createElement('button'); b.id = 'fs-toggle'; b.type = 'button'; b.setAttribute('aria-label', 'צליל דפדוף');
    b.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:50;font:inherit;font-size:.85rem;min-height:36px;padding:.2rem .8rem;border-radius:999px;border:1px solid #8c3b24;background:#faf6ea;color:#8c3b24;cursor:pointer;box-shadow:0 2px 6px #0003';
    const ui = () => { b.textContent = on ? '🔊 צליל' : '🔇 צליל'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); };
    b.onclick = () => { on = !on; try { localStorage.setItem('fbSound', on ? 'on' : 'off'); } catch (e) {} ui(); if (on) play(); };
    ui(); document.body.appendChild(b);
  }
  window.FlipSound = { play, mount };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
