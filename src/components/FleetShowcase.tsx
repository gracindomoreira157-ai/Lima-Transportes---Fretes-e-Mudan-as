/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from 'react';
import { Truck, ShieldCheck, Zap, Sparkles, Phone, AlertCircle, RefreshCw } from 'lucide-react';

interface FleetShowcaseProps {
  onWhatsappClick: (vehicleName: string) => void;
}

export default function FleetShowcase({ onWhatsappClick }: FleetShowcaseProps) {
  const fleetVehicles = [
    {
      id: 'hr',
      name: 'Hyundai HR',
      category: 'Caminhão Utilitário / Baú Médio',
      description: 'Ideal para mudanças residenciais de médio porte, mudanças comerciais rápidas e fretes de grande volume regional.',
      capacity: 'Até 1.800 kg / Volume útil amplo',
      bestFor: [
        'Mudanças de casas e apartamentos',
        'Sofás grandes, geladeiras e guarda-roupas',
        'Cargas comerciais de confecções e varejo',
        'Acesso livre a ruas estreitas e condomínios'
      ],
      icon: <Truck className="h-6 w-6" />,
      tag: 'Mais Popular para Mudanças'
    },
    {
      id: 'fiorino',
      name: 'Fiat Fiorino',
      category: 'Furgão Compacto Selado',
      description: 'Excelente para carretos rápidos, e-commerce, pequenas transferências e transporte seguro com proteção climática total.',
      capacity: 'Até 650 kg / Carga fechada e segura',
      bestFor: [
        'Eletrodomésticos sobressalentes',
        'Caixas organizadoras e arquivo morto',
        'Eletrônicos sensíveis e malas pessoais',
        'Proteção 100% contra chuva, poeira e Sol'
      ],
      icon: <ShieldCheck className="h-6 w-6" />,
      tag: 'Econômico e Ágil'
    },
    {
      id: 'moto',
      name: 'Motocicleta Expressa',
      category: 'Serviço de Moto Express / Motoboy',
      description: 'A solução ideal para entregas super rápidas de pequenos objetos e documentos com agilidade incomparável na região.',
      capacity: 'Pequenos volumes, envelopes e e-commerce leve',
      bestFor: [
        'Documentos, contratos e chaves esquecidas',
        'Peças de reposição e componentes eletrônicos',
        'Medicamentos e compras de emergência',
        'Coletas e entregas rápidas em minutos'
      ],
      icon: <Zap className="h-6 w-6" />,
      tag: 'Entrega Imediata em Minutos'
    }
  ];

  return (
    <section id="fleet" className="py-16 lg:py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Details */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-sm border border-emerald-200">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 animate-pulse" />
            Nossa Frota Especializada
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
            Temos o Veículo Perfeito para sua Carga
          </h2>
          <p className="font-sans text-slate-550 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            De um envelope urgente a uma mudança residencial completa! Nossos veículos de última geração estão prontos para atender <span className="font-semibold text-slate-800">Santa Bárbara d&apos;Oeste, Americana, qualquer cidade do Estado de São Paulo e o Litoral</span> com total segurança.
          </p>
        </div>

        {/* Fleet Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="fleet-grid">
          {fleetVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-lg hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {/* Header block with tag */}
              <div className="p-6 pb-4 border-b border-slate-100 relative">
                <span className="absolute top-6 right-6 font-sans text-[10px] font-bold uppercase tracking-widest bg-emerald-50 border border-emerald-150 text-emerald-800 px-2.5 py-1 rounded-full">
                  {vehicle.tag}
                </span>

                <div className="flex items-center gap-3.5 mb-2.5">
                  <div className="bg-emerald-600 group-hover:bg-emerald-500 text-white p-3 rounded-2xl shadow-md shadow-emerald-600/10 transition-colors">
                    {vehicle.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-slate-900">
                      {vehicle.name}
                    </h3>
                    <span className="font-sans text-xs font-medium text-slate-505">
                      {vehicle.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Specifications and usage lists */}
              <div className="p-6 flex-grow flex flex-col gap-5">
                <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {vehicle.description}
                </p>

                {/* Capacity section */}
                <div className="bg-slate-50 border border-slate-150/60 rounded-2xl p-3.5 flex items-center justify-between text-xs font-sans">
                  <span className="text-slate-500 font-medium">Capacidade Operacional:</span>
                  <span className="font-bold text-slate-905">{vehicle.capacity}</span>
                </div>

                {/* Best for bullet list */}
                <div className="flex flex-col gap-2.5">
                  <span className="font-display font-bold text-xs uppercase text-slate-400 tracking-wider">
                    Ideal para:
                  </span>
                  <ul className="flex flex-col gap-2">
                    {vehicle.bestFor.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs font-sans text-slate-650">
                        <span className="text-emerald-500 shrink-0 mt-0.5">✔</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button CTA */}
              <div className="p-6 pt-2 border-t border-slate-100 bg-slate-50/40">
                <button
                  type="button"
                  onClick={() => onWhatsappClick(vehicle.name)}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-sans font-bold text-xs sm:text-sm py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer group-hover:scale-[1.01]"
                >
                  <Phone className="h-4 w-4" />
                  Solicitar {vehicle.name} Regionais
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Local logistics reminder */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center border border-slate-800 shadow-2xl" id="fleet-promisory">
          
          <div className="md:col-span-8">
            <h4 className="font-display font-extrabold text-lg sm:text-xl text-white flex items-center gap-2">
              <span className="inline-block p-1 bg-emerald-600 rounded text-xs">🚀</span>
              Agilidade no Agendamento e Saída Direta de Santa Bárbara
            </h4>
            <p className="font-sans text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
              Com nossa frota baseada estrategicamente em <b>Santa Bárbara d&apos;Oeste</b> and <b>Americana</b>, realizamos mudanças de grande porte e fretes rápidos com saídas diretas para <b>todo o estado de São Paulo</b>, incluindo o <b>litoral paulista</b>, interior e capital com agilidade exemplar.
            </p>
          </div>

          <div className="md:col-span-4 flex justify-end">
            <button
              onClick={() => onWhatsappClick('Frota Geral')}
              className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-900 font-sans font-bold text-xs sm:text-sm py-3.5 px-6 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 border border-slate-200"
            >
              <RefreshCw className="h-4 w-4 text-emerald-600" />
              Chamar Frota Completa
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
