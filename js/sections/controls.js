// PC / VR 조작표 전환.
import { $, el } from '../lib/dom.js';
import { controls } from '../data/content.js';

export function initControls() {
  const box = $('#control-switch');
  const table = $('#control-table');

  function show(key) {
    [...box.children].forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.key === key)));
    table.replaceChildren(el('tbody', {}, controls[key].rows.map(([action, input]) =>
      el('tr', {}, el('th', { scope: 'row' }, action), el('td', {}, input)))));
  }

  box.append(...Object.entries(controls).map(([key, v]) =>
    el('button', { type: 'button', 'data-key': key, onclick: () => show(key) }, v.label)));
  show('pc');
}
