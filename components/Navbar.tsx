import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { BookHeart, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Approximate navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled || isMobileMenuOpen ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={scrollToTop}>
          <div className="bg-primary/20 p-2 rounded-xl">
             <BookHeart className="w-6 h-6 text-primary" />
          </div>
          <span className="text-xl font-bold text-dark tracking-tight">ChatJournal</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="text-gray-500 hover:text-primary transition-colors font-medium">How it works</a>
          <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="text-gray-500 hover:text-primary transition-colors font-medium">Features</a>
          <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="text-gray-500 hover:text-primary transition-colors font-medium">Pricing</a>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
            <span className="hidden md:block text-sm text-gray-400 font-medium cursor-pointer hover:text-primary transition-colors">Log in</span>
            <Button 
              className="hidden md:inline-flex !px-5 !py-2 !text-sm"
              onClick={(e) => scrollToSection(e, 'pricing')}
            >
              Get Started
            </Button>
            
            {/* Mobile Toggle */}
            <button 
              className="md:hidden text-gray-500 hover:text-primary transition-colors p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg transition-all duration-300 ease-in-out origin-top overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
          <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="text-lg font-medium text-gray-600 hover:text-primary transition-colors py-2 border-b border-gray-50">How it works</a>
          <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="text-lg font-medium text-gray-600 hover:text-primary transition-colors py-2 border-b border-gray-50">Features</a>
          <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="text-lg font-medium text-gray-600 hover:text-primary transition-colors py-2 border-b border-gray-50">Pricing</a>
          <div className="pt-4 flex flex-col gap-3">
             <span className="text-center font-medium text-gray-500 py-2 cursor-pointer hover:text-primary">Log in</span>
             <Button fullWidth onClick={(e) => scrollToSection(e, 'pricing')} className="!py-3">Get Started</Button>
          </div>
        </div>
      </div>
    </nav>
  );
};