import { useRef } from 'react';
import { entering, useScrub } from '@/motion/useScrub';

/** Section heading whose letters widen as it scrolls into place. */
const StretchHeading = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  useScrub(ref, (p, el) => { el.style.fontStretch = `${62 + p * 56}%`; }, entering);
  return <h2 ref={ref} className={`ff-heading ${className}`}>{children}</h2>;
};

export default StretchHeading;
