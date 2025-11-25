"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Bloqueia a rolagem da página quando o menu abre
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMobileMenuOpen]);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* BARRA DE NAVEGAÇÃO FIXA */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-white/5 bg-[#020617]/90 backdrop-blur-md h-20">
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
          
          {/* LOGO */}
          <span className="font-bold text-xl md:text-2xl text-white tracking-tighter cursor-pointer z-50 select-none">
            DR.<span className="text-amber-500"> NOME OU SOBRENOME</span>
          </span>
          
          {/* MENU DESKTOP (Visível apenas em telas grandes) */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#atuacao" className="text-sm text-slate-300 hover:text-amber-400 transition-colors font-medium">Áreas de Atuação</a>
            <a href="#sobre" className="text-sm text-slate-300 hover:text-amber-400 transition-colors font-medium">O Advogado</a>
            <a href="#faq" className="text-sm text-slate-300 hover:text-amber-400 transition-colors font-medium">Dúvidas</a>
            <a href="https://wa.me/5564999999999" target="_blank" className="px-5 py-2.5 bg-slate-100 text-slate-900 rounded-lg font-bold hover:bg-amber-500 hover:text-white transition-all text-sm shadow-lg hover:shadow-amber-500/20">
              Plantão 24h
            </a>
          </div>

          {/* BOTÃO HAMBURGUER (Visível apenas em Mobile) */}
          <button 
            className="md:hidden text-white p-2 focus:outline-none transition-colors hover:text-amber-500 z-50" 
            onClick={toggleMenu} 
            aria-label={isMobileMenuOpen ? "Fechar Menu" : "Abrir Menu"}
          >
            {isMobileMenuOpen ? <X size={28} className="text-amber-500" /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* --- MENU MOBILE "FULLSCREEN" --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#020617] w-screen h-[100dvh] flex flex-col md:hidden"
          >
            {/* CABEÇALHO INTERNO DO MENU */}
            <div className="flex justify-between items-center px-6 h-20 border-b border-white/10 shrink-0 bg-[#020617]">
               <span className="font-bold text-xl text-white tracking-tighter">
                  DR.<span className="text-amber-500">SOBRENOME</span>
               </span>
               {/* Botão de fechar duplicado para UX */}
               <button onClick={closeMenu} className="text-amber-500 p-2">
                 <X size={28} />
               </button>
            </div>

            {/* LINKS CENTRALIZADOS */}
            <div className="flex-1 flex flex-col justify-center items-center gap-10 p-6 overflow-y-auto">
              <nav className="flex flex-col items-center gap-8 w-full">
                <a href="#atuacao" onClick={closeMenu} className="text-3xl font-bold text-white hover:text-amber-500 tracking-tight transition-colors">
                  Áreas de Atuação
                </a>
                <a href="#sobre" onClick={closeMenu} className="text-3xl font-bold text-white hover:text-amber-500 tracking-tight transition-colors">
                  O Advogado
                </a>
                <a href="#faq" onClick={closeMenu} className="text-3xl font-bold text-white hover:text-amber-500 tracking-tight transition-colors">
                  Dúvidas
                </a>
              </nav>

              <div className="w-16 h-1 bg-amber-500/30 rounded-full"></div>

              <a 
                href="https://wa.me/5564999999999" 
                target="_blank"
                onClick={closeMenu}
                className="w-full max-w-xs py-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-2xl font-bold text-xl shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-transform"
              >
                <MessageCircle size={28} />
                Ligar Agora (24h)
              </a>
              
              <div className="mt-auto text-slate-600 text-sm pb-4">
                © {new Date().getFullYear()} Dr. Nome Sobrenome
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}