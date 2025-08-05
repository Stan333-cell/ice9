import React from 'react';
import { Award, Users, Clock } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

const About = () => {
  return (
    <section id="about" className="min-h-screen py-12 sm:py-16 bg-gray-100 flex items-center">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Left Column - Text */}
          <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
            <AnimatedSection animation="fadeUp">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                Despre <span className="text-teal-500">Ice Pro Detailing</span>
              </h2>
            </AnimatedSection>
            
            <AnimatedSection animation="fadeUp" delay={200}>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Cu peste 5 ani de experiență în domeniul auto detailing-ului, Ice Pro Detailing 
                s-a impus ca lider în prestarea serviciilor premium de îngrijire auto în Dolj. 
                Utilizăm doar produse și echipamente de cea mai înaltă calitate pentru a reda 
                strălucirea originală mașinii tale.
              </p>
            </AnimatedSection>
            
            <AnimatedSection animation="fadeUp" delay={300}>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Echipa noastră de specialiști pasionați tratează fiecare vehicul cu atenția 
                și grija pe care o merită, oferind servicii personalizate care depășesc 
                așteptările clientului. De la detailing exterior la protecție cu ceramică, 
                ne asigurăm că mașina ta arată impecabil.
              </p>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection animation="fadeUp" delay={400}>
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8">
                <div className="text-center">
                  <div className="bg-teal-500 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                    <Award className="text-white" size={20} />
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-sm sm:text-base text-gray-600">Mașini tratate</div>
                </div>
                <div className="text-center">
                  <div className="bg-teal-500 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                    <Users className="text-white" size={20} />
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">5+</div>
                  <div className="text-sm sm:text-base text-gray-600">Ani experiență</div>
                </div>
                <div className="text-center">
                  <div className="bg-teal-500 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                    <Clock className="text-white" size={20} />
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">100%</div>
                  <div className="text-sm sm:text-base text-gray-600">Satisfacție</div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeUp" delay={500}>
              <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 sm:px-8 py-3 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-teal-500/30 mt-4 sm:mt-6 w-full sm:w-auto">
                Află mai multe
              </button>
            </AnimatedSection>
          </div>

          {/* Right Column - Image */}
          <div className="relative order-1 lg:order-2">
            <AnimatedSection animation="fadeLeft" delay={300}>
              <img 
                src="images/about.jpg"
                alt="Professional car detailing in progress"
                className="rounded-2xl shadow-2xl w-full h-[250px] sm:h-[300px] lg:h-[450px] object-cover"
              />
              <div className="absolute -bottom-3 -left-3 sm:-bottom-6 sm:-left-6 bg-teal-500 text-white p-3 sm:p-6 rounded-2xl shadow-2xl">
                <div className="text-lg sm:text-2xl font-bold">Calitate</div>
                <div className="text-sm sm:text-base opacity-90">Garantată 100%</div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;