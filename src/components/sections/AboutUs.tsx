import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Somos Dark Side Music
          </h2>
          
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Con más de 10 años de trayectoria, unimos técnica y creatividad para llevar tu historia al siguiente nivel. 
            Nuestro equipo de fotógrafos, directores de vídeo y productores musicales ha colaborado con solistas, 
            bandas y marcas de renombre.
          </p>
          
          <button 
            onClick={() => {
              const servicesSection = document.getElementById('services');
              if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center text-purple-700 font-semibold hover:text-purple-900 transition-colors"
          >
            Conócenos más
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-50 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-purple-700 text-xl font-bold">10+</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Años de experiencia</h3>
            <p className="text-gray-600">Trayectoria profesional en la industria audiovisual y musical.</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-purple-700 text-xl font-bold">100+</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Proyectos completados</h3>
            <p className="text-gray-600">Satisfaciendo las necesidades de clientes nacionales e internacionales.</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-purple-700 text-xl font-bold">50+</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Clientes recurrentes</h3>
            <p className="text-gray-600">La satisfacción de nuestros clientes es nuestra mejor carta de presentación.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;