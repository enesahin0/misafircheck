import { THREE, Stage, Snd, clamp } from './core.js';
const $ = (s) => document.querySelector(s), SHOWS = [
  { id: 'tatli', name: 'Tatlı Tezgâhı', font: 'italic 700 1em "Playfair Display",serif', say: 'Müşterinin istediği gramajı gözünle tut, tek kesişte ayır.' },
  { id: 'balik', name: 'Balık Hikâyesi', font: '400 1.12em "Caveat Brush",cursive', say: 'Hikâye her kulakta büyür. Dede duysun, patron duymasın.' },
  { id: 'hamur', name: 'Son Hamur', font: '800 .96em Grandstander,cursive', say: 'Kurabiyeleri kes, artan hamuru yoğurup yeniden aç.' },
  { id: 'sehir', name: 'Minyatür Şehir', font: '400 .92em Righteous,sans-serif', say: 'Işık yüksekten alçağa akar. Kat ekle, bütün şehri yak.' },
];
const timers = [];
/** One moment of game time: delayed calls first, then the scene. */
function step(dt, t) { for (const q of [...timers]) { q.t -= dt; if (q.t <= 0) { timers.splice(timers.indexOf(q), 1); q.f(); } } v.update(dt, t); }
let stage = null, cur = null, v = null, lv = 0, gen = 0, last = 0, T = 0, raf = 0;
$('#menu').insertAdjacentHTML('beforeend', SHOWS.map((s) => `<button class="p" data-id="${s.id}"><img src="posters/${s.id}.jpg" alt=""><div><b style='font:${s.font.replace('1em', 'clamp(34px,3.4vw,50px)').replace('1.12em', 'clamp(40px,3.9vw,58px)').replace('.96em', 'clamp(34px,3.2vw,48px)').replace('.92em', 'clamp(32px,3.1vw,46px)')}'>${s.name}</b><span>${s.say}</span></div></button>`).join(''));
$('#menu').onclick = (e) => { const b = e.target.closest('.p'); if (b) location.hash = b.dataset.id; };
const button = () => { const a = v?.act?.(), b = $('#act'); b.style.display = a ? '' : 'none'; if (a) { b.textContent = a.t; b.disabled = !a.on; } };
const dots = () => { $('#lv').innerHTML = Array.from({ length: v.levels }, (_, i) => `<button data-l="${i}" aria-current="${i === lv}" aria-label="Bölüm ${i + 1}">${i + 1}</button>`).join(''); };
function load(i) {
  lv = i; timers.length = 0; const my = ++gen, live = (f) => (...a) => { if (my === gen) f(...a); }; $('#end').className = '';
  const show = (ok) => (title, msg) => { $('#et').textContent = title; $('#ep').textContent = msg; ok ? Snd.win() : Snd.bad(); const go = $('#go'); go.textContent = !ok ? 'Tekrar dene' : lv < v.levels - 1 ? 'Sıradaki' : 'Diğer oyunlar'; go.onclick = () => { if (!ok) { $('#end').className = ''; if (v.again) v.again(); else load(lv); } else if (lv < v.levels - 1) load(lv + 1); else location.hash = ''; }; $('#end').className = 'on'; };
  v.load(i, { win: live(show(true)), lose: live(show(false)), goal: live((t) => { $('#goal').textContent = t; }), button: live(button), later: (f, s) => timers.push({ f: live(f), t: s }) }); dots(); button();
}
async function route() {
  const s = SHOWS.find((q) => '#' + q.id === location.hash); cancelAnimationFrame(raf); gen++; v = null; $('#menu').style.display = s ? 'none' : ''; $('#game').className = s ? 'on' : ''; cur = s; if (!s) return;
  $('#wait').textContent = 'Sahne hazırlanıyor…'; $('#wait').className = 'on'; $('#name').textContent = s.name; $('#name').style.font = s.font.replace('1em', '27px').replace('1.12em', '31px').replace('.96em', '26px').replace('.92em', '25px'); $('#et').style.fontFamily = s.font.split('em ')[1]; $('#end').className = '';
  try {
    stage ||= new Stage($('#cv')); const m = await import(`./${s.id}.js`); await document.fonts.ready; if (cur !== s) return; s.view ||= m.default(stage); v = s.view; T = 0; stage.use(v); load(0); window.__s = { stage, step, get v() { return v; }, load }; last = performance.now(); stage.render(0.016, 0); $('#wait').className = ''; raf = requestAnimationFrame(tick);
  } catch (e) { console.error(e); $('#wait').textContent = 'Bu cihazda 3B sahne açılamadı.'; }
}
function tick(n) { raf = requestAnimationFrame(tick); if (!v || window.__hold) return; const raw = (n - last) / 1000; last = n; const dt = clamp(raw, 0, 0.05); T += dt; step(dt, T); stage.render(raw < 0.5 ? raw : 0.016, T); }
new ResizeObserver(() => stage?.size()).observe($('#game'));
const ray = new THREE.Raycaster(), pt = (e) => { const r = $('#cv').getBoundingClientRect(), n = new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(n, v.camera); return { ray, n, on: (y) => ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -y), new THREE.Vector3()) || new THREE.Vector3() }; };
const cv = $('#cv'); cv.onpointerdown = (e) => { if (!v) return; try { cv.setPointerCapture(e.pointerId); } catch { /* synthetic */ } v.down?.(pt(e)); }; cv.onpointermove = (e) => v?.move?.(pt(e), e.pointerType); cv.onpointerup = cv.onpointercancel = (e) => v?.up?.(pt(e));
$('#act').onclick = () => { const a = v.act(); if (a.on) a.f(); }; $('#rs').onclick = () => load(lv); $('#sol').onclick = () => { load(lv); v.solve(); }; $('#back').onclick = () => { location.hash = ''; }; $('#lv').onclick = (e) => { const b = e.target.closest('button'); if (b) load(+b.dataset.l); };
$('#snd').onclick = () => { Snd.on = !Snd.on; $('#snd').textContent = Snd.on ? 'Ses açık' : 'Ses kapalı'; $('#snd').setAttribute('aria-pressed', Snd.on); };
addEventListener('hashchange', route); route();
