import React from 'react';
import { Instagram, BookText as TikTok, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black text-gray-300 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Dark Side Music</h3>
            <p className="mb-4">
              Capturamos tu esencia en imagen y sonido. Estudio profesional de fotografía, 
              videoclips musicales y grabación de canciones.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Contacto</h3>
            <p className="mb-2">Esmeraldas, Ecuador</p>
            <p className="mb-4">darksidemusic1999@gmail.com</p>
            <a 
              href="https://wa.me/+593992242906" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-white hover:text-green-400 transition-colors"
            >
              <MessageCircle size={20} className="mr-2" />
              +593 99 224 2906
            </a>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Síguenos</h3>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/yoowtayson/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-pink-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://www.tiktok.com/@yoowtayson/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-blue-400 transition-colors"
                aria-label="TikTok"
              >
                <TikTok size={24} />
              </a>
              <a 
                href="https://wa.me/+593992242906" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white hover:text-green-400 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={24} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Dark Side Music. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;