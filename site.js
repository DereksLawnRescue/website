/* Phone menu: the Menu button opens and closes the list of pages. */
(function(){
  const top = document.querySelector('header.top');
  const btn = top && top.querySelector('.menu-btn');
  if (!btn) return;
  const close = () => { top.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => {
    const open = !top.classList.contains('open');
    top.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  top.querySelectorAll('nav.main a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', e => { if (!top.contains(e.target)) close(); });
})();
