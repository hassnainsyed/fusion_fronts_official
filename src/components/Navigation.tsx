import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

const links = [
  ['Home', '/#home'],
  ['Services', '/#services'],
  ['AI Ideas', '/#industries'],
  ['Portfolio', '/#portfolio'],
  ['Team', '/#team'],
  ['About', '/#about'],
  ['Contact', '/#contact'],
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav aria-label="Main" className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="/#home" onClick={close} className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            FusionFronts
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-foreground hover:text-primary transition-colors">
                {label}
              </a>
            ))}
            <Button variant="hero" size="sm" asChild>
              <a href="/#contact">Get Started</a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-border px-2 pt-2 pb-4 space-y-1">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={close}
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary transition-colors"
              >
                {label}
              </a>
            ))}
            <Button variant="hero" className="w-full mt-2" asChild>
              <a href="/#contact" onClick={close}>Get Started</a>
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
