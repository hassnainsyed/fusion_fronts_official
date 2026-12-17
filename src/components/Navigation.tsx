import { useEffect, useState } from 'react';
import LogoMark from './LogoMark';

const links = [
  ['Services', 'services'],
  ['AI ideas', 'industries'],
  ['Work', 'portfolio'],
  ['Team', 'team'],
  ['About', 'about'],
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 200);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="ff-nav" data-hidden={hidden && !open} data-open={open}>
      <nav aria-label="Main">
        <div className="ff-nav-bar">
          <a href="/#home" onClick={close} className="ff-chip ff-nav-logo">
            <LogoMark className="h-7 w-auto" />
            FusionFronts
          </a>
          <div className="ff-chip ff-nav-links">
            {links.map(([label, id]) => <a key={id} href={`/#${id}`} className="ff-nav-link">{label}</a>)}
            <a href="/#contact" className="ff-nav-cta">Contact</a>
          </div>
          <button type="button" className="ff-chip ff-nav-toggle" aria-expanded={open} aria-controls="ff-menu" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        <div id="ff-menu" className="ff-menu" hidden={!open}>
          {[...links, ['Contact', 'contact']].map(([label, id]) => (
            <a key={id} href={`/#${id}`} onClick={close}>{label}</a>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
