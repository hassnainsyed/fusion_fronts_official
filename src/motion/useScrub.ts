import { useEffect, type RefObject } from 'react';

type Job = { el: HTMLElement; fn: (p: number) => void; map: (r: DOMRect, vh: number) => number; cur: number };

const jobs = new Set<Job>();
let raf = 0;
let last = 0;

const tick = (now: number) => {
  raf = 0;
  // Same speed on every screen, however many frames it manages
  const ease = 1 - Math.exp(-Math.min(now - last, 100) / 90);
  last = now;
  const vh = window.innerHeight;
  let moving = false;
  // Read everything first, then write, so the browser lays out once per frame
  const next = [...jobs].map((j) => Math.min(1, Math.max(0, j.map(j.el.getBoundingClientRect(), vh))));
  [...jobs].forEach((j, i) => {
    if (Math.abs(next[i] - j.cur) < 0.0005) return;
    const step = (next[i] - j.cur) * ease;
    j.cur = Math.abs(next[i] - j.cur) < 0.002 ? next[i] : j.cur + step;
    j.fn(j.cur);
    moving = true;
  });
  if (moving) wake();
};
const wake = () => {
  if (raf) return;
  if (performance.now() - last > 100) last = performance.now();
  raf = requestAnimationFrame(tick);
};

/** 0 when the element's top enters at the bottom of the screen, 1 once it has fully left at the top. */
export const through = (r: DOMRect, vh: number) => (vh - r.top) / (vh + r.height);
/** 0 at the bottom edge, 1 by the time the element's top is well into view. */
export const entering = (r: DOMRect, vh: number) => (vh - r.top) / (vh * 0.65);
/** 0 while the element's top is at the top of the screen, 1 when it has scrolled out. */
export const leaving = (r: DOMRect) => -r.top / r.height;

/** Ties a value from 0 to 1 to scroll position. Does nothing when the visitor prefers less motion. */
export const useScrub = (
  ref: RefObject<HTMLElement>,
  fn: (p: number, el: HTMLElement) => void,
  map: Job['map'] = through,
) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const job: Job = { el, map, fn: (p) => fn(p, el), cur: Math.min(1, Math.max(0, map(el.getBoundingClientRect(), window.innerHeight))) };
    job.fn(job.cur);
    if (!jobs.size) {
      window.addEventListener('scroll', wake, { passive: true });
      window.addEventListener('resize', wake);
    }
    jobs.add(job);
    return () => {
      jobs.delete(job);
      if (!jobs.size) {
        window.removeEventListener('scroll', wake);
        window.removeEventListener('resize', wake);
      }
    };
    // fn and map are fixed for the life of each section
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
