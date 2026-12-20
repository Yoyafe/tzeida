// חוברת דפדוף לקומיקס. שימוש: <div class="flipbook" data-title="שם"><img src="..."><img src="..."></div>
(function () {
  const css = `
.flipbook{position:relative;margin:1.2rem 0;border-radius:14px;background:#d9cdb0;padding:.8rem .8rem .6rem;box-shadow:0 6px 18px #0003;direction:rtl;user-select:none;-webkit-user-select:none}
.flipbook:not(.fb-ready) img{display:block;width:100%;height:auto;margin:.6rem 0;border:2px solid #2b2a24}
.flipbook.fb-ready>img{display:none}
.fb-title{font-weight:700;text-align:center;margin:0 0 .5rem;color:#2b2a24}
.fb-stage{position:relative;aspect-ratio:16/9;perspective:1800px;background:#1d1b17;border-radius:6px;overflow:hidden;box-shadow:inset 0 0 0 3px #2b2a24;touch-action:pan-y}
.fb-page{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#fff;backface-visibility:hidden;transform-origin:right center;will-change:transform}
.fb-page.fb-out{animation:fbOut .55s ease-in forwards;z-index:3}
.fb-page.fb-in{animation:fbIn .55s ease-out forwards;z-index:3}
@keyframes fbOut{from{transform:rotateY(0);filter:none}to{transform:rotateY(100deg);filter:brightness(.55)}}
@keyframes fbIn{from{transform:rotateY(100deg);filter:brightness(.55)}to{transform:rotateY(0);filter:none}}
.fb-edge{position:absolute;top:0;bottom:0;left:0;width:10px;background:repeating-linear-gradient(90deg,#0000 0 2px,#ffffff30 2px 3px);pointer-events:none;z-index:4}
.fb-btn{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:46px;height:46px;border-radius:50%;border:2px solid #fff;background:#8c3b24cc;color:#fff;font-size:1.5rem;line-height:1;cursor:pointer}
.fb-btn:disabled{opacity:.25;cursor:default}.fb-next{left:8px}.fb-prev{right:8px}
.fb-bar{flex-wrap:wrap;display:flex;justify-content:space-between;align-items:center;gap:.6rem;margin-top:.55rem;font-size:.9rem}
.fb-dots{display:flex;gap:.3rem;flex-wrap:wrap;justify-content:center;flex:1}
.fb-dots button{width:12px;height:12px;border-radius:50%;border:1px solid #8c3b24;background:#0000;padding:0;cursor:pointer}
.fb-dots button.on{background:#8c3b24}
.fb-act{font:inherit;min-height:36px;padding:.2rem .8rem;border-radius:999px;border:1px solid #8c3b24;background:#faf6ea;color:#8c3b24;cursor:pointer}
.flipbook:fullscreen{background:#111;padding:1rem;display:flex;flex-direction:column;justify-content:center}
.flipbook:fullscreen .fb-stage{max-height:80vh;margin:auto;width:min(100%,calc(80vh*16/9))}
.flipbook:fullscreen .fb-title,.flipbook:fullscreen .fb-bar{color:#fff}
@media (prefers-reduced-motion:reduce){.fb-page.fb-out,.fb-page.fb-in{animation-duration:.01s}}`;

  // צליל הפיכת דף: מסונתז ב-WebAudio, בלי קבצים, ולכן עובד גם לא מקוון
  let actx = null, soundOn = true;
  try { soundOn = localStorage.getItem('fbSound') !== 'off'; } catch (e) {}
  function turnSound() {
    if (!soundOn) return;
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
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function init(box) {
    const srcs = [...box.querySelectorAll('img')].map((i) => ({ src: i.currentSrc || i.src, alt: i.alt }));
    if (!srcs.length) return;
    let cur = 0, busy = false;
    const title = box.dataset.title;
    box.insertAdjacentHTML('beforeend', `${title ? `<p class="fb-title">${title}</p>` : ''}
<div class="fb-stage" tabindex="0" aria-label="חוברת קומיקס. חצים לדפדוף"><img class="fb-page" alt=""><span class="fb-edge"></span>
<button class="fb-btn fb-prev" aria-label="העמוד הקודם">›</button><button class="fb-btn fb-next" aria-label="העמוד הבא">‹</button></div>
<div class="fb-bar"><span class="fb-count"></span><span class="fb-dots"></span><button class="fb-snd fb-act" type="button" aria-label="צליל דפדוף"></button><button class="fb-act fb-full" type="button">מסך מלא</button></div>`);
    const stage = box.querySelector('.fb-stage'), first = box.querySelector('.fb-page');
    const count = box.querySelector('.fb-count'), dots = box.querySelector('.fb-dots');
    const prev = box.querySelector('.fb-prev'), next = box.querySelector('.fb-next');
    dots.innerHTML = srcs.map((_, i) => `<button type="button" aria-label="עמוד ${i + 1}"></button>`).join('');
    const mk = (i) => { const im = document.createElement('img'); im.className = 'fb-page'; im.src = srcs[i].src; im.alt = srcs[i].alt || `עמוד ${i + 1}`; im.draggable = false; return im; };
    first.replaceWith(mk(0));
    function ui() {
      count.textContent = `עמוד ${cur + 1} מתוך ${srcs.length}`;
      prev.disabled = cur === 0; next.disabled = cur === srcs.length - 1;
      [...dots.children].forEach((d, i) => d.classList.toggle('on', i === cur));
      [cur + 1, cur - 1].forEach((i) => { if (srcs[i]) new Image().src = srcs[i].src; });
    }
    function go(to) {
      if (busy || to === cur || to < 0 || to >= srcs.length) return;
      busy = true; turnSound();
      const old = stage.querySelector('.fb-page'), nw = mk(to);
      const fwd = to > cur;
      cur = to; ui();
      if (fwd) { stage.insertBefore(nw, old); old.classList.add('fb-out'); }
      else { nw.classList.add('fb-in'); stage.appendChild(nw); }
      setTimeout(() => { (fwd ? old : old).remove(); nw.classList.remove('fb-in'); busy = false; }, 600);
    }
    next.onclick = () => go(cur + 1); prev.onclick = () => go(cur - 1);
    [...dots.children].forEach((d, i) => { d.onclick = () => go(i); });
    stage.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { go(cur + 1); e.preventDefault(); } else if (e.key === 'ArrowRight') { go(cur - 1); e.preventDefault(); } });
    let x0 = null;
    stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    stage.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); });
    const snd = box.querySelector('.fb-snd');
    const sndUi = () => { snd.textContent = soundOn ? '🔊 צליל' : '🔇 צליל'; snd.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); };
    snd.onclick = () => { soundOn = !soundOn; try { localStorage.setItem('fbSound', soundOn ? 'on' : 'off'); } catch (e) {} document.querySelectorAll('.fb-snd').forEach((b) => { b.textContent = soundOn ? '🔊 צליל' : '🔇 צליל'; }); if (soundOn) turnSound(); };
    sndUi();
    const fs = box.querySelector('.fb-full');
    fs.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (box.requestFullscreen) box.requestFullscreen(); else window.open(srcs[cur].src, '_blank'); };
    box.classList.add('fb-ready'); ui();
  }
  const run = () => document.querySelectorAll('.flipbook').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
