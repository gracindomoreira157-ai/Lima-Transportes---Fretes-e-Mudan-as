/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Truck, Phone, MapPin, Mail, Clock, Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800" id="main-footer">
      
      {/* Top Footer Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Col 1: Brand details */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <div className="bg-emerald-600 text-white p-2 rounded-xl">
                <Truck className="h-5.5 w-5.5" />
              </div>
              <span className="font-display font-black text-xl tracking-tight text-white">
                LIMA <span className="text-emerald-500 font-semibold text-sm">Transportes</span>
              </span>
            </div>
            
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Website profissional de fretes, pequenos carretos domésticos e mudanças completas. Experiência local e comprometimento com o transporte seguro do seu patrimônio.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-500/10 self-start px-2.5 py-1 rounded-lg border border-emerald-500/20">
              <Shield className="h-3.5 w-3.5" />
              Segurança no Carregamento Inclusa
            </div>
          </div>

          {/* Col 2: High index links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Navegação Rápida
            </h4>
            <div className="flex flex-col gap-2.5 font-sans text-xs">
              <button
                onClick={() => scrollToSection('services')}
                className="text-left text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Categorias de Serviços
              </button>
              <button
                onClick={() => scrollToSection('fleet')}
                className="text-left text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Nossa Frota de Veículos
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-left text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
              >
                Opinião dos Clientes (5 Estrelas)
              </button>
            </div>
          </div>

          {/* Col 3: Operational Details & Cities */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Área de Atendimento
            </h4>
            <div className="flex flex-col gap-2 font-sans text-xs text-slate-400">
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                📍 Santa Bárbara d&apos;Oeste (Base Operacional)
              </span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                📍 Americana-SP (Saída e atendimento imediato)
              </span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                📍 Todo o Estado de São Paulo (Viagens e Mudanças)
              </span>
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                📍 Litoral Paulista (Cidades praianas e Baixada Santista)
              </span>
            </div>
          </div>

          {/* Col 4: Hard Contact details */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">
              Célula de Atendimento
            </h4>
            
            <div className="flex flex-col gap-3 font-sans text-xs">
              <a
                href="https://wa.me/5519989258554"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
               >
                <Phone className="h-4 w-4 text-emerald-500" />
                <span>WhatsApp: (19) 98925-8554</span>
              </a>
              
              <a
                href="tel:19989258554"
                className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
              >
                <Phone className="h-4 w-4 text-emerald-500" />
                <span>Ligação: (19) 98925-8554</span>
              </a>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-400" />
                <span>Horário: Seg a Sáb das 07h às 21h</span>
              </div>
              
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="h-4 w-4" />
                <span>atendimento@limatransportes.com.br</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright details */}
      <div className="border-t border-slate-800 bg-slate-950/60 font-sans text-xs py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <span>
            Lima Transportes e Mudanças &copy; {currentYear}. CNPJ sob consulta. Santa Bárbara d&apos;Oeste - SP.
          </span>
        </div>
      </div>

    </footer>
  );
}
