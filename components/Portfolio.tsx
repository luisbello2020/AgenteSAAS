
import React from 'react';

const projects = [
  { title: 'Penthouse Vitacura', category: 'Cocina & Comedor', img: 'https://picsum.photos/id/1068/800/800' },
  { title: 'Casa El Golf', category: 'Dormitorio Principal', img: 'https://picsum.photos/id/454/800/800' },
  { title: 'Loft Providencia', category: 'Remodelación Integral', img: 'https://picsum.photos/id/467/800/800' },
  { title: 'Residencia Lo Curro', category: 'Mobiliario de Autor', img: 'https://picsum.photos/id/292/800/800' },
  { title: 'Apartamento Nuñoa', category: 'Home Office', img: 'https://picsum.photos/id/312/800/800' },
  { title: 'Casona Colina', category: 'Kitchen Design', img: 'https://picsum.photos/id/445/800/800' },
];

const Portfolio: React.FC = () => {
  return (
    <section id="proyectos" className="py-32 bg-dark text-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div className="scroll-reveal">
            <span className="text-gold font-medium uppercase tracking-[0.3em] text-xs block mb-4">Portafolio Seleccionado</span>
            <h2 className="text-5xl md:text-6xl font-serif font-medium">Proyectos <br /> <span className="italic text-gray-400">Emblemáticos</span></h2>
          </div>
          <button className="mt-8 md:mt-0 flex items-center gap-2 text-sm tracking-[0.2em] font-semibold border-b border-gold pb-2 hover:text-gold transition-colors duration-300">
            VER TODOS LOS PROYECTOS
            <span className="iconify" data-icon="ph:arrow-right-light"></span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer scroll-reveal"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xs uppercase tracking-widest text-gold mb-2 block font-medium">{project.category}</span>
                <h3 className="text-2xl font-serif font-medium">{project.title}</h3>
                
                <div className="mt-4 h-px w-0 group-hover:w-full bg-gold transition-all duration-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
