// 영상 플레이어, 화면 비교 슬라이더, 갤러리 확대 보기.
import { $, el, mount, imgSrc } from '../lib/dom.js';
import { videos, gallery } from '../data/content.js';

export function initPlayer() {
  const video = $('#player-video');
  const caption = $('#player-caption');
  const tabs = $('#player-tabs');

  function select(index, autoplay) {
    const v = videos[index];
    video.poster = `assets/video/${v.file}.jpg`;
    video.src = `assets/video/${v.file}.mp4`;
    caption.textContent = v.caption;
    [...tabs.children].forEach((b, i) => b.setAttribute('aria-selected', String(i === index)));
    if (autoplay) video.play().catch(() => {});
  }

  mount('#player-tabs', videos.map((v, i) =>
    el('button', { type: 'button', role: 'tab', onclick: () => select(i, true) }, v.title)));
  select(0, false);

  // 화면 밖으로 나가면 정지
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) video.pause(); }).observe(video);
}

export function initCompare() {
  const box = $('#compare');
  const range = $('input', box);
  const update = () => box.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', update);
  update();
}

export function initGallery() {
  const dialog = el('dialog', { class: 'lightbox', 'aria-label': '확대 보기' });
  const image = el('img', { alt: '' });
  dialog.append(image);
  dialog.addEventListener('click', () => dialog.close());
  document.body.append(dialog);

  mount('#gallery-grid', gallery.map((g) =>
    el('button', {
      type: 'button', class: 'shot reveal',
      onclick: () => { image.src = imgSrc(g.img); image.alt = g.caption; dialog.showModal(); },
    },
    el('img', { src: imgSrc(g.img), alt: g.caption, loading: 'lazy' }),
    el('span', {}, g.caption))));
}
