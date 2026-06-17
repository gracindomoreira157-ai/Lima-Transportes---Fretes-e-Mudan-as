/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Truck } from 'lucide-react';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onQuoteClick: () => void;
}

export default function Navbar({ currentRoute, onNavigate, onQuoteClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (route: string) => {
    setIsOpen(false);
    onNavigate(route);
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || currentRoute !== 'home' || isOpen
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-3 cursor-pointer group"
            id="logo-brand"
          >
            <div className="bg-emerald-600 group-hover:bg-emerald-500 text-white p-2.5 rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-300">
              <Truck className="h-6 w-6 stroke-[2.2]" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 flex items-center gap-1.5 leading-none">
                LIMA
                <span className="text-emerald-600 text-xs font-semibold uppercase tracking-widest bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  Transportes
                </span>
              </span>
              <span className="block text-[10px] font-sans font-medium text-slate-500 tracking-wider uppercase mt-1">
                Fretes &amp; Mudanças
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6" id="desktop-nav">
            <button
              onClick={() => handleNavClick('home')}
              className={`font-sans font-bold text-xs sm:text-sm transition-colors cursor-pointer ${
                currentRoute === 'home' ? 'text-emerald-600' : 'text-slate-650 hover:text-emerald-600'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => handleNavClick('servicos')}
              className={`font-sans font-bold text-xs sm:text-sm transition-colors cursor-pointer ${
                currentRoute === 'servicos' ? 'text-emerald-600' : 'text-slate-650 hover:text-emerald-600'
              }`}
            >
              Serviços
            </button>
            <button
              onClick={() => handleNavClick('frota')}
              className={`font-sans font-bold text-xs sm:text-sm transition-colors cursor-pointer ${
                currentRoute === 'frota' ? 'text-emerald-600' : 'text-slate-650 hover:text-emerald-600'
              }`}
            >
              Nossa Frota
            </button>
            <button
              onClick={() => handleNavClick('pagamento')}
              className={`font-sans font-bold text-xs sm:text-sm transition-colors cursor-pointer flex items-center gap-1 ${
                currentRoute === 'pagamento' ? 'text-emerald-600' : 'text-slate-650 hover:text-emerald-600'
              }`}
            >
              🔒 Parcelamento 6x
            </button>
            <button
              onClick={() => handleNavClick('contato')}
              className={`font-sans font-bold text-xs sm:text-sm transition-colors cursor-pointer ${
                currentRoute === 'contato' ? 'text-emerald-600' : 'text-slate-650 hover:text-emerald-600'
              }`}
            >
              Contato &amp; Orçamento
            </button>
          </nav>

          {/* Desktop Call Action */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:19989258554"
              className="hidden lg:flex items-center gap-1.5 text-slate-700 hover:text-emerald-600 font-sans text-sm font-semibold transition-colors"
            >
              <Phone className="h-4 w-4" />
              (19) 98925-8554
            </a>
            <button
              id="nav-cta-whatsapp"
              onClick={onQuoteClick}
              className="font-sans font-bold text-xs lg:text-sm bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/10 hover:shadow-emerald-600/20 transition-all cursor-pointer flex items-center gap-2"
            >
              <Phone className="h-4 w-4" />
              Falar com o Lima
            </button>
          </div>

          {/* Mobile Hamburguer */}
          <div className="flex md:hidden">
            <button
              id="menu-toggle-button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 z-40 bg-white border-b border-slate-200 shadow-2xl max-h-[85vh] overflow-y-auto" id="mobile-drawer">
          <div className="px-6 py-6 flex flex-col gap-5">
            <button
              onClick={() => handleNavClick('home')}
              className="text-left font-display font-semibold text-lg text-slate-800 hover:text-emerald-600 py-2 border-b border-slate-100 cursor-pointer"
            >
              Início
            </button>
            <button
              onClick={() => handleNavClick('servicos')}
              className="text-left font-display font-semibold text-lg text-slate-800 hover:text-emerald-600 py-2 border-b border-slate-100 cursor-pointer"
            >
              Serviços de Mudança
            </button>
            <button
              onClick={() => handleNavClick('frota')}
              className="text-left font-display font-semibold text-lg text-slate-800 hover:text-emerald-600 py-2 border-b border-slate-100 cursor-pointer"
            >
              Nossa Frota
            </button>
            <button
              onClick={() => handleNavClick('pagamento')}
              className="text-left font-display font-semibold text-lg text-slate-800 hover:text-emerald-600 py-2 border-b border-slate-100 cursor-pointer flex items-center gap-1.5"
            >
              💳 Preços &amp; Parcelamento 6x
            </button>
            <button
              onClick={() => handleNavClick('contato')}
              className="text-left font-display font-semibold text-lg text-slate-800 hover:text-emerald-600 py-2 border-b border-slate-100 cursor-pointer"
            >
              Contato &amp; Orçamento
            </button>

            <div className="flex flex-col gap-3 mt-4">
              <a
                href="https://wa.me/5519989258554?text=Olá%20Lima%20Transportes!%20Gostaria%20de%20fazer%20um%20orçamento."
                target="_blank"
                rel="noreferrer"
                className="w-full text-center font-sans font-bold bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2 touch-target"
              >
                <Phone className="h-5 w-5" />
                Chamar no WhatsApp (19) 98925-8554
              </a>
              <a
                href="tel:19989258554"
                className="w-full text-center font-sans font-medium hover:bg-slate-50 text-slate-700 py-3 rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-2 touch-target"
              >
                Ligação Telefônica Direta
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
