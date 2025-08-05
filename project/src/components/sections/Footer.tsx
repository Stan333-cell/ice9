import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Clock } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <AnimatedSection animation="fadeUp">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {/* Company Info */}
            <div className="space-y-3 sm:space-y-4 sm:col-span-2 lg:col-span-1">
              <div className="text-xl sm:text-2xl font-bold">
                ICE PRO <span className="text-teal-400">DETAILING</span>
              </div>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                Servicii profesionale de auto detailing în Dolj. 
                Redăm strălucirea originală mașinii tale cu pasiune și profesionalism.
              </p>
              <div className="flex space-x-3 sm:space-x-4">
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-teal-400">Navigare</h3>
              <nav className="space-y-1 sm:space-y-2">
                <button 
                  onClick={() => scrollToSection('about')}
                  className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
                >
                  Despre Noi
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
                >
                  Servicii
                </button>
                <button 
                  onClick={() => scrollToSection('gallery')}
                  className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
                >
                  Galerie
                </button>
                <button 
                  onClick={() => scrollToSection('testimonials')}
                  className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
                >
                  Testimoniale
                </button>
                <button 
                  onClick={() => scrollToSection('faq')}
                  className="block text-gray-300 hover:text-white transition-colors text-sm sm:text-base"
                >
                  FAQ
                </button>
              </nav>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-teal-400">Servicii</h3>
              <div className="space-y-1 sm:space-y-2 text-gray-300">
                <div className="text-sm sm:text-base">Exterior Detailing</div>
                <div className="text-sm sm:text-base">Interior Detailing</div>
                <div className="text-sm sm:text-base">Protecție Ceramică</div>
                <div className="text-sm sm:text-base">Paint Correction</div>
                <div className="text-sm sm:text-base">Servicii Mobile</div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-teal-400">Contact</h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Phone size={16} className="text-teal-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm sm:text-base">+40 721 234 567</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Mail size={16} className="text-teal-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm sm:text-base break-all">contact@iceprodetailing.ro</span>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <MapPin size={16} className="text-teal-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm sm:text-base">Dolj, România</span>
                </div>
                <div className="flex items-start space-x-2 sm:space-x-3">
                  <Clock size={16} className="text-teal-400 mt-0.5 flex-shrink-0" />
                  <div className="text-gray-300 text-sm sm:text-base">
                    <div>Lun-Vin: 08:00 - 19:00</div>
                    <div>Sâm: 09:00 - 17:00</div>
                    <div>Dum: Închis</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Bottom Bar */}
        <AnimatedSection animation="fadeUp" delay={200}>
          <div className="border-t border-gray-800 mt-6 sm:mt-8 lg:mt-10 pt-4 sm:pt-6 lg:pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 text-sm sm:text-base mb-4 md:mb-0 text-center md:text-left">
                © 2024 Ice Pro Detailing. Toate drepturile rezervate.
              </div>
              <div className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-4 lg:space-x-6 text-xs sm:text-sm text-gray-400 text-center">
                <a href="#" className="hover:text-white transition-colors">
                  Politica de Confidențialitate
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Termeni și Condiții
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  GDPR
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
};

export default Footer;