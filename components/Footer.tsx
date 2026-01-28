
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
                <span className="text-dark font-serif font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-serif font-bold tracking-tight text-white uppercase">Lekiam Design</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Líderes en diseño de cocinas y mobiliario a medida en Chile. Creamos espacios que trascienden el tiempo a través del diseño consciente y la maestría artesanal.
            </p>
            <div className="flex space-x-4">
              {['instagram-logo', 'facebook-logo', 'pinterest-logo', 'linkedin-logo'].map(icon => (
                <a key={icon} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300">
                  <span className="iconify text-lg" data-icon={`ph:${icon}-light`}></span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Explora</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {['Proyectos', 'Cocinas', 'Remodelaciones', 'Catálogo de Muebles', 'Blog de Diseño'].map(item => (
                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Contacto</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="iconify text-xl text-gold" data-icon="ph:map-pin-light"></span>
                Av. Nueva Costanera 3900, Vitacura, Santiago, Chile
              </li>
              <li className="flex items-center gap-3">
                <span className="iconify text-xl text-gold" data-icon="ph:phone-light"></span>
                +56 9 1234 5678
              </li>
              <li className="flex items-center gap-3">
                <span className="iconify text-xl text-gold" data-icon="ph:envelope-simple-light"></span>
                contacto@lekiamdesign.cl
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6">Recibe inspiración y noticias exclusivas de diseño.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-gold text-dark px-6 rounded-full font-bold text-xs hover:bg-white transition-colors">
                UNIRSE
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© 2024 Lekiam Design. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Políticas de Privacidad</a>
            <a href="#" className="hover:text-white">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
