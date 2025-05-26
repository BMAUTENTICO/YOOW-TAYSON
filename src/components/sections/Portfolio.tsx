import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Portfolio project data
const portfolioItems = [
  {
    id: 1,
    title: "Urban Style",
    category: "Fotografía",
    image: "https://images.pexels.com/photos/2531159/pexels-photo-2531159.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Sesión fotográfica de estilo urbano con influencias contemporáneas."
  },
  {
    id: 2,
    title: "Luz de Neón",
    category: "Videoclip",
    image: "https://images.pexels.com/photos/1684187/pexels-photo-1684187.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    description: "Videoclip con estética de neón para artista independiente."
  },
  {
    id: 3,
    title: "Voces del Alma",
    category: "Grabación",
    image: "https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", 
    description: "Producción musical para álbum conceptual de artista emergente."
  }
];

const Portfolio: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((current) => (current === portfolioItems.length - 1 ? 0 : current + 1));
  };

  const prevSlide = () => {
    setActiveIndex((current) => (current === 0 ? portfolioItems.length - 1 : current - 1));
  };

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Proyectos que hablan por sí solos
          </h2>
          <p className="text-lg text-gray-700">
            Descubre algunos de nuestros trabajos más destacados y la creatividad que aportamos a cada proyecto.
          </p>
        </div>
        
        <div className="relative max-w-5xl mx-auto">
          {/* Carousel */}
          <div className="overflow-hidden rounded-lg shadow-xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out" 
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {portfolioItems.map((item) => (
                <div key={item.id} className="w-full flex-shrink-0 relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8 text-white">
                    <span className="bg-purple-700 text-white text-sm font-medium px-3 py-1 rounded-full mb-3 w-max">
                      {item.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-200 mb-4">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md z-10 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-md z-10 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
          
          {/* Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {portfolioItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  activeIndex === index ? 'bg-purple-700' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12">
          <button 
            className="inline-flex items-center text-purple-700 font-semibold hover:text-purple-900 transition-colors"
          >
            Ver Portfolio completo
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;