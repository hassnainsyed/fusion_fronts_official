import { useState } from "react";
import { ArrowUp } from 'lucide-react';
import { Button } from './ui/button';
import LegalModal from "./ui/legal-modal";

const Footer = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalContent, setModalContent] = useState("");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModal = (type: "privacy" | "terms") => {
    if (type === "privacy") {
      setModalTitle("Privacy Policy");
      setModalContent(`This is our privacy policy.\n\nWe respect your data and do not share it with third parties.`);
    } else {
      setModalTitle("Terms of Service");
      setModalContent(`These are our terms of service.\n\nBy using our services, you agree to comply with all applicable laws.`);
    }
    setModalOpen(true);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border">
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
                  href="#home"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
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

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-foreground text-sm mb-4 md:mb-0">
            © {currentYear} FusionFronts. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6">
            <button
              className="text-muted-foreground hover:text-primary text-sm transition-colors"
              onClick={() => openModal("privacy")}
            >
              Privacy Policy
            </button>
            <button
              className="text-muted-foreground hover:text-primary text-sm transition-colors"
              onClick={() => openModal("terms")}
            >
              Terms of Service
            </button>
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

      {/* Legal Modal */}
      <LegalModal
        open={modalOpen}
        title={modalTitle}
        content={modalContent}
        onClose={() => setModalOpen(false)}
      />
    </footer>
  );
};

export default Footer;
