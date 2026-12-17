import { useRef } from 'react';
import { useScrub } from '@/motion/useScrub';
import { BLUE, RED } from './LogoMark';

const DEPTH = 20;

/** One half of the logo, stacked in depth so it reads as a solid block. */
const Slab = ({ d, name }: { d: string; name: 'red' | 'blue' }) => (
  <div className={`ff-slab ff-slab-${name}`}>
    {Array.from({ length: DEPTH }, (_, i) => (
      <svg key={i} viewBox="0 0 336 564" style={{ transform: `translateZ(${i * 4.7}px)` }}>
        <path d={d} className={i === DEPTH - 1 ? 'ff-face' : 'ff-side'} />
      </svg>
    ))}
  </div>
);

const Logo3D = () => {
  const ref = useRef<HTMLDivElement>(null);
  // On small screens the logo sits below the text: it starts apart and is locked once fully in view
  useScrub(ref, (p, el) => el.style.setProperty('--apart', (1 - p).toFixed(4)), (r, vh) => (vh - r.top) / r.height);
  return (
    <div ref={ref} className="ff-stage" aria-hidden>
      <div className="ff-mark">
        <Slab d={RED} name="red" />
        <Slab d={BLUE} name="blue" />
      </div>
    </div>
  );
};

export default Logo3D;
