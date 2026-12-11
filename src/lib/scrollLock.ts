/**
 * Zaključavanje skrola pozadine (meni, lightbox).
 * `overflow: hidden` na <html> ne radi pouzdano u iOS Safari-ju,
 * pa se body fiksira i posle vraća na istu poziciju.
 */
let locks = 0;
let savedY = 0;

export function lockScroll() {
  if (typeof document === "undefined") return;
  if (locks++ > 0) return;
  savedY = window.scrollY;
  const b = document.body.style;
  b.position = "fixed";
  b.top = `-${savedY}px`;
  b.left = "0";
  b.right = "0";
  b.width = "100%";
  b.overflow = "hidden";
}

export function unlockScroll() {
  if (typeof document === "undefined" || locks === 0) return;
  if (--locks > 0) return;
  const b = document.body.style;
  b.position = b.top = b.left = b.right = b.width = b.overflow = "";
  const html = document.documentElement;
  const prev = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, savedY);
  html.style.scrollBehavior = prev;
}
