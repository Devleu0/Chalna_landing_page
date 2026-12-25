// 진입점: 모듈 조립만 담당한다.
import { renderStatic } from './sections/render.js';
import { initPlayer, initCompare, initGallery } from './sections/media.js';
import { initControls } from './sections/controls.js';
import { initNav, initReveal } from './sections/ui.js';

renderStatic();
initPlayer();
initCompare();
initGallery();
initControls();
initNav();
initReveal(); // 렌더링이 끝난 뒤 마지막에 호출
