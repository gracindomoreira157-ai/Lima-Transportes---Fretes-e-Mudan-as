/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TESTIMONIALS } from '../data';
import { Star, MessageSquare } from 'lucide-react';

export default function TestimonialsList() {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title details */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="block font-sans font-bold text-xs uppercase tracking-widest text-emerald-600 mb-2">
            Feedback dos Clientes
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Quem Contratou, Recomenda
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base mt-2">
            Veja a opinião de quem já realizou fretes, carretos ou mudanças residenciais completas conosco na região de Santa Bárbara.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="testimonials-list-grid">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-slate-50 border border-slate-150 p-6 md:p-8 rounded-3xl flex flex-col justify-between hover:shadow-xl transition-all duration-300"
            >
              <div>
                {/* Score rating stars */}
                <div className="flex items-center gap-0.5 text-amber-500 mb-4" id={`stars-${test.id}`}>
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400 stroke-amber-500" />
                  ))}
                </div>

                {/* Text comment */}
                <p className="font-sans text-xs sm:text-sm text-slate-650 italic leading-relaxed">
                  &ldquo;{test.text}&rdquo;
                </p>
              </div>

              {/* Client meta details */}
              <div className="border-t border-slate-200 mt-6 pt-4 flex flex-col gap-1">
                <span className="font-display font-bold text-sm text-slate-900">
                  {test.name}
                </span>
                <div className="flex items-center justify-between font-sans text-[11px] text-slate-500 mt-0.5">
                  <span className="font-semibold text-slate-700">{test.city}</span>
                  <span>{test.date}</span>
                </div>
                
                {/* Specific service type tag */}
                <span className="inline-block self-start font-sans text-[9px] uppercase tracking-wider font-extrabold text-emerald-800 bg-emerald-100/60 px-2 py-0.5 rounded mt-2">
                  Serviço: {test.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Local authority notice */}
        <div className="mt-12 bg-emerald-50 rounded-2xl border border-emerald-150 p-5 flex flex-col sm:flex-row items-center justify-between gap-4" id="google-recommend-banner">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 text-white p-2.5 rounded-full shrink-0">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-slate-900">Empresa Recomendada no Google Maps</h4>
              <p className="font-sans text-xs text-slate-550 mt-0.5">
                Nossa reputação é baseada em compromisso com o cliente, pontualidade e zero reclamações.
              </p>
            </div>
          </div>
          <span className="font-sans text-xs font-bold text-emerald-900 tracking-wider uppercase bg-emerald-150 px-3 py-1 rounded-full border border-emerald-200 shrink-0">
            ★ 5.0 Google Reviews
          </span>
        </div>

      </div>
    </section>
  );
}
