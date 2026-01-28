
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">

        <div className="z-10 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 text-gold font-medium mb-6 animate-reveal stagger-1">
            <span className="w-8 h-px bg-gold"></span>
            <span className="uppercase tracking-[0.3em] text-xs">Exclusividad & Diseño</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-serif font-medium leading-[1.1] text-dark mb-8 animate-reveal stagger-2">
            Espacios que <br />
            <span className="italic font-light text-gold">Cuentan Historias</span>
          </h1>

          <p className="max-w-xl text-lg text-gray-600 mb-10 leading-relaxed animate-reveal stagger-3 mx-auto lg:mx-0">
            Diseñamos y fabricamos mobiliario de alta gama y cocinas personalizadas que fusionan la funcionalidad moderna con la estética artesanal.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-reveal stagger-4">
            <a href="#ai-agent" className="group relative px-8 py-4 bg-dark text-white rounded-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-gold/20 transform hover:-translate-y-1 inline-flex pointer-events-auto cursor-pointer">
              <span className="relative z-10 flex items-center gap-2 font-medium tracking-wide">
                COTIZAR PROYECTO
                <span className="iconify text-xl" data-icon="ph:arrow-right-light"></span>
              </span>
              <div className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </a>

            <a
              href="https://wa.me/56948107525"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 text-dark font-medium rounded-full transition-all duration-300 hover:bg-white hover:shadow-md border border-transparent hover:border-accent"
            >
              <span className="iconify text-2xl text-green-600" data-icon="ph:whatsapp-logo-fill"></span>
              WhatsApp
            </a>
          </div>

          <div className="mt-16 flex items-center justify-center lg:justify-start space-x-8 animate-reveal stagger-5">
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-dark">15+</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400">Años de experiencia</span>
            </div>
            <div className="w-px h-10 bg-gray-200"></div>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="iconify text-gold text-lg" data-icon="ph:star-fill"></span>
              ))}
              <span className="ml-2 text-xs font-semibold text-gray-500">4.9 Rating</span>
            </div>
          </div>
        </div>

        <div className="relative animate-reveal stagger-3 hidden lg:block">
          <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
            <img
              src="https://picsum.photos/id/445/800/1000"
              alt="Premium Interior Design"
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent"></div>
          </div>

          {/* Decorative floating element */}
          <div className="absolute -bottom-10 -left-10 z-20 glass-card p-6 rounded-xl shadow-xl animate-bounce" style={{ animationDuration: '4s' }}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white">
                <span className="iconify text-2xl" data-icon="ph:sketch-logo"></span>
              </div>
              <div>
                <p className="text-sm font-bold">Diseño 3D</p>
                <p className="text-xs text-gray-500">Previsualiza tu espacio</p>
              </div>
            </div>
          </div>

          <div className="absolute top-1/2 -right-8 w-64 h-64 border-2 border-gold/20 rounded-full -z-10 animate-pulse"></div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
