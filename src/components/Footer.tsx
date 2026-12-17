import { ArrowUp } from 'lucide-react';
import { Button } from './ui/button';
import Wordmark from './Wordmark';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border overflow-hidden">
      <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <span className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                FusionFronts
              </span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed max-w-md">
              Your creative and AI-powered development partner. We blend intelligent design with cutting-edge 
              AI-driven development to deliver high-impact digital solutions for clients worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/#home"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#services"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/#industries"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  AI Ideas
                </a>
              </li>
              <li>
                <a
                  href="/#portfolio"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="/#team"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>AI & Automation Solutions</li>
              <li>Graphic Design</li>
              <li>Frontend Development</li>
              <li>UI/UX Design</li>
              <li>Web Development</li>
              <li>Mobile-First Design</li>
              <li>Design-to-Code</li>
            </ul>
          </div>
        </div>

        <Wordmark />

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-foreground text-sm mb-4 md:mb-0">
            © {currentYear} FusionFronts. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6">
            <a
              href="/privacy"
              className="text-muted-foreground hover:text-primary text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="text-muted-foreground hover:text-primary text-sm transition-colors"
            >
              Terms and Conditions
            </a>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2"
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
