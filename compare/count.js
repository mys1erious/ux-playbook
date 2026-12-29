// Paste into the browser console at 1440x900, on the first screen.
// Counts only what can be seen: at least half of it is on the screen and not scrolled away.
(() => {
  const shown = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const seen = (e, box) => {
    let { left, top, right, bottom } = box; const area = (right - left) * (bottom - top);
    const cut = (l, t, r, b) => { left = Math.max(left, l); top = Math.max(top, t); right = Math.min(right, r); bottom = Math.min(bottom, b); };
    cut(0, 0, innerWidth, innerHeight);
    for (let p = e; (p = p.parentElement);) {
      const s = getComputedStyle(p); if (s.overflowX === 'visible' && s.overflowY === 'visible') continue;
      const b = p.getBoundingClientRect(); cut(b.left, b.top, b.right, b.bottom);
    }
    return area > 0 && right > left && bottom > top && (right - left) * (bottom - top) >= area / 2;
  };
  const sides = ['Top', 'Right', 'Bottom', 'Left'];
  const boxes = [...document.querySelectorAll('body *')].filter((e) => {
    const b = e.getBoundingClientRect(), s = getComputedStyle(e);
    return b.width >= 36 && b.height >= 22 && shown(e) && seen(e, b) &&
      sides.every((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && !/, 0\)$|transparent/.test(s[`border${k}Color`]));
  });
  let words = 0; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const e = w.currentNode.parentElement; if (e.closest('script, style') || !shown(e)) continue;
    const r = document.createRange(); r.selectNodeContents(w.currentNode);
    if (seen(e, r.getBoundingClientRect())) words += w.currentNode.textContent.split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
  }
  console.log({ words, boxes: boxes.length });
  return boxes;
})();
