import { useEffect, useRef, useState } from 'react';

// Lightweight scroll-reveal: fades/slides in once visible.
// One shared IntersectionObserver serves every Reveal element.
let observer = null;
const callbacks = new WeakMap();

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          callbacks.get(entry.target)?.();
          observer.unobserve(entry.target);
          callbacks.delete(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
  }
  return observer;
}

export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setVisible(true); return undefined; }
    callbacks.set(el, () => setVisible(true));
    const io = getObserver();
    io.observe(el);
    // Safety: never leave in-viewport content hidden if the observer misses.
    const fallback = setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) setVisible(true);
    }, 1500);
    return () => { io.unobserve(el); callbacks.delete(el); clearTimeout(fallback); };
  }, []);
  return [ref, visible];
}
