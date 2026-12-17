import { useRef } from 'react';
import { BLUE, RED } from './LogoMark';
import { leaving, useScrub } from '@/motion/useScrub';

const DEPTH = 26;

/** One half of the logo, stacked in depth so it reads as a solid block. */
const Slab = ({ d, name }: { d: string; name: 'red' | 'blue' }) => (
  <div className={`ff-slab ff-slab-${name}`}>
    {Array.from({ length: DEPTH }, (_, i) => (
      <svg key={i} viewBox="0 0 336 564" style={{ transform: `translateZ(${i * 3.6}px)` }}>
        <path d={d} className={i === DEPTH - 1 ? 'ff-face' : 'ff-side'} />
      </svg>
    ))}
  </div>
);

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  useScrub(ref, (p, el) => el.style.setProperty('--s', p.toFixed(4)), leaving);

  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    e.currentTarget.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };

  return (
    <section id="home" ref={ref} onPointerMove={tilt} className="ff-hero">
      <div className="ff-wrap ff-hero-grid">
        <div>
          <h1 className="ff-hero-title">
            <span>We fuse</span>{' '}
            <span>your ideas</span>{' '}
            <span>with AI</span>
          </h1>
          <p className="ff-lead mt-8 max-w-md">
            Websites, mobile apps and automation, designed and built by one team.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="ff-btn ff-btn-blue">Start a project</a>
            <a href="#portfolio" className="ff-btn ff-btn-line">See our work</a>
          </div>
        </div>
        <div className="ff-stage" aria-hidden>
          <div className="ff-mark">
            <Slab d={RED} name="red" />
            <Slab d={BLUE} name="blue" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
