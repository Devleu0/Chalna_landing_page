// 내비게이션과 등장 애니메이션.
import { $ } from '../lib/dom.js';

export function initNav() {
  const nav = $('#nav');
  const toggle = $('#nav-toggle');
  const setOpen = (open) => {
    nav.classList.toggle('nav--open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  const onScroll = () => nav.classList.toggle('nav--solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('nav--open')));
  $('#nav-menu').addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
}

export function initReveal() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((n) => io.observe(n));
}
