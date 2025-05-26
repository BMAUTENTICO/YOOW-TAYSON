import React from 'react';
import { Camera, Video, Mic } from 'lucide-react';

const CallToAction: React.FC = () => {
  return (
    <section className="py-20 bg-[#3846ea] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            ¿Listo para dar vida a tu proyecto audiovisual?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
            >
              <Camera size={32} className="mb-3" />
              <span className="font-semibold">Reserva una sesión</span>
            </button>
            
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
            >
              <Video size={32} className="mb-3" />
              <span className="font-semibold">Planifica tu videoclip</span>
            </button>
            
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors"
            >
              <Mic size={32} className="mb-3" />
              <span className="font-semibold">Graba tu canción</span>
            </button>
          </div>
          
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Estamos aquí para convertir tus ideas en realidad. Contáctanos hoy mismo y comencemos a trabajar juntos en tu próximo gran proyecto.
          </p>
          
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-white text-[#3846ea] font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
          >
            Contactar ahora
          </button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;