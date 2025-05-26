import React from 'react';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    id: 'basic',
    name: 'Básico',
    price: 70,
    features: [
      '10 fotos editadas + el material en crudo',
      '1 h de sesión',
      'Entrega 3 días'
    ],
    cta: 'Reservar ahora',
    popular: false
  },
  {
    id: 'pro',
    name: 'Vídeo Pro',
    price: 150,
    features: [
      'Video Lyrics de 3 min',
      'Dirección creativa',
      'Edición profesional'
    ],
    cta: 'Quiero mi Video Lyrics',
    popular: true
  },
  {
    id: 'premium',
    name: 'Estudio Total',
    price: 300,
    features: [
      'Fotografía + vídeo oficial',
      'Guion',
      'Postproducción'
    ],
    cta: 'Trabajo Completo',
    popular: false
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Elige tu paquete ideal
          </h2>
          <p className="text-lg text-gray-700">
            Ofrecemos diferentes opciones para adaptarnos a tus necesidades y presupuesto.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.id}
              className={`rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2 ${
                plan.popular ? 'border-2 border-purple-500 relative' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  Popular
                </div>
              )}
              
              <div className="p-6 bg-white">
                <h3 className="text-xl font-bold mb-2 text-gray-900">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check size={18} className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-[#6908c0] to-[#1a62ff] text-white hover:opacity-90'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="max-w-3xl mx-auto mt-12 bg-gray-50 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-3 text-gray-900">¿Necesitas un paquete personalizado?</h3>
          <p className="text-gray-700 mb-4">
            Contáctanos para crear un paquete a medida que se adapte perfectamente a tus necesidades y presupuesto.
          </p>
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="text-purple-700 font-semibold hover:text-purple-900 transition-colors"
          >
            Solicitar presupuesto personalizado →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;