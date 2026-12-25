// 데이터 → 정적 섹션 렌더링.
import { el, mount, imgSrc } from '../lib/dom.js';
import * as c from '../data/content.js';

export function renderStatic() {
  mount('#flow', c.flow.map((s) =>
    el('li', { class: 'reveal' }, el('strong', {}, s.title), el('span', {}, s.body))));

  mount('#rules', c.rules.map((r) =>
    el('article', { class: 'card reveal' },
      el('span', { class: 'card__mark', 'aria-hidden': 'true' }, r.mark),
      el('h3', {}, r.title), el('p', {}, r.body))));

  mount('#stages', c.stages.map((s) =>
    el('article', { class: 'card card--media reveal' },
      el('img', { src: imgSrc(s.img), alt: s.title, loading: 'lazy' }),
      el('div', { class: 'card__body' }, el('h3', {}, s.title), el('p', {}, s.body)))));

  mount('#enemies', c.enemies.map((e) => el('li', {}, el('strong', {}, e.name), el('span', {}, e.body))));
  mount('#spec', c.spec.map(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]));
  mount('#credit-list', c.credits.map(([kind, who, license]) =>
    el('li', {}, el('strong', {}, kind), el('span', {}, who), el('em', {}, license))));
}
