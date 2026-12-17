import { useRef } from 'react';

const links = [
  ['Services', '/#services'],
  ['AI ideas', '/#industries'],
  ['Work', '/#portfolio'],
  ['Team', '/#team'],
  ['About', '/#about'],
  ['Contact', '/#contact'],
  ['Privacy Policy', '/privacy'],
  ['Terms and Conditions', '/terms'],
];

const Footer = () => {
  const word = useRef<HTMLDivElement>(null);

  // Letters nearest the pointer widen, the rest give way
  const spread = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !word.current) return;
    for (const el of word.current.children as HTMLCollectionOf<HTMLElement>) {
      const r = el.getBoundingClientRect();
      const near = Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.22));
      el.style.fontStretch = `${70 + near * 55}%`;
    }
  };
  const settle = () => {
    for (const el of (word.current?.children ?? []) as HTMLCollectionOf<HTMLElement>) el.style.fontStretch = '';
  };

  return (
    <footer className="ff-footer">
      <div className="ff-wrap">
        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
          {links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
        <div ref={word} aria-hidden onPointerMove={spread} onPointerLeave={settle} className="ff-wordmark">
          {'FusionFronts'.split('').map((c, i) => <span key={i}>{c}</span>)}
        </div>
        <p suppressHydrationWarning>© {new Date().getFullYear()} FusionFronts. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
