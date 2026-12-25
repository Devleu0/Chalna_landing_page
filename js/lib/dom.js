// 작은 DOM 헬퍼.
export const $ = (sel, root = document) => root.querySelector(sel);

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  node.append(...children.flat(Infinity));
  return node;
}

export const mount = (sel, ...nodes) => $(sel).append(...nodes.flat(Infinity));
export const imgSrc = (name) => `assets/img/${name}.jpg`;
