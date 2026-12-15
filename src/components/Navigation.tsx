import { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Menu, X } from 'lucide-react';
import logoMark from '@/assets/optimized/logo-mark.webp';

const links = [
  ['Services', 'services'],
  ['AI Ideas', 'industries'],
  ['Portfolio', 'portfolio'],
  ['Team', 'team'],
  ['About', 'about'],
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const close = () => setIsOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Highlight whichever section crosses the middle of the screen
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -55% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((s) => io.observe(s));
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-3 md:top-5 z-50 px-3 md:px-6">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-5xl rounded-[1.75rem] border backdrop-blur-xl transition-colors duration-300 ${
          scrolled || isOpen
            ? 'border-foreground/15 bg-background/85 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.8)]'
            : 'border-foreground/10 bg-foreground/5'
        }`}
      >
        <div className="flex items-center justify-between h-14 pl-5 pr-2">
          <a href="/#home" onClick={close} className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <img src={logoMark} alt="" width={64} height={112} className="h-7 w-auto" />
            <span className="text-xl font-bold tracking-tight text-foreground">FusionFronts</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map(([label, id]) => (
              <a
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active === id
                    ? 'bg-foreground/10 text-foreground'
                    : 'text-foreground/70 hover:text-foreground hover:bg-foreground/5'
                }`}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <Button variant="hero" className="hidden sm:inline-flex rounded-full px-5 shadow-none hover:scale-100 hover:brightness-110" asChild>
              <a href="/#contact" onClick={close}>
                Get in Touch
                <ArrowRight aria-hidden />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden rounded-full hover:bg-foreground/10 hover:text-foreground [&_svg]:size-5"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-foreground/10 p-3 animate-fade-in">
            {links.map(([label, id]) => (
              <a
                key={id}
                href={`/#${id}`}
                onClick={close}
                className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  active === id ? 'bg-foreground/10 text-foreground' : 'text-foreground/80 hover:bg-foreground/5'
                }`}
              >
                {label}
              </a>
            ))}
            <Button variant="hero" size="lg" className="sm:hidden w-full mt-2 rounded-xl shadow-none hover:scale-100" asChild>
              <a href="/#contact" onClick={close}>
                Get in Touch
                <ArrowRight aria-hidden />
              </a>
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
