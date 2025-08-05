import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const beforeAfterImages = [
    {
      id: 1,
      before: "images/before.jpg",
      after: "images/after.jpg",
      title: "Detailing Exterior Complet",
      description: "Transformare completă cu polish și protecție ceramică"
    },
    {
      id: 2,
      before: "https://images.pexels.com/photos/4480474/pexels-photo-4480474.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Paint Correction Premium",
      description: "Eliminarea zgârieturilor și restaurarea strălucii originale"
    },
    {
      id: 3,
      before: "https://images.pexels.com/photos/3964704/pexels-photo-3964704.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/4173624/pexels-photo-4173624.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Interior Deep Clean",
      description: "Curățare profundă și tratament complet interior"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % beforeAfterImages.length);
    setSliderPosition(50);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + beforeAfterImages.length) % beforeAfterImages.length);
    setSliderPosition(50);
  };

  const handleSliderDrag = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const currentImage = beforeAfterImages[currentSlide];

  return (
    <section id="gallery" className="min-h-screen py-12 sm:py-16 bg-white flex items-center">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12">
          <AnimatedSection animation="fadeUp">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Galeria <span className="text-teal-400">Transformărilor</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection animation="fadeUp" delay={200}>
            <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto mb-4 sm:mb-6 leading-relaxed px-4">
              Descoperă diferența remarcabilă pe care o fac serviciile noastre de precizie. 
              Fiecare vehicul spune o poveste de transformare.
            </p>
          </AnimatedSection>
          <AnimatedSection animation="fadeUp" delay={300}>
            <p className="text-sm sm:text-base text-teal-500 font-medium px-4">
              Trage sliderul pentru a dezvălui transformarea uimitoare
            </p>
          </AnimatedSection>
        </div>

        {/* Before/After Slider */}
        <AnimatedSection animation="scaleUp" delay={400}>
          <div className="max-w-4xl mx-auto mb-6 sm:mb-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            {/* Before Image */}
            <div className="relative w-full h-[250px] sm:h-[350px] lg:h-[500px]">
              <img
                src={currentImage.before}
                alt="Before detailing"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-black/70 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full font-bold text-xs sm:text-sm">
                Înainte
              </div>
            </div>

            {/* After Image with Clip Path */}
            <div 
              className="absolute inset-0 w-full h-full"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={currentImage.after}
                alt="After detailing"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-teal-500 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-full font-bold text-xs sm:text-sm">
                După
              </div>
            </div>

            {/* Slider Line */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10 cursor-col-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-teal-500 rounded-full"></div>
              </div>
            </div>

            {/* Interactive Overlay for Dragging */}
            <div 
              className="absolute inset-0 cursor-col-resize"
              onMouseMove={handleSliderDrag}
              onClick={handleSliderDrag}
              onTouchMove={(e) => {
                e.preventDefault();
                const touch = e.touches[0];
                const rect = e.currentTarget.getBoundingClientRect();
                const x = touch.clientX - rect.left;
                const percentage = (x / rect.width) * 100;
                setSliderPosition(Math.max(0, Math.min(100, percentage)));
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                const container = e.currentTarget;
                
                const handleMouseMove = (e: MouseEvent) => {
                  const rect = container.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const percentage = (x / rect.width) * 100;
                  setSliderPosition(Math.max(0, Math.min(100, percentage)));
                };
                
                const handleMouseUp = () => {
                  document.removeEventListener('mousemove', handleMouseMove);
                  document.removeEventListener('mouseup', handleMouseUp);
                };
                
                document.addEventListener('mousemove', handleMouseMove);
                document.addEventListener('mouseup', handleMouseUp);
              }}
            />

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 sm:p-6">
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-1 sm:mb-2">
                {currentImage.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-200">
                {currentImage.description}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-4 sm:mt-6 px-2">
            <button
              onClick={prevSlide}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 p-2 sm:p-3 rounded-full transition-colors duration-300"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-1 sm:space-x-2">
              {beforeAfterImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSlide(index);
                    setSliderPosition(50);
                  }}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors duration-300 ${
                    index === currentSlide ? 'bg-teal-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 p-2 sm:p-3 rounded-full transition-colors duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Slide Counter */}
          <div className="text-center mt-2 sm:mt-4">
            <span className="text-sm sm:text-base text-gray-600">
              {currentSlide + 1} din {beforeAfterImages.length}
            </span>
          </div>
          </div>
        </AnimatedSection>

        {/* Vezi Galeria Button */}
        <AnimatedSection animation="fadeUp" delay={600}>
          <div className="text-center">
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 sm:px-8 py-3 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-teal-500/30 w-full sm:w-auto max-w-xs mx-auto">
              Vezi Galeria
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Gallery;