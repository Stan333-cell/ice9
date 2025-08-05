import React from 'react';
import { Phone } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

const CallToAction = () => {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-gray-900 flex items-center overflow-hidden">
      {/* Floating Orbs Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-cyan-400/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-1/4 right-20 w-24 h-24 bg-cyan-300/8 rounded-full blur-lg animate-bounce" style={{ animationDelay: '1s', animationDuration: '3s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-cyan-500/6 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-cyan-400/12 rounded-full blur-xl animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4s' }}></div>
        <div className="absolute bottom-10 right-10 w-36 h-36 bg-cyan-300/7 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-20 right-1/3 w-20 h-20 bg-cyan-500/9 rounded-full blur-lg animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '5s' }}></div>
        <div className="absolute top-1/3 left-16 w-16 h-16 bg-cyan-400/8 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2.5s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-22 h-22 bg-cyan-300/6 rounded-full blur-xl animate-bounce" style={{ animationDelay: '4s', animationDuration: '6s' }}></div>
        <div className="absolute top-16 left-1/3 w-18 h-18 bg-cyan-500/7 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1.8s' }}></div>
        <div className="absolute bottom-16 left-20 w-26 h-26 bg-cyan-400/9 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '3.2s', animationDuration: '4.5s' }}></div>
        <div className="absolute top-2/3 right-16 w-14 h-14 bg-cyan-300/10 rounded-full blur-lg animate-pulse" style={{ animationDelay: '0.8s' }}></div>
        <div className="absolute bottom-1/4 left-1/2 w-30 h-30 bg-cyan-500/5 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '2.8s', animationDuration: '7s' }}></div>
        <div className="absolute top-3/4 left-1/5 w-12 h-12 bg-cyan-400/11 rounded-full blur-lg animate-pulse" style={{ animationDelay: '4.5s' }}></div>
        <div className="absolute top-8 right-1/5 w-24 h-24 bg-cyan-300/7 rounded-full blur-xl animate-bounce" style={{ animationDelay: '1.2s', animationDuration: '5.5s' }}></div>
        <div className="absolute top-5 left-1/2 w-20 h-20 bg-cyan-400/6 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3.5s' }}></div>
        <div className="absolute bottom-5 right-1/3 w-16 h-16 bg-cyan-300/9 rounded-full blur-lg animate-bounce" style={{ animationDelay: '2.2s', animationDuration: '4.8s' }}></div>
        <div className="absolute top-1/5 left-8 w-28 h-28 bg-cyan-500/5 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1.7s' }}></div>
        <div className="absolute bottom-1/5 right-8 w-22 h-22 bg-cyan-400/8 rounded-full blur-xl animate-bounce" style={{ animationDelay: '4.2s', animationDuration: '6.5s' }}></div>
        <div className="absolute top-40 left-3/4 w-18 h-18 bg-cyan-300/7 rounded-full blur-lg animate-pulse" style={{ animationDelay: '0.3s' }}></div>
        <div className="absolute bottom-40 right-3/4 w-24 h-24 bg-cyan-500/6 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '3.8s', animationDuration: '5.2s' }}></div>
        <div className="absolute top-32 right-12 w-14 h-14 bg-cyan-400/10 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2.1s' }}></div>
        <div className="absolute bottom-32 left-12 w-26 h-26 bg-cyan-300/5 rounded-full blur-xl animate-bounce" style={{ animationDelay: '1.4s', animationDuration: '7.2s' }}></div>
        <div className="absolute top-1/6 right-1/6 w-32 h-32 bg-cyan-500/4 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4.8s' }}></div>
        <div className="absolute bottom-1/6 left-1/6 w-20 h-20 bg-cyan-400/7 rounded-full blur-lg animate-bounce" style={{ animationDelay: '0.9s', animationDuration: '4.3s' }}></div>
        <div className="absolute top-24 left-2/3 w-16 h-16 bg-cyan-300/8 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3.1s' }}></div>
        <div className="absolute bottom-24 right-2/3 w-22 h-22 bg-cyan-500/9 rounded-full blur-lg animate-bounce" style={{ animationDelay: '1.9s', animationDuration: '5.8s' }}></div>
        <div className="absolute top-48 left-1/5 w-18 h-18 bg-cyan-400/6 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2.7s' }}></div>
        <div className="absolute bottom-48 right-1/5 w-28 h-28 bg-cyan-300/4 rounded-full blur-xl animate-bounce" style={{ animationDelay: '4.1s', animationDuration: '6.8s' }}></div>
        <div className="absolute top-56 left-3/5 w-24 h-24 bg-cyan-500/8 rounded-full blur-lg animate-pulse" style={{ animationDelay: '0.6s' }}></div>
        <div className="absolute bottom-56 right-3/5 w-14 h-14 bg-cyan-400/11 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '3.4s', animationDuration: '4.7s' }}></div>
        
        {/* Additional orbs for richer background */}
        <div className="absolute top-12 left-1/4 w-20 h-20 bg-cyan-500/6 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2.3s' }}></div>
        <div className="absolute bottom-12 right-1/4 w-18 h-18 bg-cyan-300/8 rounded-full blur-lg animate-bounce" style={{ animationDelay: '1.6s', animationDuration: '5.3s' }}></div>
        <div className="absolute top-28 left-2/5 w-16 h-16 bg-cyan-400/7 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3.7s' }}></div>
        <div className="absolute bottom-28 right-2/5 w-22 h-22 bg-cyan-500/5 rounded-full blur-xl animate-bounce" style={{ animationDelay: '0.7s', animationDuration: '6.1s' }}></div>
        <div className="absolute top-36 left-1/6 w-14 h-14 bg-cyan-300/9 rounded-full blur-lg animate-pulse" style={{ animationDelay: '4.3s' }}></div>
        <div className="absolute bottom-36 right-1/6 w-26 h-26 bg-cyan-400/4 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '2.9s', animationDuration: '4.9s' }}></div>
        <div className="absolute top-44 left-3/4 w-12 h-12 bg-cyan-500/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1.1s' }}></div>
        <div className="absolute bottom-44 right-3/4 w-20 h-20 bg-cyan-300/6 rounded-full blur-lg animate-bounce" style={{ animationDelay: '3.6s', animationDuration: '5.7s' }}></div>
        <div className="absolute top-52 left-1/8 w-18 h-18 bg-cyan-400/8 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        <div className="absolute bottom-52 right-1/8 w-24 h-24 bg-cyan-500/7 rounded-full blur-xl animate-bounce" style={{ animationDelay: '4.6s', animationDuration: '6.3s' }}></div>
        <div className="absolute top-60 left-7/8 w-16 h-16 bg-cyan-300/5 rounded-full blur-lg animate-pulse" style={{ animationDelay: '2.4s' }}></div>
        <div className="absolute bottom-60 right-7/8 w-14 h-14 bg-cyan-400/9 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '1.8s', animationDuration: '7.1s' }}></div>
        
        {/* Very subtle orbs in the text area - extremely low opacity and heavy blur */}
        <div className="absolute top-1/3 left-1/3 w-32 h-32 bg-cyan-400/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '5.2s', animationDuration: '8s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-cyan-300/2 rounded-full blur-3xl animate-bounce" style={{ animationDelay: '3.8s', animationDuration: '9s' }}></div>
        <div className="absolute top-2/3 right-1/3 w-28 h-28 bg-cyan-500/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s', animationDuration: '7.5s' }}></div>
        <div className="absolute top-1/4 left-2/3 w-24 h-24 bg-cyan-400/2 rounded-full blur-3xl animate-bounce" style={{ animationDelay: '4.1s', animationDuration: '8.5s' }}></div>
        <div className="absolute top-3/4 right-2/3 w-36 h-36 bg-cyan-300/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2.7s', animationDuration: '6.8s' }}></div>
        <div className="absolute top-1/6 left-1/2 w-20 h-20 bg-cyan-500/2 rounded-full blur-3xl animate-bounce" style={{ animationDelay: '0.9s', animationDuration: '10s' }}></div>
        <div className="absolute top-5/6 right-1/2 w-30 h-30 bg-cyan-400/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3.3s', animationDuration: '7.8s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
        <AnimatedSection animation="fadeUp">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2">
            Gata să redai <span className="text-teal-400">strălucirea</span> mașinii tale?
          </h2>
        </AnimatedSection>
        
        <AnimatedSection animation="fadeUp" delay={200}>
          <p className="text-base sm:text-lg lg:text-xl text-gray-200 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
            Contactează-ne astăzi și beneficiază de servicii profesionale de auto detailing 
            care vor face mașina ta să arate ca nouă.
          </p>
        </AnimatedSection>
        
        <AnimatedSection animation="fadeUp" delay={400}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 sm:mb-8 px-4">
            <button className="bg-teal-500 text-white hover:bg-teal-600 px-6 sm:px-8 py-3 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-2xl flex items-center justify-center space-x-3 w-full sm:w-auto sm:min-w-[200px]">
              <Phone size={20} />
              <span>Rezervă Acum</span>
            </button>
            <button className="border-3 border-white text-white hover:bg-white hover:text-gray-900 px-6 sm:px-8 py-3 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 w-full sm:w-auto sm:min-w-[200px]">
              Vezi Prețurile
            </button>
          </div>
        </AnimatedSection>

        {/* Professional Stats */}
        <AnimatedSection animation="fadeUp" delay={600}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto px-4">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-teal-400 mb-1">500+</div>
              <div className="text-sm sm:text-base text-gray-300">Vehicule Tratate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-teal-400 mb-1">5+</div>
              <div className="text-sm sm:text-base text-gray-300">Ani Experiență</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-teal-400 mb-1">100%</div>
              <div className="text-sm sm:text-base text-gray-300">Satisfacție Garantată</div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CallToAction;