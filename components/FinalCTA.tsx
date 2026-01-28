
import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-cream">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center glass-card p-12 md:p-24 rounded-[3rem] shadow-2xl border-gold/10 scroll-reveal">
          <span className="text-gold font-medium uppercase tracking-[0.3em] text-xs block mb-8">Comienza hoy mismo</span>
          <h2 className="text-5xl md:text-7xl font-serif font-medium text-dark leading-tight mb-8">
            ¿Listo para transformar <br /> <span className="italic">tu espacio?</span>
          </h2>
          <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Desde la primera idea hasta la instalación final, te acompañamos en la creación de un hogar que refleje tu verdadera esencia y sofisticación.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="w-full sm:w-auto px-10 py-5 bg-dark text-white rounded-full font-bold tracking-widest text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-dark/20 flex items-center justify-center gap-2">
              RESERVAR CONSULTA GRATIS
              <span className="iconify text-xl" data-icon="ph:calendar-check-light"></span>
            </button>
            <button className="w-full sm:w-auto px-10 py-5 border border-dark rounded-full font-bold tracking-widest text-sm transition-all duration-300 hover:bg-dark hover:text-white flex items-center justify-center gap-2">
              VER CATÁLOGO
              <span className="iconify text-xl" data-icon="ph:book-open-light"></span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative Circles */}
      <div className="absolute top-1/2 left-0 w-96 h-96 border border-gold/10 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] border border-gold/5 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
    </section>
  );
};

export default FinalCTA;
