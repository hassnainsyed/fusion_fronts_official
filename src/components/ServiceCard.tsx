import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { entering, useScrub } from '@/motion/useScrub';

interface Props {
  icon: ReactNode;
  title: string;
  description: string;
  index: number;
}

/** Slides in along the logo's slant, leans toward the mouse, and fills with colour on hover. */
const ServiceCard = ({ icon, title, description, index }: Props) => {
  const ref = useRef<HTMLLIElement>(null);
  useScrub(ref, (p, el) => el.style.setProperty('--p', p.toFixed(4)), entering);

  const lean = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
    e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
  };
  const rest = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty('--rx');
    e.currentTarget.style.removeProperty('--ry');
  };

  const featured = index === 0;
  const from = [-1, -1, 0.6, 1][featured ? 0 : 1 + ((index - 1) % 3)];

  return (
    <li ref={ref} className={`ff-card-slot ${featured ? 'md:col-span-2 lg:col-span-3' : ''}`} style={{ '--from': from } as CSSProperties}>
      <div>
        <div
          onPointerMove={lean}
          onPointerLeave={rest}
          className={`ff-card rounded-lg border border-border bg-card p-8 flex flex-col items-center text-center gap-4 ${featured ? 'md:flex-row md:text-left md:gap-8 md:p-10' : ''}`}
        >
          <div className="shrink-0">{icon}</div>
          <div>
            <h3 className="text-2xl font-semibold mb-3">{title}</h3>
            <p className={`text-muted-foreground ${featured ? 'md:text-lg max-w-4xl' : 'text-sm'}`}>{description}</p>
          </div>
        </div>
      </div>
    </li>
  );
};

export default ServiceCard;
