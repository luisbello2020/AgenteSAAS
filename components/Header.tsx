
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 glass-card shadow-sm' : 'py-8'}`}>
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-dark flex items-center justify-center rounded-sm">
            <span className="text-white font-serif font-bold text-xl">L</span>
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight text-dark">LEKIAM <span className="text-gold font-light italic">DESIGN</span></span>
        </div>

        <div className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-widest uppercase">
          {['Inicio', 'Proyectos', 'Servicios', 'Nosotros'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="relative group transition-colors hover:text-gold"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <button className="px-6 py-2 border border-dark rounded-full hover:bg-dark hover:text-white transition-all duration-300 transform hover:scale-105">
            CONTACTO
          </button>
        </div>

        <button className="md:hidden text-dark">
          <span className="iconify text-3xl" data-icon="ph:list-bold"></span>
        </button>
      </div>
    </nav>
  );
};

export default Header;
