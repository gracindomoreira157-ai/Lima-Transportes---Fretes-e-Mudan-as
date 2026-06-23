/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Building, Package, Shield, Clock, HelpCircle, Truck, MapPin, Briefcase } from 'lucide-react';

export default function ServicesList() {
  const serviceCards = [
    {
      id: 1,
      icon: <Home className="h-6 w-6" />,
      title: 'Mudanças Residenciais',
      description: 'Cuidado extremo em todos os detalhes da sua mudança em Americana e Santa Bárbara d\'Oeste. Transportamos seus móveis, roupas e pertences com total segurança e respeito.',
      highlight: 'Mantas protetoras e cuidado premium'
    },
    {
      id: 2,
      icon: <Building className="h-6 w-6" />,
      title: 'Mudanças Comerciais',
      description: 'Translados rápidos de salas comerciais, consultórios e escritórios na região. Agilidade máxima para que seu negócio não pare de faturar durante a mudança corporativa.',
      highlight: 'Etiquetagem e agendamento flexível'
    },
    {
      id: 3,
      icon: <Truck className="h-6 w-6" />,
      title: 'Fretes e Coletas Urgentes',
      description: 'Precisa enviar ou coletar mercadorias com urgência? Fazemos fretes rápidos e carretos imediatos de eletrodomésticos, móveis ou volumes em Americana e SBO.',
      highlight: 'Saída imediata e agilidade total'
    },
    {
      id: 4,
      icon: <Briefcase className="h-6 w-6" />,
      title: 'Demandas para Empresas',
      description: 'Atendemos coletas, entregas expressas, distribuição e logística corporativa rápida para empresas em todo o Estado de São Paulo, com emissão de nota fiscal PJ.',
      highlight: 'Entregas e coletas em todo o Estado'
    },
    {
      id: 5,
      icon: <Package className="h-6 w-6" />,
      title: 'Embalagem e Proteção',
      description: 'Oferecemos serviço completo de proteção com plástico bolha de alta resistência, mantas de algodão e fitas profissionais para transporte super seguro.',
      highlight: 'Móveis 100% protegidos e embalados'
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-xl">
            <span className="block font-sans font-bold text-xs uppercase tracking-widest text-emerald-600 mb-2">
              Nossas Especialidades
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Serviços de Transporte Sob Medida para Você
            </h2>
          </div>
          <p className="font-sans text-slate-500 text-sm sm:text-base max-w-sm mt-3 md:mt-0 leading-relaxed">
            Seja um pequeno frete ou uma mudança completa regional, nossa equipe possui as ferramentas certas e o cuidado necessário para proteger seu patrimônio.
          </p>
        </div>

        {/* Cards list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6" id="services-grid">
          {serviceCards.map((srv) => (
            <div
              key={srv.id}
              className="group relative bg-white border border-slate-150 rounded-2xl p-6 hover:shadow-xl hover:border-emerald-250 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Card top details */}
              <div>
                <div className="bg-emerald-50 text-emerald-700/90 p-3 rounded-xl inline-block mb-5 transition-transform duration-300 group-hover:scale-105">
                  {srv.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 mb-2.5">
                  {srv.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {srv.description}
                </p>
              </div>

              {/* Highlight / Tag footer of card */}
              <div className="border-t border-slate-100 pt-4 mt-6 flex items-center justify-between text-[11px] font-sans font-medium text-emerald-800">
                <span>{srv.highlight}</span>
                <span className="text-slate-400 group-hover:text-emerald-600 transition-colors">➔</span>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee and safety banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center" id="services-warranty-banner">
          
          <div className="lg:col-span-1 flex items-start gap-4">
            <div className="bg-emerald-600 text-white p-3.5 rounded-2xl shrink-0">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-lg">Proteção Total Garantida</h4>
              <p className="font-sans text-xs text-slate-400 mt-1 leading-relaxed">
                Seus pertences são transportados com cintas e catracas adequadas para evitar batidas dentro do baú do caminhão.
              </p>
            </div>
          </div>

          <div className="lg:col-span-1 flex items-start gap-4">
            <div className="bg-emerald-600 text-white p-3.5 rounded-2xl shrink-0">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-lg font-semibold">Pontualidade no Carregamento</h4>
              <p className="font-sans text-xs text-slate-400 mt-1 leading-relaxed">
                Respeitamos rigorosamente seu cronograma. Se agendarmos às 8h da manhã, o caminhão estará a postos no local.
              </p>
            </div>
          </div>

          <div className="lg:col-span-1 flex items-start gap-4">
            <div className="bg-emerald-600 text-white p-3.5 rounded-2xl shrink-0">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-lg">Padrão Santa Bárbara e Região</h4>
              <p className="font-sans text-xs text-slate-400 mt-1 leading-relaxed">
                Conhecimento profundo das rotas e bairros locais de Santa Bárbara d&apos;Oeste, Americana, Nova Odessa e circulação regional.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
