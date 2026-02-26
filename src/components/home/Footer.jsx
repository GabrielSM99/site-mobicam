import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target } from 'lucide-react';


export default function Footer() {
 return (
   <footer className="relative py-16 border-t"
     style={{ backgroundColor: '#1A1A1A', borderColor: '#3A3A3A' }}>
     <div className="max-w-7xl mx-auto px-6 lg:px-8">
       {/* Mission banner */}
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.8 }}
         className="mb-16 p-8 rounded-3xl border"
         style={{
           background: 'linear-gradient(to right, rgba(212,161,30,0.15), rgba(230,182,46,0.08), rgba(212,161,30,0.12))',
           borderColor: 'rgba(212,161,30,0.3)'
         }}
       >
         <div className="flex items-center gap-4 mb-4">
           <Target className="w-8 h-8" style={{ color: '#D4A11E' }} />
           <h3 className="text-xl font-bold text-white">Objetivo 2026</h3>
         </div>
         <p className="text-neutral-300 leading-relaxed max-w-4xl">
           Nossa missão é blindar a frota dos nossos parceiros no RS, utilizando o que há de mais
           moderno em hardware, garantindo que o cliente tenha o controle total do sistema
           em suas mãos — <span className="font-medium" style={{ color: '#E6B62E' }}>sem letras miúdas, sem mensalidades
           e com suporte ao lado da sua garagem.</span>
         </p>
       </motion.div>


       {/* Footer content */}
       <div className="flex flex-col md:flex-row justify-between items-center gap-8">
         {/* Logo */}
         <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl flex items-center justify-center"
             style={{ background: 'linear-gradient(to bottom right, #D4A11E, #E6B62E)' }}>
             <Shield className="w-5 h-5" style={{ color: '#1A1A1A' }} />
           </div>
           <div>
             <span className="text-xl font-bold text-white">MOBI</span>
             <span className="text-xl font-bold bg-clip-text text-transparent"
               style={{ backgroundImage: 'linear-gradient(to right, #E6B62E, #D4A11E)' }}>CAM</span>
             <div className="text-xs text-neutral-500">Inteligência em Monitoramento</div>
           </div>
         </div>


         {/* Links */}
         <nav className="flex flex-wrap justify-center gap-8 text-sm">
           <a href="#solucoes" className="text-neutral-400 transition-colors"
             onMouseEnter={(e) => e.currentTarget.style.color = '#D4A11E'}
             onMouseLeave={(e) => e.currentTarget.style.color = ''}>
             Soluções
           </a>
           <a href="#contato" className="text-neutral-400 transition-colors"
             onMouseEnter={(e) => e.currentTarget.style.color = '#D4A11E'}
             onMouseLeave={(e) => e.currentTarget.style.color = ''}>
             Contato
           </a>
           <span className="text-neutral-600">|</span>
           <span className="text-neutral-500">Parceiro Intelbras / ClearCFTV</span>
         </nav>


         {/* Copyright */}
         <div className="text-neutral-500 text-sm">
           © 2026 Mobicam. Todos os direitos reservados.
         </div>
       </div>


       {/* Bottom accent */}
       <div className="mt-12 h-px"
         style={{ background: 'linear-gradient(to right, transparent, rgba(212,161,30,0.3), transparent)' }} />
     </div>
   </footer>
 );
}