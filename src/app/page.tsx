"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Scale, Clock, MapPin, MessageCircle, 
  CheckCircle2, FileSearch, Gavel, ChevronDown, Star
} from 'lucide-react';
import Header from '@/components/Header'; // Importando o Header que criamos acima

// --- DADOS ESTRUTURADOS PARA SEO (SCHEMA.ORG) ---
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  "name": "Dr. Nome Sobrenome | Advocacia Criminal",
  "image": "https://seusite.adv.br/foto-advogado.jpg",
  "description": "Advogado Criminalista especialista em flagrantes, custódia e tribunal do júri em Itumbiara e Sul de Goiás.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Av. Beira Rio, 1000",
    "addressLocality": "Itumbiara",
    "addressRegion": "GO",
    "postalCode": "75500-000",
    "addressCountry": "BR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -18.42,
    "longitude": -49.21
  },
  "url": "https://seusite.adv.br",
  "telephone": "+5564999999999",
  "priceRange": "$$$"
};

// --- COMPONENTES UI REUTILIZÁVEIS ---

const StatsCard = ({ className }: { className?: string }) => (
  <div className={`bg-slate-900/90 backdrop-blur-xl p-5 rounded-2xl border border-slate-700 shadow-2xl flex items-center gap-4 ${className}`}>
    <div className="p-3 bg-amber-500/20 rounded-full text-amber-500 shrink-0">
      <Gavel size={28}/>
    </div>
    <div className="text-left">
      <p className="font-bold text-white text-xl">+500 Casos</p>
      <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Atuados com excelência</p>
    </div>
  </div>
);

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="text-center mb-12 md:mb-16 px-4">
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-amber-500 font-bold tracking-wider text-xs md:text-sm uppercase mb-3 block"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-5xl font-bold text-slate-100 leading-tight"
    >
      {children}
    </motion.h2>
    <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-transparent mx-auto mt-6 rounded-full" />
  </div>
);

const AccordionItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-800">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left bg-transparent border-none cursor-pointer focus:outline-none group"
      >
        <span className="text-base md:text-lg font-medium text-slate-200 pr-4 group-hover:text-amber-400 transition-colors">{question}</span>
        <ChevronDown 
          className={`min-w-[20px] transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-500' : 'text-slate-500'}`} 
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: "auto" },
              collapsed: { opacity: 0, height: 0 }
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-slate-400 leading-relaxed text-sm md:text-base">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StepCard = ({ number, title, desc }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="relative p-6 bg-slate-900/50 border border-slate-800 rounded-2xl backdrop-blur-sm"
  >
    <div className="absolute -top-4 -left-4 w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-amber-600/20">
      {number}
    </div>
    <h3 className="mt-4 text-xl font-semibold text-slate-100 mb-2">{title}</h3>
    <p className="text-slate-400 text-sm">{desc}</p>
  </motion.div>
);

// --- PÁGINA PRINCIPAL ---

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-amber-500/30 overflow-x-hidden">
      
      {/* INJEÇÃO DE JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* BACKGROUND TEXTURE */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      <Header />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 z-10 overflow-hidden">
        <div className="absolute top-20 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left flex flex-col items-center md:items-start"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Plantão Criminal Itumbiara
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
              A defesa técnica que <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                garante sua liberdade.
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-slate-400 mb-8 leading-relaxed max-w-xl mx-auto md:mx-0">
              Especialista em Direito Criminal com atuação estratégica em <strong>Itumbiara e Região</strong>. 
              Não entregue seu futuro nas mãos da sorte.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8 md:mb-0">
              <a href="https://wa.me/5564999999999" className="flex items-center justify-center gap-3 px-8 py-4 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20 group w-full sm:w-auto">
                <MessageCircle className="group-hover:scale-110 transition-transform" />
                Falar com Advogado
              </a>
              <a href="#atuacao" className="flex items-center justify-center gap-3 px-8 py-4 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700 transition-all border border-slate-700 w-full sm:w-auto">
                Ver Especialidades
              </a>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="md:hidden mb-8 w-full flex justify-center"
            >
              <StatsCard className="w-full max-w-sm" />
            </motion.div>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2"><Shield size={16} className="text-amber-500"/> OAB/GO XX.XXX</div>
              <div className="flex items-center gap-2"><MapPin size={16} className="text-amber-500"/> Escritório em Itumbiara</div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8 }}
             className="relative hidden md:block"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-blue-600/10 rounded-full blur-3xl" />
            <div className="relative w-full h-[600px] bg-slate-800 rounded-3xl border border-slate-700 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <span className="text-slate-600 text-lg">Inserir Foto Profissional</span>
            </div>
            
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -left-6 z-20"
            >
              <StatsCard />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ÁREAS DE ATUAÇÃO */}
      <section id="atuacao" className="py-20 md:py-24 px-6 relative z-10 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Especialidades">Onde podemos atuar</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Flagrante 24h", icon: Clock, desc: "Atuação imediata em delegacias para garantir a legalidade da prisão e buscar a liberdade provisória." },
              { title: "Audiência de Custódia", icon: Scale, desc: "Momento crucial para definir se o acusado responderá ao processo preso ou em liberdade." },
              { title: "Defesa no Júri", icon: Gavel, desc: "Defesa técnica e oratória persuasiva para crimes contra a vida no Tribunal do Júri." },
              { title: "Investigação Defensiva", icon: FileSearch, desc: "Produção de provas a favor do cliente ainda na fase de inquérito policial." },
              { title: "Crimes Digitais", icon: Shield, desc: "Especialista em crimes cibernéticos, estelionato digital e fraudes eletrônicas." },
              { title: "Recursos", icon: CheckCircle2, desc: "Atuação nos Tribunais (TJGO, STJ e STF) para reverter decisões injustas." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5, borderColor: 'rgba(245, 158, 11, 0.3)' }}
                className="p-8 rounded-2xl bg-[#0B1121] border border-slate-800 transition-all group hover:bg-slate-900"
              >
                <item.icon className="w-10 h-10 text-amber-500 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-slate-100 mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- NOVA SEÇÃO: PROVA SOCIAL (DEPOIMENTOS) --- */}
      <section className="py-20 md:py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="O que dizem nossos clientes">Confiança e Resultados</SectionTitle>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {[
              { name: "Cliente Sigiloso", text: "Excelente profissional. Me atendeu de madrugada na delegacia com muita agilidade e resolveu a situação do meu filho. Recomendo de olhos fechados.", stars: 5 },
              { name: "J. S.", text: "Muito técnico e transparente. Explicou todo o processo criminal de forma que a gente entendesse. Conseguimos a liberdade graças à atuação dele.", stars: 5 },
              { name: "M. Oliveira", text: "O Dr. demonstra muita autoridade e conhecimento no tribunal. Senti muita segurança durante todo o processo. Profissional ímpar em Itumbiara.", stars: 5 },
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-slate-900/40 backdrop-blur-md p-8 rounded-2xl border border-white/5 relative"
              >
                {/* Estrelas */}
                <div className="flex gap-1 mb-4 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-amber-500 text-sm border border-slate-700">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">{review.name}</p>
                    <p className="text-xs text-slate-500">Avaliação verificada</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PASSO A PASSO (Methodology) */}
      <section className="py-20 md:py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <SectionTitle subtitle="Metodologia">Como funciona o atendimento</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8 mt-8">
            <StepCard number="01" title="Contato Imediato" desc="Você entra em contato pelo WhatsApp. Em casos de urgência (prisão), o atendimento é prioritário." />
            <StepCard number="02" title="Análise Estratégica" desc="Estudamos o inquérito ou processo para encontrar nulidades e falhas na acusação." />
            <StepCard number="03" title="Atuação Combativa" desc="Aplicamos a melhor tese jurídica para buscar a absolvição ou a pena mínima." />
          </div>
        </div>
      </section>

      {/* SOBRE O ADVOGADO */}
      <section id="sobre" className="py-20 md:py-24 px-6 bg-slate-900/50 border-y border-white/5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold text-white mb-6">Dr. Nome Sobrenome</h2>
            <p className="text-slate-400 mb-6 leading-relaxed text-sm md:text-base">
              Advogado Criminalista inscrito na OAB/GO sob o nº XX.XXX. Graduado pela Universidade X, com pós-graduação em Processo Penal.
            </p>
            <p className="text-slate-400 mb-8 leading-relaxed text-sm md:text-base">
              Minha atuação é pautada na <strong>discrição, técnica e coragem</strong>. Acredito que todo cidadão merece uma defesa justa e implacável contra os excessos do Estado. Conheço profundamente os bastidores do judiciário do Sul de Goiás.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                <strong className="block text-2xl text-amber-500 mb-1">10+</strong>
                <span className="text-xs text-slate-500 uppercase font-bold">Anos de Experiência</span>
              </div>
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                <strong className="block text-2xl text-amber-500 mb-1">24h</strong>
                <span className="text-xs text-slate-500 uppercase font-bold">Disponibilidade</span>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 h-[300px] md:h-[400px] bg-slate-800 rounded-2xl relative overflow-hidden group border border-slate-700">
             <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-center px-4">
               [Foto Escritório ou em Ação]
             </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <SectionTitle subtitle="Tire suas Dúvidas">Perguntas Frequentes</SectionTitle>
          <div className="space-y-2">
            <AccordionItem 
              question="O atendimento é sigiloso?" 
              answer="Absolutamente. O sigilo advogado-cliente é sagrado e protegido por lei. Nada do que for conversado sairá do nosso escritório." 
            />
            <AccordionItem 
              question="Você atende em outras cidades além de Itumbiara?" 
              answer="Sim. Atendemos em toda a região Sul de Goiás (Goiatuba, Bom Jesus, Caldas Novas) e, dependendo do caso, em todo o estado." 
            />
            <AccordionItem 
              question="Quanto custa o serviço?" 
              answer="Os honorários seguem a tabela da OAB/GO, mas variam conforme a complexidade do caso. Parcelamos e facilitamos o pagamento. O importante é não ficar sem defesa." 
            />
            <AccordionItem 
              question="Meu parente foi preso agora. O que fazer?" 
              answer="Mantenha a calma. Não fale nada na delegacia sem a presença de um advogado. Clique no botão do WhatsApp e nos chame imediatamente." 
            />
          </div>
        </div>
      </section>

      {/* --- NOVA SEÇÃO: LOCALIZAÇÃO (MAPA DARK) --- */}
      <section className="py-20 bg-slate-900/30 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          
          <div>
            <SectionTitle subtitle="Nosso Escritório">Atendimento Presencial</SectionTitle>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Localizado estrategicamente próximo ao Fórum de Itumbiara, nosso escritório oferece um ambiente seguro, discreto e confortável para discutirmos o seu caso com total sigilo.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Endereço</h4>
                  <p className="text-slate-400">Av. Beira Rio, - Setor Central<br/>Itumbiara - GO, 75500-000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Horário</h4>
                  <p className="text-slate-400">Segunda a Sexta: 08h às 18h<br/>Plantão Criminal: <span className="text-amber-500 font-bold">24 Horas</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* MAPA ESTILIZADO DARK MODE */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="h-[400px] w-full rounded-3xl overflow-hidden border border-slate-700 shadow-2xl relative bg-slate-800"
          >
            {/* O filtro CSS 'grayscale invert' converte o mapa do Google para Dark Mode automaticamente */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60447.88607106606!2d-49.25628588079685!3d-18.41916327343048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a112705b63717d%3A0xc6c766b96b341d3d!2sItumbiara%2C%20GO!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            {/* Overlay para harmonizar a cor */}
            <div className="absolute inset-0 bg-slate-900/20 pointer-events-none mix-blend-overlay"></div>
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-amber-600 to-amber-700 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl shadow-amber-900/50">
           <div className="absolute top-0 left-0 w-full h-full bg-black opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
           <div className="relative z-10">
             <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">Não espere a situação piorar.</h2>
             <p className="text-amber-100 text-base md:text-lg mb-8 max-w-2xl mx-auto">
               No Direito Criminal, o tempo é o recurso mais valioso. Uma intervenção rápida pode evitar uma condenação injusta.
             </p>
             <a href="https://wa.me/5564999999999" className="inline-flex items-center justify-center w-full md:w-auto px-8 py-4 bg-white text-amber-700 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors shadow-xl">
               <MessageCircle className="mr-2" />
               Falar com Especialista Agora
             </a>
           </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#01040f] border-t border-slate-900 pt-16 pb-8 px-6 text-sm text-slate-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-center md:text-left">
          <div className="col-span-1 md:col-span-2">
            <span className="font-bold text-2xl text-white block mb-4">DR.<span className="text-amber-500">SOBRENOME</span></span>
            <p className="max-w-xs mx-auto md:mx-0">Advocacia criminal artesanal, focada na liberdade e dignidade humana.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contato</h4>
            <ul className="space-y-2">
              <li>(64) 99999-9999</li>
              <li>contato@seuemail.com.br</li>
              <li>Av. Beira Rio, - Itumbiara, GO</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Links</h4>
            <ul className="space-y-2">
              <li><a href="#atuacao" className="hover:text-amber-500">Atuação</a></li>
              <li><a href="#sobre" className="hover:text-amber-500">Sobre</a></li>
              <li><a href="https://wa.me/5564999999999" className="hover:text-amber-500">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-900 pt-8 text-center">
          <p>© {new Date().getFullYear()} Dr. Nome Sobrenome. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON (COM EFEITO PULSE) */}
      <motion.a
        href="https://wa.me/5564999999999"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 z-50 group"
        target="_blank"
        aria-label="Falar no WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-green-500 opacity-75 animate-ping group-hover:opacity-100"></span>
        <div className="relative p-4 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center cursor-pointer transition-colors">
          <MessageCircle size={32} />
        </div>
      </motion.a>

    </div>
  );
}