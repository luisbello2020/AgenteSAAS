
import React from 'react';

const services = [
  {
    title: 'Cocinas de Autor',
    description: 'Diseños exclusivos que integran ergonomía, materiales nobles y la última tecnología en herrajes.',
    icon: 'ph:knife-light',
    img: 'https://picsum.photos/id/192/400/300'
  },
  {
    title: 'Mobiliario a Medida',
    description: 'Piezas únicas diseñadas para optimizar cada rincón de tu hogar con acabados premium.',
    icon: 'ph:armchair-light',
    img: 'https://picsum.photos/id/449/400/300'
  },
  {
    title: 'Remodelación Total',
    description: 'Gestión integral de proyectos de interiores, desde la demolición hasta el último detalle decorativo.',
    icon: 'ph:house-line-light',
    img: 'https://picsum.photos/id/201/400/300'
  },
  {
    title: 'Consultoría Pro',
    description: 'Asesoramiento técnico y estético para arquitectos e inmobiliarias que buscan diferenciación.',
    icon: 'ph:clipboard-text-light',
    img: 'https://picsum.photos/id/20/400/300'
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-32 bg-accent/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 space-y-6 lg:space-y-0">
          <div className="scroll-reveal">
            <span className="text-gold font-medium uppercase tracking-[0.3em] text-xs block mb-4">Nuestra Experticia</span>
            <h2 className="text-5xl md:text-6xl font-serif font-medium leading-tight">Servicios que elevan <br /> <span className="italic">tu estilo de vida</span></h2>
          </div>
          <p className="max-w-md text-gray-500 scroll-reveal stagger-1">
            Combinamos la precisión de la ingeniería con la sensibilidad del diseño para crear entornos que inspiran y perduran en el tiempo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className={`group bg-white p-8 rounded-3xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 scroll-reveal stagger-${idx + 1}`}
            >
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-8 group-hover:bg-gold transition-colors duration-500">
                <span className="iconify text-3xl text-dark group-hover:text-white transition-colors duration-500" data-icon={service.icon}></span>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="overflow-hidden rounded-xl h-40 opacity-40 group-hover:opacity-100 transition-all duration-700">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
