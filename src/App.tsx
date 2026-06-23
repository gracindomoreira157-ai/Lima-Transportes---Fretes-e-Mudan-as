/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesList from './components/ServicesList';
import FleetShowcase from './components/FleetShowcase';
import TestimonialsList from './components/TestimonialsList';
import SeoGuide from './components/SeoGuide';
import Footer from './components/Footer';
import { Phone, MessageSquare } from 'lucide-react';
import { ServicesPage, FleetPage, PaymentPage, ContactPage } from './components/SitelinkPages';

// Dynamic Router Path Evaluator
const getInitialRoute = (): string => {
  const path = window.location.pathname;
  const hash = window.location.hash;
  const searchParams = new URLSearchParams(window.location.search);
  const pParam = searchParams.get('p') || searchParams.get('page');

  if (pParam) {
    if (['servicos', 'frota', 'pagamento', 'contato', 'home'].includes(pParam)) {
      return pParam;
    }
  }

  if (hash) {
    const cleanHash = hash.replace('#/', '').replace('#', '').trim().toLowerCase();
    if (['servicos', 'frota', 'pagamento', 'contato', 'home'].includes(cleanHash)) {
      return cleanHash;
    }
  }

  const cleanPath = path.replace(/^\//, '').replace(/\/$/, '').trim().toLowerCase();
  if (cleanPath === 'servicos' || cleanPath === 'services') return 'servicos';
  if (cleanPath === 'frota' || cleanPath === 'fleet') return 'frota';
  if (cleanPath === 'pagamento' || cleanPath === 'payment') return 'pagamento';
  if (cleanPath === 'contato' || cleanPath === 'contact') return 'contato';

  return 'home';
};

export default function App() {
  const [route, setRoute] = useState<string>('home');

  useEffect(() => {
    setRoute(getInitialRoute());

    const handleLocationChange = () => {
      setRoute(getInitialRoute());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigateTo = (newRoute: string) => {
    setRoute(newRoute);
    let targetPath = '/';
    if (newRoute !== 'home') {
      targetPath = `/${newRoute}`;
    }
    window.history.pushState({ route: newRoute }, '', targetPath);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Custom scroll trigger from buttons to fleet section (Home context)
  const handleSimulateClick = () => {
    if (route !== 'home') {
      navigateTo('pagamento');
    } else {
      const element = document.getElementById('fleet');
      if (element) {
        const offset = 120; // height of sticky navbar + top alert bar
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  // General direct WhatsApp trigger
  const triggerDirectWhatsapp = () => {
    const welcomeMsg = encodeURIComponent(
      'Olá Lima Transportes! Visitei seu site e gostaria de solicitar um orçamento para frete/mudança.'
    );
    window.open(`https://wa.me/5519989258554?text=${welcomeMsg}`, '_blank', 'noopener,noreferrer');
  };

  // Direct WhatsApp trigger with vehicle specification
  const triggerVehicleWhatsapp = (vehicleName: string) => {
    const welcomeMsg = encodeURIComponent(
      `Olá Lima Transportes! Visitei seu site e gostaria de solicitar um orçamento para frete/mudança utilizando o veículo: ${vehicleName}. Atendo em Santa Bárbara d'Oeste e região.`
    );
    window.open(`https://wa.me/5519989258554?text=${welcomeMsg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="lima-transportes-root" className="min-h-screen bg-white text-slate-800 font-sans selection:bg-emerald-500 selection:text-white antialiased flex flex-col justify-between">
      
      <div>
        {/* Sticky Top-Bar */}
        <Navbar 
          currentRoute={route}
          onNavigate={navigateTo}
          onQuoteClick={triggerDirectWhatsapp} 
        />

        {/* Dynamic Route Rendering */}
        <main className={route !== 'home' ? 'pt-8' : ''}>
          {route === 'home' && (
            <>
              {/* Hero Banner Section */}
              <Hero 
                onSimulateClick={handleSimulateClick} 
                onWhatsappClick={triggerDirectWhatsapp} 
              />

              {/* Feature Services cards section */}
              <ServicesList />

              {/* Fleet Showcase Section */}
              <FleetShowcase onWhatsappClick={triggerVehicleWhatsapp} />

              {/* Testimonials list from actual regional customers */}
              <TestimonialsList />

              {/* Deep Regional SEO Keywords Guide Section */}
              <SeoGuide />
            </>
          )}

          {route === 'servicos' && (
            <ServicesPage onQuoteClick={() => navigateTo('pagamento')} />
          )}

          {route === 'frota' && (
            <FleetPage />
          )}

          {route === 'pagamento' && (
            <PaymentPage />
          )}

          {route === 'contato' && (
            <ContactPage />
          )}
        </main>
      </div>

      {/* Structured Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Floating Glowing Green WhatsApp CTA Widget (Bottom Right) */}
      <div 
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3" 
        id="floating-whatsapp-widget"
      >
        {/* Speech Bubble Tag */}
        <div className="hidden md:flex bg-slate-900 text-white font-sans text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-xl border border-white/10 animate-fade-in divide-x divide-white/10 shrink-0 gap-2.5 items-center">
          <span className="text-emerald-400 font-bold">Lima Online</span>
          <span className="pl-2.5 text-slate-300">Falar com o Lima</span>
        </div>

        {/* Pulse button */}
        <a
          href="https://wa.me/5519989258554?text=Ol%C3%A1%20Lima%20Transportes!%20Gostaria%2520de%2520um%2520or%C3%A7amento%25"
          target="_blank"
          rel="noreferrer"
          className="relative bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white p-4.5 rounded-full shadow-2xl transition-transform duration-300 hover:scale-110 flex items-center justify-center cursor-pointer group"
          id="btn-whatsapp-float"
          aria-label="Contact Lima Transportes on WhatsApp"
        >
          {/* Animated green spreading waves */}
          <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping z-0 pointer-events-none" />
          
          <MessageSquare className="h-6 w-6 stroke-[2.2] fill-white relative z-10" />
        </a>
      </div>

    </div>
  );
}
