import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { useStaggeredAnimation } from '../../hooks/useScrollAnimation';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Cât durează un serviciu complet de auto detailing?",
      answer: "Durata depinde de tipul serviciului ales. Un exterior detailing durează între 3-5 ore, în timp ce un serviciu complet (exterior + interior + protecție) poate dura între 8-12 ore. Pentru servicii complexe precum paint correction, durata poate fi de 1-2 zile."
    },
    {
      question: "Ce produse folosiți pentru auto detailing?",
      answer: "Utilizăm exclusiv produse profesionale de cea mai înaltă calitate de la branduri recunoscute precum Chemical Guys, Meguiar's, Gyeon și Gtechniq. Toate produsele sunt sigure pentru vopsea și nu afectează garanția vehiculului."
    },
    {
      question: "Cât durează protecția ceramică aplicată?",
      answer: "Protecția ceramică aplicată de echipa noastră durează între 2-5 ani, în funcție de tipul de coating ales și condițiile de utilizare. Oferim garanție pentru toate aplicările de protecție ceramică."
    },
    {
      question: "Lucrați și în timpul iernii?",
      answer: "Da, lucrăm pe tot parcursul anului. Avem un spațiu interior încălzit unde putem lucra în condiții optime chiar și în timpul iernii. Temperaturile scăzute nu afectează calitatea serviciilor noastre."
    },
    {
      question: "Oferiți servicii la domiciliu?",
      answer: "Da, oferim servicii mobile pentru anumite tipuri de tratamente. Pentru servicii complexe precum paint correction sau aplicarea protecției ceramice, recomandăm să veniți la sediul nostru pentru rezultate optime."
    },
    {
      question: "Care sunt metodele de plată acceptate?",
      answer: "Acceptăm plata în numerar, cu cardul bancar (POS), transfer bancar și plata online. Pentru servicii de valoare mare, oferim și opțiuni de plată în rate prin partenerii noștri."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const { containerRef, visibleItems } = useStaggeredAnimation(faqs.length, 100);

  return (
    <section id="faq" className="min-h-screen py-12 sm:py-16 bg-gray-100">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <AnimatedSection animation="fadeUp">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Întrebări <span className="text-teal-500">Frecvente</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection animation="fadeUp" delay={200}>
            <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed px-4">
              Găsește răspunsuri la cele mai comune întrebări despre serviciile noastre 
              profesionale de auto detailing.
            </p>
          </AnimatedSection>
        </div>

        <div ref={containerRef} className="max-w-4xl mx-auto mb-6 sm:mb-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`mb-3 sm:mb-4 bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl mx-2 sm:mx-0 ${
                visibleItems.has(index) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-4 sm:px-6 py-3 sm:py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-base sm:text-lg font-bold text-gray-900 pr-3 sm:pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={18}
                  className={`text-teal-500 transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? 'max-h-[300px] opacity-100'
                    : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <div className="px-4 sm:px-6 pb-3 sm:pb-4">
                  <div className="h-px bg-gray-200 mb-3 sm:mb-4"></div>
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <AnimatedSection animation="fadeUp" delay={600}>
            <p className="text-base sm:text-lg text-gray-700 mb-4">
              Nu ai găsit răspunsul la întrebarea ta?
            </p>
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 sm:px-8 py-3 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-teal-500/30 w-full sm:w-auto max-w-xs mx-auto">
              Contactează-ne Direct
            </button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default FAQ;