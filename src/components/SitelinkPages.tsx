import React, { useState } from 'react';
import { 
  CreditCard, Sparkles, MapPin, CheckCircle2, Shield, 
  Phone, MessageSquare, ChevronRight, Calculator, 
  Truck, HelpCircle, Calendar, Star, Info, ArrowUpRight, Share2
} from 'lucide-react';
import { CITIES, SERVICE_OPTIONS, HELPER_OPTIONS, PACKING_OPTIONS } from '../data';

// HELPER FOR DIRECT WHATSAPP TEMPLATES
const handleSitelinkWhatsapp = (title: string, msg: string) => {
  const fullMsg = encodeURIComponent(msg);
  window.open(`https://wa.me/5519989258554?text=${fullMsg}`, '_blank', 'noopener,noreferrer');
};

/* ============================================================================
   1. SERVICES DETAILED PAGE (for /servicos sitelink)
   ============================================================================ */
interface ServicesPageProps {
  onQuoteClick: () => void;
}

export function ServicesPage({ onQuoteClick }: ServicesPageProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'residencial' | 'comercial' | 'carreto'>('all');

  const filteredOptions = SERVICE_OPTIONS.filter(opt => {
    if (activeTab === 'all') return true;
    if (activeTab === 'residencial') return opt.id === 'mudanca_residencial';
    if (activeTab === 'comercial') return opt.id === 'mudanca_comercial';
    if (activeTab === 'carreto') return opt.id === 'carreto' || opt.id === 'transporte_geral';
    return true;
  });

  return (
    <div className="pt-24 pb-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            Serviços Especializados
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
            Nossos Serviços de <span className="text-emerald-600">Mudanças e Fretes</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-550 mt-3 max-w-xl mx-auto">
            Soluções completas de transporte residencial, empresarial e pequenos fretes rápidos saindo de Santa Bárbara d&apos;Oeste e Americana para todo o estado de SP.
          </p>
        </div>

        {/* High-Intent Installment Alert Badge */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-4.5 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 mb-10 border border-emerald-500/20 max-w-4xl mx-auto">
          <div className="flex items-center gap-3.5">
            <div className="bg-white/10 p-2.5 rounded-2xl shrink-0">
              <CreditCard className="h-6 w-6 stroke-[2.2] text-emerald-100" />
            </div>
            <div>
              <p className="font-display font-extrabold text-sm sm:text-base">
                Precisa parcelar sua mudança?
              </p>
              <p className="font-sans text-xs text-emerald-100 mt-0.5">
                Aceitamos cartões de crédito e parcelamos em até <b>6x SEM JUROS</b> com a menor taxa do mercado regional.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleSitelinkWhatsapp('Mudança Parcelada', 'Olá, gostaria de fazer um orçamento de mudança residencial e saber mais sobre o parcelamento sem juros no cartão de crédito!')}
            className="w-full md:w-auto bg-white text-emerald-950 hover:bg-slate-50 font-sans font-bold text-xs py-2.5 px-5 rounded-xl transition-all cursor-pointer shadow-sm shrink-0 uppercase tracking-wider"
          >
            Fazer Simulação
          </button>
        </div>

        {/* Dynamic Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'Todos os Serviços' },
            { id: 'residencial', label: 'Mudança Residencial' },
            { id: 'comercial', label: 'Mobiliário Comercial' },
            { id: 'carreto', label: 'Fretes e Carretos' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4.5 py-2 rounded-xl text-xs font-sans font-bold transition-all cursor-pointer ${
                activeTab === tab.id 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Showcase List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {filteredOptions.map(srv => {
            const defaultMsg = `Olá Lima! Solicito orçamento para ${srv.title} saindo da região de Santa Bárbara ou Americana.`;
            return (
              <div 
                key={srv.id} 
                className="bg-white rounded-3xl border border-slate-150 p-6 sm:p-8 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group relative"
              >
                <div>
                  <div className="flex items-start justify-between mb-5">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full border border-emerald-100">
                      {srv.loadType}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">Preço Base: R$ {srv.basePrice}</span>
                  </div>
                  
                  <h3 className="font-display font-black text-xl text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {srv.description}
                  </p>

                  {/* Highlights Bullet list */}
                  <ul className="flex flex-col gap-3.5 mb-8 border-t border-slate-100 pt-5">
                    <li className="flex items-start gap-2 text-xs font-sans text-slate-600">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Sinalização com fitas frágeis inclusas</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs font-sans text-slate-600">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Seguro de carga garantido durante transporte</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs font-sans text-slate-600">
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Motorista local com alta aprovação</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
                  <button
                    onClick={() => handleSitelinkWhatsapp(srv.title, defaultMsg)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Solicitar pelo Whatsapp
                  </button>
                  <button
                    onClick={onQuoteClick}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-sans font-medium text-xs py-3 rounded-xl transition-all cursor-pointer"
                  >
                    Estimar Preço Online
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why choose Residential Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-150 max-w-4xl mx-auto shadow-sm">
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 mb-6 flex items-center gap-2">
            <span className="p-1.5 bg-emerald-100 text-emerald-700 rounded-xl">🔒</span>
            Como Protegemos Seus Itens na Mudança Completa?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="font-display font-extrabold text-sm text-emerald-700 block mb-1">01. Embalagem Dedicada</span>
              <p className="font-sans text-xs text-slate-600 leading-relaxed">
                Utilizamos plástico bolha profissional de alta gramatura para envolver sofás, TVs e eletrodomésticos, cortando todo risco de arranhões no transporte.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="font-display font-extrabold text-sm text-emerald-700 block mb-1">02. Acomodação no Caminhão</span>
              <p className="font-sans text-xs text-slate-600 leading-relaxed">
                Nossos caminhões têm o baú isolado e revestido de mantas grossas de algodão. Os itens são fixados com amarras e catracas industriais de alta resistência.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="font-display font-extrabold text-sm text-emerald-700 block mb-1">03. Entrega Monitorada</span>
              <p className="font-sans text-xs text-slate-600 leading-relaxed">
                Motorista experiente com vias planejadas e desvios de buracos para proteger louças, vidros e móveis mais sensíveis durante curvas regionais.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ============================================================================
   2. FLEET SHOWCASE PAGE (for /frota sitelink)
   ============================================================================ */
export function FleetPage() {
  const fleetInfo = [
    {
      id: 'fiorino',
      name: 'Fiorino Furgão',
      desc: 'Ideal para mercadorias compactas, eletrodomésticos isolados, pequenas compras ou carretos rápidos.',
      volume: '3.2 m³',
      capacity: 'Até 650 kg',
      dimensions: '1.60m (C) x 1.20m (L) x 1.10m (A)',
      items: ['Geladeira ou Fogão + Maquina de Lavar', 'Até 12 caixas organizadoras de papelão', 'Malas de viagem e pequenas cômodas avulsas'],
      urgency: 'Excelente agilidade urbana para entregas em bairros de Americana e Santa Bárbara'
    },
    {
      id: 'hr_truck',
      name: 'Caminhonete HR Baú',
      desc: 'Veículo médio perfeito para mudanças de salas, quitinetes de estudantes ou escritórios menores sem complicação de restrição oficial de caminhões grandes.',
      volume: '8.5 m³',
      capacity: 'Até 1.500 kg',
      dimensions: '2.90m (C) x 1.80m (L) x 1.90m (A)',
      items: ['Estante média + Sofa de 3 lugares', 'Cama box casal + Guarda-roupa 4 portas desmontado', 'Até 25 caixas grandes ou malas fechadas'],
      urgency: 'Autorizada a circular livremente e estacionar de forma fácil na área central'
    },
    {
      id: 'caminhao_bau',
      name: 'Caminhão Baú de Mudanças Grande',
      desc: 'O rei das mudanças completas de casas, sobrados ou complexos empresariais. Amplo espaço vertical com fixadores e revestido com feltro protetor.',
      volume: '24 m³ a 36 m³',
      capacity: 'Até 4.000 kg',
      dimensions: '5.50m (C) x 2.20m (L) x 2.40m (A)',
      items: ['Mobiliário completo de casa com 3 quartos', 'Todos os eletrodomésticos + caixas organizadoras', 'Jogos de poltronas, mesas de jantar, espelhos grandes'],
      urgency: 'Ideal para mudanças intermunicipais ou interestaduais seguras com ajudantes extras'
    }
  ];

  return (
    <div className="pt-24 pb-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-sm border border-emerald-200">
            <Truck className="h-4 w-4 text-emerald-600 animate-pulse" />
            Nossa Frota Verificada
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
            Caminhões e Utilitários <span className="text-emerald-600">Sob Medida</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-550 mt-3 max-w-xl mx-auto">
            Dispomos de veículos próprios modernos, rastreados e em conformidade mecânica para carregar de forma impecável o seu bem.
          </p>
        </div>

        {/* Fleet listing block */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16 animate-fade-in">
          {fleetInfo.map(vehicle => (
            <div 
              key={vehicle.id} 
              className="bg-white rounded-3xl border border-slate-150 p-6 flex flex-col justify-between hover:shadow-xl hover:border-emerald-500/25 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Decorative side accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div>
                <h3 className="font-display font-black text-xl text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {vehicle.name}
                </h3>
                <p className="font-sans text-xs text-slate-500 font-semibold uppercase tracking-wider mb-4 border-b border-slate-100 pb-3">
                  {vehicle.capacity} • {vehicle.volume}
                </p>
                <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {vehicle.desc}
                </p>

                {/* Dimensions badge style */}
                <div className="bg-slate-50 rounded-2xl p-4 mb-6 border border-slate-100">
                  <span className="block font-sans text-[10px] font-bold text-slate-400 uppercase mb-2">Medidas de Carga Inclusas:</span>
                  <p className="font-mono text-xs text-slate-800 font-semibold">{vehicle.dimensions}</p>
                </div>

                {/* Items to Transport */}
                <div className="mb-6">
                  <span className="block font-sans text-[10px] font-bold text-slate-400 uppercase mb-3">Recomendado para levar:</span>
                  <ul className="flex flex-col gap-2.5">
                    {vehicle.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs font-sans text-slate-600">
                        <span className="text-emerald-500 shrink-0">✔</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="border-t border-slate-100 pt-5 mt-6">
                <p className="font-sans text-[11px] text-emerald-800 bg-emerald-50/50 p-3 rounded-xl mb-4 leading-relaxed border border-emerald-100/55">
                  💡 <b>Vantagem:</b> {vehicle.urgency}
                </p>
                
                <button
                  onClick={() => handleSitelinkWhatsapp(vehicle.name, `Olá Lima! Solicito orçamento para transporte com o veículo ${vehicle.name}. Posso detalhar o que preciso levar.`)}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-sans font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <MessageSquare className="h-4 w-4" />
                  Reservar este Veículo
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Local authority notice */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="bg-emerald-600 p-3 rounded-2xl shrink-0 mt-0.5">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display font-extrabold text-base sm:text-lg">Frota Própria Autorizada e Segura</h4>
              <p className="font-sans text-xs text-slate-450 mt-1 max-w-xl leading-relaxed">
                Todas as nossas faturas aceitam pagamento online via link blindado ou diretamente com nossa maquinha em até 6x sem juro. Garantimos manutenções preventivas quinzenais em nossos eixos.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleSitelinkWhatsapp('Chamar Frota', 'Olá, gostaria de falar com o Lima sobre disponibilidade de caminhões para mudança residencial na minha região.')}
            className="w-full md:w-auto bg-white text-slate-900 hover:bg-slate-100 font-sans font-bold text-xs py-3.5 px-6 rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
          >
            Chamar Frota Completa
          </button>
        </div>

      </div>
    </div>
  );
}

/* ============================================================================
   3. PAYMENT INFO & PROCEDURES PAGE (for /pagamento sitelink)
   ============================================================================ */
export function PaymentPage() {
  return (
    <div className="pt-24 pb-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-sm border border-emerald-200">
            <CreditCard className="h-3.5 w-3.5 text-emerald-600" />
            Condições de Pagamento Facilitadas
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
            Pagamento em até <span className="text-emerald-600">6x Sem Juros</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-550 mt-3 max-w-xl mx-auto">
            Sem burocracia e com total transparência. Aceitamos cartões de crédito de todas as bandeiras para faturar seu carreto regional.
          </p>
        </div>

        {/* Master Visual Credit Card and Terms Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12 items-stretch">
          
          {/* Card Left: Installments Terms Detail Card */}
          <div className="bg-gradient-to-br from-emerald-950 to-emerald-850 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-emerald-700/20 relative overflow-hidden">
            
            {/* Visual Credit Card Accent Backdrop */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
            
            <div>
              <div className="flex items-center gap-2 bg-emerald-700/35 border border-emerald-500/25 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest self-start w-fit mb-6">
                <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                Facilidade Premium
              </div>

              <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-none mb-4">
                6x Sem Juros
              </h2>
              <p className="font-sans text-xs text-emerald-150 leading-relaxed mb-6">
                Mudança é um momento de muitos custos planejados ou imprevistos. Para que você mude sem apertar o bolso, a <b>Lima Transportes</b> parcela qualquer serviço no cartão em até 6 parcelas idênticas e totalmente sem nenhum acréscimo.
              </p>

              {/* Payment Methods Bullet */}
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2.5 text-xs text-emerald-100">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><b>Maquininha no local:</b> Pague no fim do frete.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-emerald-100">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><b>Link seguro:</b> Parcele à distância pelo WhatsApp.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-emerald-100">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><b>5% de Desconto extra:</b> No pagamento via PIX ou dinheiro.</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs text-emerald-100">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><b>Faturamento PJ:</b> Mudança comercial via boleto sob consulta.</span>
                </li>
              </ul>
            </div>

            {/* Credit Card brand logos */}
            <div className="mt-8 pt-6 border-t border-emerald-800/60 flex flex-col gap-2.5">
              <span className="font-sans text-[10px] font-bold text-emerald-300 uppercase tracking-wider font-semibold">Bandeiras aceitas no local:</span>
              <div className="flex flex-wrap gap-2 text-[10px] font-mono uppercase bg-emerald-900/60 p-2.5 rounded-xl border border-emerald-800 text-emerald-100 justify-around">
                <span className="font-bold text-xs tracking-tight text-white">VISA</span>
                <span className="font-bold text-xs tracking-tight text-white">MASTER</span>
                <span className="font-bold text-xs tracking-tight text-white">ELO</span>
                <span className="font-bold text-xs tracking-tight text-white">AMEX</span>
                <span className="font-bold text-xs tracking-tight text-white">HIPER</span>
              </div>
            </div>
            
          </div>

          {/* Card Right: Security & Transparência Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-150 shadow-md flex flex-col justify-between">
            
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="bg-emerald-50 p-2 rounded-xl text-emerald-700">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-slate-900">Segurança & Transparência</h3>
                    <p className="font-sans text-[10px] text-slate-450 uppercase tracking-widest mt-0.5 font-semibold">Sua transação 100% protegida e sem taxas ocultas</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex gap-3">
                  <div className="text-emerald-600 bg-emerald-50 h-7 w-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-800">Sem Taxas de Reserva</h4>
                    <p className="font-sans text-xs text-slate-600 mt-1">Nós não cobramos nenhum tipo de adiantamento ou taxa de reserva online para agendar seu transporte local.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="text-emerald-600 bg-emerald-50 h-7 w-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-800">Orçamentos Firmes e Claros</h4>
                    <p className="font-sans text-xs text-slate-600 mt-1">O valor acordado via WhatsApp após o envio das informações de origem e destino é o valor final que você pagará na conclusão.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="text-emerald-600 bg-emerald-50 h-7 w-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">✓</div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-800">Segurança de Dados Criptografados</h4>
                    <p className="font-sans text-xs text-slate-600 mt-1">Os links de pagamento são gerados pelas APIs Oficiais das operadoras Stone e IPag, garantindo total conformidade de dados.</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="bg-slate-50 text-slate-800 rounded-2xl p-5 border border-slate-100 mt-6 md:mt-0 animate-fade-in">
              <p className="font-sans text-xs text-slate-650 leading-relaxed mb-4">
                Precisa de um orçamento exato e sob medida para sua mudança residencial ou frete rápido na nossa região? Toque abaixo:
              </p>
              <button
                onClick={() => handleSitelinkWhatsapp('Orçamento Direto', 'Olá Lima Transportes! Gostaria de falar com vocês e obter um orçamento de mudança residencial sob medida com parcelamento de até 6x!')}
                className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold font-sans py-3 px-5 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <MessageSquare className="h-4.5 w-4.5 animate-pulse" />
                Pedir Orçamento Exclusivo
              </button>
            </div>

          </div>
          
        </div>

      </div>
    </div>
  );
}

/* ============================================================================
   4. CONTACT & DETAILED FAQ COVERAGE PAGE (for /contato sitelink)
   ============================================================================ */
export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    originCity: 'Santa Bárbara d\'Oeste',
    destCity: 'Americana',
    details: ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Por favor, preencha o Nome e o WhatsApp para prosseguir!');
      return;
    }
    setSubmitted(true);

    const message = `Olá Lima! Solicito orçamento rápído iniciado pelo formulário do site:
- *Nome:* ${formData.name}
- *Telefone:* ${formData.phone}
- *Retirar em:* ${formData.originCity}
- *Entregar em:* ${formData.destCity}
- *Móveis/Detalhes:* ${formData.details || 'A combinar'}

Gostaria de agendar o frete e pagar parcelado!`;

    handleSitelinkWhatsapp('Orçamento Rápido', message);
  };

  const faqs = [
    {
      q: 'Quais regiões e cidades vocês atendem na região?',
      a: 'Nossa base principal de saída imediata fica em Santa Bárbara d\'Oeste e Americana (SP). Atendemos diariamente com fretes rápidos e mudanças todas as cidades vizinhas: Nova Odessa, Sumaré, Limeira, Hortolândia, Piracicaba, Paulínia e Campinas, bem como rotas diretas para capital (São Paulo) e toda a faixa litorânea do estado.'
    },
    {
      q: 'Vocês levam ajudante para realizar o carregamento?',
      a: 'Sim! Oferecemos opções completas. O cliente pode contratar apenas o motorista caso ajude na carga / tenha ajudantes próprios (opção econômica) ou contratar motorista + 1 ajudante extra, ou motorista + 2 ajudantes robustos para carregar móveis pesados por andares de escadas sem dor de cabeça.'
    },
    {
      q: 'Como funciona o parcelamento de mudanças em até 6x?',
      a: 'O parcelamento pode ser feito na maquininha física que o motorista leva até você na entrega dos móveis, ou de forma antecipada por link seguro gerado pelo WhatsApp. Você pode dividir em até 6x sem juro de qualquer bandeira de crédito emitida nacionalmente.'
    },
    {
      q: 'Quais tipos de móveis exigem cuidados ou desmontagem?',
      a: 'Recomendamos que eletrônicos sensíveis, louças finas ou pertences pessoais valiosos sejam organizados em malas próprias pelo cliente. Guarda-roupas de grande porte e painéis amplos de TV devem estar desmontados previamente para garantir que passem por corredores e portas estreitas com facilidade.'
    }
  ];

  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  return (
    <div className="pt-24 pb-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-sm border border-emerald-200">
            <Phone className="h-3.5 w-3.5 text-emerald-600" />
            Central de Atendimento Direto
          </span>
          <h1 className="font-display font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
            Solicite um <span className="text-emerald-600">Orçamento Grátis</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-550 mt-3 max-w-xl mx-auto">
            Escolha o canal ideal de contato. Envie seus dados para receber o retorno em menos de 10 minutos com o melhor preço regional garantido.
          </p>
        </div>

        {/* Contact Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto mb-16 items-start">
          
          {/* Left Panel: Direct channels & Quick FAQ */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-slate-900 text-white rounded-3xl p-6.5 border border-slate-800">
              <h3 className="font-display font-extrabold text-base text-white mb-4">Contatos Imediatos</h3>
              
              <div className="flex flex-col gap-4">
                <a 
                  href="https://wa.me/5519989258554" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 bg-emerald-900/40 hover:bg-emerald-900/60 p-4 rounded-xl border border-emerald-500/20 transition-all group"
                >
                  <div className="bg-emerald-600 text-white p-2.5 rounded-xl group-hover:scale-105 transition-transform">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-emerald-300 uppercase tracking-widest leading-none mb-1">WhatsApp direto</span>
                    <span className="block font-sans text-sm font-extrabold text-white">(19) 98925-8554</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-emerald-400 ml-auto" />
                </a>

                <a 
                  href="tel:19989258554"
                  className="flex items-center gap-4 bg-slate-850 hover:bg-slate-800 p-4 rounded-xl border border-slate-750 transition-all group"
                >
                  <div className="bg-slate-700 text-white p-2.5 rounded-xl group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Telefone Fixo / Celular</span>
                    <span className="block font-sans text-sm font-extrabold text-white">(19) 98925-8554</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 ml-auto" />
                </a>
              </div>

              {/* Installment Badge visual inside contacts */}
              <div className="mt-5 bg-emerald-950 border border-emerald-900 rounded-xl p-3 text-xs text-emerald-300 font-sans leading-relaxed flex items-center gap-2.5">
                <span className="text-xl">💳</span>
                <span>Aceitamos cartões de crédito em até 6x sem juros! Peça sua simulação no WhatsApp.</span>
              </div>
            </div>

            {/* Coverage Areas Highlights */}
            <div className="bg-white rounded-3xl p-6.5 border border-slate-150">
              <h3 className="font-display font-extrabold text-base text-slate-900 mb-3 flex items-center gap-2">
                <span className="p-1 bg-emerald-100 text-emerald-800 rounded text-xs">📍</span>
                Base de Operação Regional
              </h3>
              <p className="font-sans text-xs text-slate-600 leading-relaxed mb-4">
                Atuamos em todos os bairros de Santa Bárbara e Americana:
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-sans font-medium text-slate-700">
                <span className="bg-slate-50 p-2 rounded-lg border border-slate-100">✔ Zona Leste (Jd. Europa, Mollon)</span>
                <span className="bg-slate-50 p-2 rounded-lg border border-slate-100">✔ Cidade Nova / Planalto</span>
                <span className="bg-slate-50 p-2 rounded-lg border border-slate-100">✔ Vila Frezzarin / Ipiranga</span>
                <span className="bg-slate-50 p-2 rounded-lg border border-slate-100">✔ Centro de SBO / Americana</span>
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Submission Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-150 p-6 sm:p-8 shadow-sm">
            <h3 className="font-display font-black text-xl text-slate-900 mb-2">Inicie Seu Orçamento</h3>
            <p className="font-sans text-xs sm:text-sm text-slate-500 mb-6 font-medium">Os campos com estrela ajudam a adiantar o cálculo preciso do ajudante e combustível.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block font-sans text-xs font-bold text-slate-800 uppercase mb-1">Seu Nome Completo *</label>
                <input 
                  type="text" 
                  required
                  placeholder="Nome do solicitante da mudança"
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-bold text-slate-800 uppercase mb-1">Celular / WhatsApp *</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="(19) XXXXX-XXXX"
                    value={formData.phone} 
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans outline-none"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold text-slate-800 uppercase mb-1">Forma de Pagamento Desejada</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans outline-none text-slate-700"
                  >
                    <option value="6x">Cartão de Crédito (Até 6x Sem Juros)</option>
                    <option value="pix">PIX / Dinheiro (Com Desconto extra)</option>
                    <option value="debito">Cartão de Débito</option>
                    <option value="faturado">Faturamento PJ de Mudança Comercial</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-bold text-slate-800 uppercase mb-1">Bairro/Cidade de Origem *</label>
                  <input 
                    type="text" 
                    placeholder="Local de carregamento"
                    value={formData.originCity} 
                    onChange={(e) => setFormData({...formData, originCity: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans outline-none"
                  />
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold text-slate-800 uppercase mb-1">Bairro/Cidade de Destino *</label>
                  <input 
                    type="text" 
                    placeholder="Local de descarregamento"
                    value={formData.destCity} 
                    onChange={(e) => setFormData({...formData, destCity: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-bold text-slate-800 uppercase mb-1">Itens a serem transportados (Se souber)</label>
                <textarea 
                  rows={3}
                  placeholder="Ex: Sofa de 3 lugares, cama box, geladeira duplex e cerca de 15 caixas."
                  value={formData.details} 
                  onChange={(e) => setFormData({...formData, details: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-sans font-bold text-xs sm:text-sm py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <MessageSquare className="h-5 w-5" />
                Gerar Orçamento no WhatsApp
              </button>
            </form>
          </div>

        </div>

        {/* FAQ SECTION */}
        <div className="max-w-4xl mx-auto border-t border-slate-150 pt-16" id="contato-faq-deck">
          <h2 className="font-display font-black text-2xl text-slate-900 text-center mb-8">
            Dúvidas Frequentes sobre Fretes &amp; Mudanças
          </h2>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isExpanded = expandedFaq === index;
              return (
                <div 
                  key={index} 
                  className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-sm sm:text-base text-slate-900 cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="text-emerald-600 font-extrabold text-lg ml-4">
                      {isExpanded ? '−' : '+'}
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="p-5 pt-0 border-t border-slate-50 bg-slate-50/50 font-sans text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
