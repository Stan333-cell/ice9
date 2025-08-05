import React from 'react';
import { Phone, Search, Sparkles, Smile } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { useStaggeredAnimation } from '../../hooks/useScrollAnimation';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Phone size={48} />,
      title: "Contact sau Rezervare",
      description: "Sună-ne sau completează formularul online pentru a programa o întâlnire la momentul potrivit pentru tine."
    },
    {
      icon: <Search size={48} />,
      title: "Inspectăm Vehiculul",
      description: "Evaluăm starea mașinii tale și îți recomandăm serviciile cele mai potrivite pentru nevoile specifice."
    },
    {
      icon: <Sparkles size={48} />,
      title: "Aplicăm Tratamentul",
      description: "Echipa noastră de specialiști lucrează cu atenție la fiecare detaliu folosind produse premium."
    },
    {
      icon: <Smile size={48} />,
      title: "Pleci Mulțumit",
      description: "Îți predăm mașina transformată și te bucuri de rezultatul excepțional obținut."
    }
  ];

  const { containerRef, visibleItems } = useStaggeredAnimation(steps.length, 200);

  return (
    <section id="how-it-works" className="min-h-screen py-12 sm:py-16 bg-white flex items-center">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <AnimatedSection animation="fadeUp">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Cum <span className="text-teal-500">Funcționează</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection animation="fadeUp" delay={200}>
            <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed px-4">
              Procesul nostru simplu și transparent îți garantează o experiență 
              fără griji și rezultate excepționale.
            </p>
          </AnimatedSection>
        </div>

        <div ref={containerRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto mb-8 sm:mb-12">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={`text-center group px-2 transition-all duration-700 ${
                visibleItems.has(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Step Number */}
              <div className="relative mb-4 sm:mb-6">
                <div className="bg-teal-500 text-white w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:bg-teal-600 transition-colors duration-300">
                  <span className="text-lg sm:text-2xl font-bold">{index + 1}</span>
                </div>
                {/* Connector Line */}
                {index < steps.length - 1 && index % 2 === 0 && (
                  <div className="hidden sm:block lg:hidden absolute top-6 sm:top-8 left-1/2 w-full h-0.5 bg-gray-200 transform translate-x-6 sm:translate-x-8"></div>
                )}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 sm:top-8 left-1/2 w-full h-0.5 bg-gray-200 transform translate-x-6 sm:translate-x-8"></div>
                )}
              </div>

              {/* Icon */}
              <div className="text-teal-500 mb-3 sm:mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center">
                  {React.cloneElement(step.icon, { size: window.innerWidth < 640 ? 32 : 48 })}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{step.title}</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <AnimatedSection animation="fadeUp" delay={800}>
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 sm:px-8 py-3 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-teal-500/30 w-full sm:w-auto max-w-xs mx-auto">
              Începe Acum
            </button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;