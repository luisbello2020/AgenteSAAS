
import React from 'react';

const LogoMarquee: React.FC = () => {
  const logos = [
    { name: 'KitchenAid', icon: 'ph:chef-hat-thin' },
    { name: 'Silestone', icon: 'ph:shapes-thin' },
    { name: 'Miele', icon: 'ph:plug-thin' },
    { name: 'Bosch', icon: 'ph:gear-thin' },
    { name: 'Hafele', icon: 'ph:cube-thin' },
    { name: 'Dekton', icon: 'ph:diamond-thin' },
  ];

  return (
    <div className="py-24 bg-white/30 backdrop-blur-sm border-y border-accent/50 overflow-hidden">
      <div className="container mx-auto px-6 mb-8 text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-semibold">Marcas que confían en nosotros</p>
      </div>
      <div className="relative marquee-mask">
        <div className="flex animate-marquee whitespace-nowrap gap-16 md:gap-32 items-center">
          {[...logos, ...logos, ...logos].map((logo, idx) => (
            <div key={idx} className="flex items-center gap-4 group cursor-default">
              <span className="iconify text-4xl text-gray-300 group-hover:text-gold transition-colors duration-300" data-icon={logo.icon}></span>
              <span className="text-2xl font-serif font-light text-gray-400 group-hover:text-dark transition-colors duration-300">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoMarquee;
