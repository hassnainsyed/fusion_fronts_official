import { useRef, type PointerEvent } from 'react';

/** The name in giant letters. Those nearest the mouse widen, the rest give way. */
const Wordmark = () => {
  const ref = useRef<HTMLDivElement>(null);
  const letters = () => Array.from(ref.current?.children ?? []) as HTMLElement[];

  const spread = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    for (const el of letters()) {
      const r = el.getBoundingClientRect();
      const near = Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.22));
      el.style.fontStretch = `${70 + near * 55}%`;
    }
  };
  const settle = () => letters().forEach((el) => { el.style.fontStretch = ''; });

  return (
    <div ref={ref} aria-hidden onPointerMove={spread} onPointerLeave={settle} className="ff-wordmark">
      {'FusionFronts'.split('').map((c, i) => <span key={i}>{c}</span>)}
    </div>
  );
};

export default Wordmark;
