/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SEO_ARTICLES } from '../data';
import { ChevronRight, Search } from 'lucide-react';

export default function SeoGuide() {
  const [activeArticle, setActiveArticle] = useState<string | null>(null);

  // Popular keywords list requested by user
  const popularKeywords = [
    { term: 'fretes urgentes santa barbara do oeste', count: 'alto volume' },
    { term: 'coletas urgentes americana sp', count: 'alta busca' },
    { term: 'transportes rapidos santa barbara do oeste', count: 'mais buscado' },
    { term: 'mudancas em santa barbara d\'oeste', count: 'alto volume' },
    { term: 'empresa de mudanca americana sp', count: 'alto volume' },
    { term: 'entregas para empresas estado de sao paulo', count: 'busca crescente' },
    { term: 'coletas para empresas sp', count: 'busca crescente' },
    { term: 'carreto sbo americana', count: 'mais buscado' },
    { term: 'frete urgente americana sp', count: 'alta busca' },
    { term: 'coleta urgente santa barbara do oeste', count: 'alta busca' },
    { term: 'mudanças residenciais e comerciais sbo', count: 'alto volume' },
    { term: 'servico de transporte rapido paulista', count: 'busca crescente' }
  ];

  return (
    <section id="seo-guide" className="sr-only" aria-hidden="true">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title / Description */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100/80 text-emerald-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Search className="h-3.5 w-3.5" />
            SEO &amp; Central de Dicas de Mudança
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Guia de Serviços e Palavras-Chave de Busca
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base mt-2">
            Nossa plataforma é otimizada para o Google nos principais termos de logística regional. Confira nossas dicas para economizar e agilizar sua mudança.
          </p>
        </div>

        {/* Content Layout: Full Width centered layout for guidance articles */}
        <div className="max-w-4xl mx-auto">
          
          {/* Articles Block */}
          <div className="flex flex-col gap-6" id="seo-articles-block">
            <h3 className="font-display font-extrabold text-lg text-slate-900 border-b border-slate-200 pb-3 flex items-center gap-2">
              <span className="p-1 rounded-lg bg-emerald-50 text-emerald-700">📚</span>
              Artigos Úteis para sua Mudança
            </h3>

            {SEO_ARTICLES.map((art) => {
              const isExpanded = activeArticle === art.id;
              return (
                <article
                  key={art.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <h4 className="font-display font-bold text-base sm:text-lg text-slate-900 leading-snug">
                    {art.title}
                  </h4>
                  
                  <p className="font-sans text-xs sm:text-sm text-slate-500 mt-2.5 leading-relaxed">
                    {art.excerpt}
                  </p>

                  {/* Expanded Body Content */}
                  {isExpanded && (
                    <div className="font-sans text-xs sm:text-sm text-slate-650 mt-5 border-t border-slate-100 pt-5 space-y-4 prose prose-slate max-w-none">
                      {art.content.split('\n\n').map((paragraph, index) => {
                        if (paragraph.startsWith('###')) {
                          return (
                            <h5 key={index} className="font-display font-bold text-slate-900 text-sm sm:text-base pt-2">
                              {paragraph.replace('###', '').trim()}
                            </h5>
                          );
                        }
                        if (paragraph.startsWith('*')) {
                          return (
                            <ul key={index} className="list-disc pl-5 space-y-1.5 text-slate-600">
                              {paragraph.split('\n').map((li, liIdx) => (
                                <li key={liIdx}>
                                  {li.replace('*', '').trim().replace(/\*\*(.*?)\*\*/g, '$1')}
                                </li>
                              ))}
                            </ul>
                          );
                        }
                        return (
                          <p key={index} className="leading-relaxed">
                            {paragraph.bold() ? paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') : paragraph}
                          </p>
                        );
                      })}
                    </div>
                  )}

                  {/* Actions to expand/collapse */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-4">
                    <span className="font-sans text-[11px] text-slate-400 italic">
                      Foco SEO: {art.keywords.slice(0, 3).join(', ')}
                    </span>
                    <button
                      onClick={() => setActiveArticle(isExpanded ? null : art.id)}
                      className="font-sans text-xs font-bold text-emerald-700 hover:text-emerald-600 transition-colors cursor-pointer flex items-center gap-1"
                    >
                      {isExpanded ? 'Recolher Artigo' : 'Ler Artigo de Dicas'}
                      <ChevronRight className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* SEO Background Metadata - Visually Hidden, strictly for indexer bots and crawlers code parsing */}
          <div className="sr-only" aria-hidden="true" id="indexer-keywords">
            <h4>Nuvem de Palavras-Chave SEO - Lima Transportes</h4>
            <p>Termos locais mais procurados que nosso site indexa:</p>
            <ul>
              {popularKeywords.map((keyword, index) => (
                <li key={index}>
                  <strong>{keyword.term}</strong> - {keyword.count} buscador regional
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}
