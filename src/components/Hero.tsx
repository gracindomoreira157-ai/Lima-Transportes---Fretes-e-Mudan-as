/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Sparkles, CheckCircle2, ChevronRight, MessageSquare, Star, Truck } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onSimulateClick: () => void;
  onWhatsappClick: () => void;
}

export default function Hero({ onSimulateClick, onWhatsappClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-emerald-50/50 via-white to-white"
    >
      {/* Decorative ambient blurred spots */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-slate-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero text */}
          <div className="col-span-1 lg:col-span-7 flex flex-col gap-6 lg:pr-6">
            
            {/* Top Rating pill */}
            <div className="inline-flex items-center gap-2 self-start bg-white border border-emerald-100 shadow-sm px-3.5 py-1.5 rounded-full" id="rating-badge">
              <div className="flex items-center gap-0.5 text-amber-550">
                <Star className="h-4 w-4 fill-amber-400 stroke-amber-500" />
                <Star className="h-4 w-4 fill-amber-400 stroke-amber-500" />
                <Star className="h-4 w-4 fill-amber-400 stroke-amber-500" />
                <Star className="h-4 w-4 fill-amber-400 stroke-amber-500" />
                <Star className="h-4 w-4 fill-amber-400 stroke-amber-500" />
              </div>
              <span className="font-sans text-xs font-semibold text-slate-700">
                5.0 Avaliações no Google • Santa Bárbara d'Oeste, Americana, todo o Estado de SP e litoral
              </span>
            </div>

            {/* Title / Heading */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.08] text-balance">
              Fretes e Mudanças com <span className="text-emerald-600 relative inline-block">segurança extrema</span> e preço justo
            </h1>

            {/* Sub-heading optimized for SEO */}
            <p className="font-sans text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              A <b className="text-slate-800">Lima Transportes</b> é líder em transporte local, regional e intermunicipal. Atendemos com máxima segurança, prontidão e cuidado, com saídas de <span className="font-semibold text-slate-800">Santa Bárbara d'Oeste e Americana para todo o estado de São Paulo, incluindo a Capital, Interior e Litoral</span>.
            </p>

            {/* Short bullet benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-2" id="hero-benefits">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-sans text-sm font-medium text-slate-700">
                  Mantas acolchoadas e amarras inclusas
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-sans text-sm font-medium text-slate-700">
                  Frota de HR, Fiorino e Motocicleta própria
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-sans text-sm font-medium text-slate-700">
                  Ajudantes especializados disponíveis
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-sans text-sm font-medium text-slate-700">
                  Faturamento de mudanças comerciais
                </span>
              </div>
            </div>

            {/* Calls to actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4" id="hero-ctas">
              <button
                id="hero-cta-simulator"
                onClick={onSimulateClick}
                className="font-sans font-bold text-sm bg-slate-900 hover:bg-slate-800 text-white px-7 py-4 rounded-2xl shadow-xl shadow-slate-900/10 cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <Truck className="h-4.5 w-4.5 text-emerald-400" />
                Ver Frota de Veículos
              </button>
              
              <button
                id="hero-cta-whatsapp"
                onClick={onWhatsappClick}
                className="font-sans font-bold text-sm bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white px-7 py-4 rounded-2xl shadow-xl shadow-emerald-600/25 cursor-pointer transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-4.5 w-4.5 fill-white" />
                Orçamento de Mudança Rápido
              </button>
            </div>

            {/* Operational features */}
            <div className="border-t border-slate-100 pt-5 mt-4 grid grid-cols-3 gap-4" id="hero-stats">
              <div>
                <span className="block font-display font-extrabold text-2xl text-emerald-600">
                  100%
                </span>
                <span className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-widest">
                  Satisfação
                </span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-2xl text-slate-950">
                  +1.200
                </span>
                <span className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-widest">
                  Mudanças Feitas
                </span>
              </div>
              <div>
                <span className="block font-display font-extrabold text-2xl text-slate-950">
                  24h
                </span>
                <span className="block font-sans text-xs font-semibold text-slate-500 uppercase tracking-widest">
                  Suporte Emergência
                </span>
              </div>
            </div>

          </div>

          {/* Hero Image Container */}
          <div className="col-span-1 lg:col-span-5 relative flex justify-center">
            
            {/* Visual background card */}
            <div className="absolute -inset-2 bg-emerald-600/5 rounded-[2.5rem] blur-xl -z-10" />
            
            <div className="w-full max-w-md lg:max-w-none bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-2xl shadow-slate-900/10 hover:shadow-slate-900/15 p-4 transition-all duration-500 group">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-white flex items-center justify-center">
                <img
                  src="https://scontent-gru2-1.xx.fbcdn.net/v/t39.30808-6/305189638_503102415150731_1973718507166603056_n.png?_nc_cat=109&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=wTHpTlbHrXEQ7kNvwGxf8aT&_nc_oc=AdpRMJF9AqCR1HPVtIn2tSaqo8nAEU7uJDUVx7JVsYU5oM6J_nlwkB0IO8WLVJiTOy4&_nc_zt=23&_nc_ht=scontent-gru2-1.xx&_nc_gid=DsjeJYVPdqne8X7JA2NzXg&_nc_ss=7b2a8&oh=00_Af8CNmLzoPddrtJQ44fLfs4_kc3tH4ISgl1BKVYLiKbgtA&oe=6A2377A6"
                  alt="Caminhão de Mudanças Profissional da Lima Transportes"
                  className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual badge top left */}
                <div className="absolute top-4 left-4 bg-emerald-650/95 backdrop-blur-md text-slate-950 px-3.5 py-1.5 rounded-full border border-emerald-500/30 shadow-lg flex items-center gap-1.5 font-sans text-xs font-bold bg-white">
                  <Shield className="h-4.5 w-4.5 text-emerald-600" />
                  Cúpula de Carga Protegida
                </div>
              </div>
              
              <div className="mt-4 p-2 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-bold text-slate-900 leading-snug">
                    Lima Transportes S.B.O.
                  </h4>
                  <p className="font-sans text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    Americana, Santa Bárbara, Nova Odessa
                  </p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 p-2 rounded-xl border border-emerald-150">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
