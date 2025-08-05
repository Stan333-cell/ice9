import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
  {/* Video Background */}
  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
    <video
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full object-cover opacity-30"
    >
      <source src="/videos/hero.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  </div>
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 max-w-6xl mx-auto py-20">
        <AnimatedSection animation="fadeUp" delay={200}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 tracking-tight leading-none">
            Mașina Ta Merită să <span className="text-teal-400">Strălucească</span>
          </h1>
        </AnimatedSection>
        
        <AnimatedSection animation="fadeUp" delay={400}>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 sm:mb-12 lg:mb-16 font-medium max-w-4xl mx-auto leading-relaxed px-2">
            Transformăm fiecare vehicul într-o capodoperă. Pasiunea noastră pentru perfecțiune 
            îți va reda încrederea în frumusețea mașinii tale.
          </p>
        </AnimatedSection>
        
        {/* CTA Buttons */}
        <AnimatedSection animation="fadeUp" delay={600}>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
            <button 
              onClick={() => scrollToSection('services')}
              className="bg-teal-500 hover:bg-teal-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-teal-500/30 w-full sm:w-auto sm:min-w-[200px]"
            >
              Ofertă Gratuită
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="border-3 border-white text-white hover:bg-white hover:text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 w-full sm:w-auto sm:min-w-[200px]"
            >
              Serviciile Noastre
            </button>
          </div>
        </AnimatedSection>
      </div>

      {/* Scroll Indicator */}
      <AnimatedSection animation="fadeIn" delay={800}>
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center">
            <div className="w-1.5 h-4 bg-white rounded-full mt-3 animate-pulse"></div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
};

export default Hero;