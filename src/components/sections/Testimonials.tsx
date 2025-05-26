import React from 'react';
import { Star, MessageSquare } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "María Q.",
    role: "Cantautora",
    text: "El videoclip superó todas mis expectativas. ¡Súper profesionales!",
    rating: 5
  },
  {
    id: 2,
    name: "Startup X",
    role: "E-commerce",
    text: "La sesión de fotos de producto nos ayudó a triplicar ventas online.",
    rating: 5
  },
  {
    id: 3,
    name: "Banda Y",
    role: "Rock alternativo",
    text: "La calidad de grabación es espectacular; su equipo sabe lo que hace.",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-r from-[#6908c0] to-[#1a62ff] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-xl opacity-90">
            Opiniones reales de personas y marcas que han confiado en nosotros.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow border border-white/20"
            >
              <div className="mb-4 flex">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>
              
              <div className="mb-6">
                <MessageSquare size={24} className="opacity-50" />
              </div>
              
              <p className="text-lg mb-6 italic">"{testimonial.text}"</p>
              
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm opacity-80">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;