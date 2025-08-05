import React from 'react';
import { Star, Quote } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { useStaggeredAnimation } from '../../hooks/useScrollAnimation';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alexandru Popescu",
      car: "BMW X5",
      rating: 5,
      text: "Servicii excepționale! Mașina arată ca nouă după tratamentul de la Ice Pro Detailing. Echipa este profesionistă și atenția la detalii este impresionantă.",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      id: 2,
      name: "Maria Ionescu",
      car: "Audi A4",
      rating: 5,
      text: "Am fost foarte impresionată de calitatea serviciilor. Paint correction-ul a fost perfect, iar acum mașina strălucește ca în prima zi. Recomand cu încredere!",
      avatar: "https://images.pexels.com/photos/2726111/pexels-photo-2726111.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      id: 3,
      name: "Cristian Mihai",
      car: "Mercedes C-Class",
      rating: 5,
      text: "Protecția ceramică aplicată de echipa Ice Pro a depășit toate așteptările. După 6 luni, mașina încă arată impecabil. Profesionalism de top!",
      avatar: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    },
    {
      id: 4,
      name: "Elena Georgescu",
      car: "Volkswagen Golf",
      rating: 5,
      text: "Serviciu complet și profesionist. Interior detailing-ul a fost fantastic - au reușit să elimine toate petele și mirosurile neplăcute. Mulțumesc!",
      avatar: "https://images.pexels.com/photos/2773977/pexels-photo-2773977.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"
    }
  ];

  const { containerRef, visibleItems } = useStaggeredAnimation(testimonials.length, 150);

  return (
    <section id="testimonials" className="min-h-screen py-12 sm:py-16 bg-gray-900 flex items-center">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <AnimatedSection animation="fadeUp">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ce Spun <span className="text-teal-400">Clienții</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection animation="fadeUp" delay={200}>
            <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
              Mărturiile clienților noștri vorbesc despre calitatea și profesionalismul 
              serviciilor Ice Pro Detailing.
            </p>
          </AnimatedSection>
        </div>

        <div ref={containerRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto mb-6 sm:mb-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`bg-gray-800 rounded-2xl p-4 sm:p-6 hover:bg-gray-750 transition-all duration-700 hover:scale-105 relative h-full ${
                visibleItems.has(testimonial.id - 1) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Quote Icon */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 text-teal-400 opacity-20">
                <Quote size={24} />
              </div>

              {/* Avatar and Info */}
              <div className="flex items-center mb-3 sm:mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover mr-3"
                />
                <div>
                  <h4 className="text-white font-bold text-sm sm:text-base">{testimonial.name}</h4>
                  <p className="text-gray-400 text-xs sm:text-sm">{testimonial.car}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 leading-relaxed italic text-sm sm:text-base">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Google Reviews */}
        <div className="text-center">
          <AnimatedSection animation="fadeUp" delay={600}>
            <div className="inline-flex items-center bg-gray-800 rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-lg hover:shadow-xl hover:bg-gray-750 transition-all duration-300 mx-4">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" 
                alt="Google" 
                className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3"
              />
              <span className="text-white font-medium mr-1 sm:mr-2 text-sm sm:text-base">Google Reviews</span>
              <div className="flex items-center mr-1 sm:mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-white font-bold text-sm sm:text-base">4.9</span>
              <span className="text-gray-300 ml-1 text-xs sm:text-sm">(127 reviews)</span>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;