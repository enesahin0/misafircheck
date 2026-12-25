// Ortak menü: simge düğmesi, M ya da Esc ile açılır. Sahneye dokununca ve pedala basınca kapanır.
{
  const $ = i => document.getElementById(i), m = $('menu'), d = $('menuAc'), cv = $('c');
  const ac = v => { m.hidden = !v; d.setAttribute('aria-expanded', v); d.setAttribute('aria-pressed', v); if (v) m.scrollTop = 0; };
  window.menuAc = ac; d.onclick = () => { ac(m.hidden); if (m.hidden) cv.focus(); }; ac(false);
  addEventListener('pointerdown', e => { if (!m.hidden && !e.target.closest('#menu,#simge')) ac(false); });
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.repeat) return; if (e.code === 'KeyM' || e.code === 'Escape' && !m.hidden) { ac(m.hidden); (m.hidden ? cv : m.querySelector('button')).focus(); } });
  addEventListener('contextmenu', e => { if (e.target.closest('#pedal')) e.preventDefault(); });
}
