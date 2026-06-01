/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesList from './components/ServicesList';
import FleetShowcase from './components/FleetShowcase';
import TestimonialsList from './components/TestimonialsList';
import SeoGuide from './components/SeoGuide';
import Footer from './components/Footer';
import { Phone, MessageSquare } from 'lucide-react';

export default function App() {
  
  // Custom scroll trigger from buttons to fleet
  const scrollToFleet = () => {
    const element = document.getElementById('fleet');
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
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
    <div id="lima-transportes-root" className="min-h-screen bg-white text-slate-800 font-sans selection:bg-emerald-500 selection:text-white antialiased">
      
      {/* Sticky Top-Bar */}
      <Navbar onQuoteClick={triggerDirectWhatsapp} />

      {/* Main Core Presentation */}
      <main>
        
        {/* Hero Banner Section */}
        <Hero 
          onSimulateClick={scrollToFleet} 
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

      </main>

      {/* Structured Footer */}
      <Footer />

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
          href="https://wa.me/5519989258554?text=Ol%C3%A1%20Lima%20Transportes!%20Gostaria%20de%20um%20or%C3%A7amento%25"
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
