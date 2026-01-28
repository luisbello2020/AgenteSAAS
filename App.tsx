
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LogoMarquee from './components/LogoMarquee';
import Services from './components/Services';
import AIAgent from './components/AIAgent';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-reveal');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-10'}`}>
      <Header />
      <main>
        <Hero />
        <LogoMarquee />
        <Services />
        <AIAgent />
        <Process />
        <Portfolio />
        <FinalCTA />
      </main>
      <Footer />
      
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="light-beam top-0 left-1/4 opacity-20"></div>
        <div className="light-beam top-1/2 left-3/4 opacity-10" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-accent rounded-full blur-[120px] opacity-40 -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-gold/5 rounded-full blur-[100px] opacity-30 translate-y-1/3 -translate-x-1/4"></div>
      </div>
    </div>
  );
};

export default App;
