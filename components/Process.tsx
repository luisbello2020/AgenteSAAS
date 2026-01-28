
import React from 'react';

const steps = [
  {
    num: '01',
    title: 'Medición & Diseño',
    desc: 'Visitamos tu espacio para entender tus necesidades y capturar medidas precisas con tecnología láser.'
  },
  {
    num: '02',
    title: 'Propuesta 3D',
    desc: 'Visualizamos tu proyecto con renders fotorrealistas para que sientas tu nuevo espacio antes de construirlo.'
  },
  {
    num: '03',
    title: 'Fabricación',
    desc: 'Nuestros artesanos construyen cada pieza con materiales de primera calidad y precisión milimétrica.'
  },
  {
    num: '04',
    title: 'Instalación',
    desc: 'Un equipo experto realiza el montaje final asegurando que cada detalle sea perfecto y funcional.'
  }
];

const Process: React.FC = () => {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-24 scroll-reveal">
          <span className="text-gold font-medium uppercase tracking-[0.3em] text-xs block mb-4">El Camino a la Excelencia</span>
          <h2 className="text-5xl md:text-6xl font-serif font-medium">¿Cómo Trabajamos?</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-gray-100 -z-10"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative px-8 mb-16 lg:mb-0 group scroll-reveal" style={{ animationDelay: `${idx * 0.2}s` }}>
              <div className="w-24 h-24 bg-white border border-gray-100 rounded-full flex items-center justify-center text-4xl font-serif font-bold text-gray-200 mb-8 transition-all duration-500 group-hover:border-gold group-hover:text-gold shadow-sm group-hover:shadow-xl mx-auto lg:mx-0">
                {step.num}
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-xl font-bold mb-4 tracking-tight">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto lg:mx-0">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
