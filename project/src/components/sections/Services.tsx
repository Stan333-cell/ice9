import React from 'react';
import { Car, Droplets, Shield, Sparkles } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { useStaggeredAnimation } from '../../hooks/useScrollAnimation';

const Services = () => {
  const services = [
    {
      icon: <Car size={40} />,
      title: "Exterior Detailing",
      description: "Spălare completă, ceruire și polish pentru o strălucire perfectă.",
      features: ["Spălare cu spumă", "Polish profesional", "Ceruire protectoare"],
      startingPrice: "150"
    },
    {
      icon: <Droplets size={40} />,
      title: "Interior Detailing", 
      description: "Curățare profundă a habitaclului pentru un interior impecabil.",
      features: ["Aspirare detaliată", "Curățare tapițerie", "Tratament piele"],
      startingPrice: "120"
    },
    {
      icon: <Shield size={40} />,
      title: "Protecție Ceramică",
      description: "Aplicare coating ceramic pentru protecție de lungă durată.",
      features: ["Durabilitate 2-5 ani", "Rezistență la zgârieturi", "Hidrofobic"],
      startingPrice: "800"
    },
    {
      icon: <Sparkles size={40} />,
      title: "Paint Correction",
      description: "Eliminarea defectelor din vopsea și restaurarea strălucii originale.",
      features: ["Eliminare zgârieturi", "Polisare în trepte", "Rezultat showroom"],
      startingPrice: "400"
    }
  ];

  const { containerRef, visibleItems } = useStaggeredAnimation(services.length, 150);

  return (
    <section id="services" className="min-h-screen py-12 sm:py-16 bg-gray-900 flex items-center">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <AnimatedSection animation="fadeUp">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Serviciile <span className="text-teal-400">Noastre</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection animation="fadeUp" delay={200}>
            <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
              Oferim o gamă completă de servicii profesionale de auto detailing, 
              adaptate nevoilor specifice ale fiecărui vehicul.
            </p>
          </AnimatedSection>
        </div>

        <div ref={containerRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto mb-8 sm:mb-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`bg-gray-800 rounded-2xl p-4 sm:p-6 hover:bg-gray-750 transition-all duration-700 hover:scale-105 group h-full ${
                visibleItems.has(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="text-teal-400 mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 flex justify-center sm:justify-start">
                {service.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 text-center sm:text-left">{service.title}</h3>
              <p className="text-gray-300 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base text-center sm:text-left">{service.description}</p>
              
              <ul className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-gray-400 flex items-center justify-center sm:justify-start">
                    <div className="w-2 h-2 bg-teal-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* Pricing */}
              <div className="mb-3 sm:mb-4 pt-3 sm:pt-4 border-t border-gray-700">
                <div className="text-center">
                  <span className="text-gray-400 text-xs sm:text-sm">Începând de la</span>
                  <div className="text-xl sm:text-2xl font-bold text-teal-400">
                    {service.startingPrice} <span className="text-base sm:text-lg text-gray-300">RON</span>
                  </div>
                </div>
              </div>
              
              <button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-2 sm:py-3 px-4 rounded-xl font-bold text-sm sm:text-base transition-colors duration-300">
                Vezi Detalii
              </button>
            </div>
          ))}
        </div>
        
        {/* Pricing CTA */}
        <div className="text-center">
          <AnimatedSection animation="fadeUp" delay={600}>
            <p className="text-gray-300 mb-4 text-base sm:text-lg px-4">
              Vrei să vezi toate pachetele și prețurile complete?
            </p>
            <button className="bg-white text-gray-900 hover:bg-gray-100 px-6 sm:px-8 py-3 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-xl w-full sm:w-auto max-w-xs mx-auto">
              Vezi Toate Pachetele
            </button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Services;