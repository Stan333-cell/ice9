import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <button onClick={scrollToTop} className="text-lg sm:text-2xl font-bold text-white hover:text-teal-400 transition-colors">
            ICE PRO <span className="text-teal-400">DETAILING</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-teal-400 transition-colors text-sm xl:text-base">
              Despre Noi
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-teal-400 transition-colors text-sm xl:text-base">
              Servicii
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-300 hover:text-teal-400 transition-colors text-sm xl:text-base">
              Galerie
            </button>
            <button onClick={() => scrollToSection('footer')} className="text-gray-300 hover:text-teal-400 transition-colors text-sm xl:text-base">
              Contact
            </button>
          </nav>

          {/* Programare Button - Desktop */}
          <div className="hidden lg:flex">
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors">
              Programare
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-gray-900/95 backdrop-blur-sm border-t border-gray-800">
            <nav className="py-3 space-y-1">
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-teal-400 hover:bg-gray-800/50 transition-colors">
                Despre Noi
              </button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-teal-400 hover:bg-gray-800/50 transition-colors">
                Servicii
              </button>
              <button onClick={() => scrollToSection('gallery')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-teal-400 hover:bg-gray-800/50 transition-colors">
                Galerie
              </button>
              <button onClick={() => scrollToSection('footer')} className="block w-full text-left px-4 py-3 text-gray-300 hover:text-teal-400 hover:bg-gray-800/50 transition-colors">
                Contact
              </button>
              <div className="px-4 py-3 border-t border-gray-800 mt-2">
                <button className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors w-full">
                  Programare
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;