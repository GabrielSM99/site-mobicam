import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, Award, ArrowRight } from 'lucide-react';


const etapas = [
 {
   numero: '01',
   titulo: 'Implantação Técnica',
   descricao: 'Realizamos a instalação padrão nos primeiros veículos (Unidades Modelo), estabelecendo o padrão de qualidade.'
 },
 {
   numero: '02',
   titulo: 'Treinamento Prático',
   descricao: 'Capacitação hands-on da sua equipe: instalação física, configuração de software e diagnóstico de suporte.'
 },
 {
   numero: '03',
   titulo: 'Certificação',
   descricao: 'Sua equipe certificada e autônoma para dar continuidade às instalações e manutenções.'
 }
];


export default function ConsultoriaSection() {
 return (
   <section className="relative py-32" style={{ backgroundColor: '#1A1A1A' }}>
     <div className="max-w-7xl mx-auto px-6 lg:px-8">
       <div className="grid lg:grid-cols-2 gap-16 items-center">
         {/* Left content */}
         <motion.div
           initial={{ opacity: 0, x: -40 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
         >
           <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#D4A11E' }}>
             Consultoria e Treinamento
           </span>
           <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white leading-tight">
             Capacitamos sua equipe para
             <span className="block bg-clip-text text-transparent"
               style={{ backgroundImage: 'linear-gradient(to right, #E6B62E, #D4A11E)' }}>
               independência total
             </span>
           </h2>
           <p className="mt-6 text-neutral-400 text-lg leading-relaxed">
             Nosso modelo "Hand-On" transfere conhecimento para sua equipe,
             garantindo que você tenha autonomia completa sobre o sistema.
           </p>


           {/* Stats */}
           <div className="mt-10 grid grid-cols-2 gap-6">
             <div className="p-6 rounded-2xl border"
               style={{ backgroundColor: 'rgba(26,26,26,0.5)', borderColor: '#3A3A3A' }}>
               <Wrench className="w-8 h-8 mb-4" style={{ color: '#D4A11E' }} />
               <div className="text-3xl font-bold text-white">-70%</div>
               <div className="text-neutral-400 text-sm mt-1">Redução de OPEX</div>
             </div>
             <div className="p-6 rounded-2xl border"
               style={{ backgroundColor: 'rgba(26,26,26,0.5)', borderColor: '#3A3A3A' }}>
               <Award className="w-8 h-8 mb-4" style={{ color: '#D4A11E' }} />
               <div className="text-3xl font-bold text-white">100%</div>
               <div className="text-neutral-400 text-sm mt-1">Autonomia</div>
             </div>
           </div>
         </motion.div>


         {/* Right - Process steps */}
         <motion.div
           initial={{ opacity: 0, x: 40 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="relative"
         >
           {/* Connection line */}
           <div className="absolute left-8 top-12 bottom-12 w-px hidden md:block"
             style={{ background: 'linear-gradient(to bottom, #D4A11E, #E6B62E, #D4A11E)' }} />


           <div className="space-y-8">
             {etapas.map((etapa, index) => (
               <motion.div
                 key={index}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: index * 0.2 }}
                 className="relative flex gap-6 group"
               >
                 {/* Number circle */}
                 <div className="relative z-10 w-16 h-16 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                   style={{ backgroundColor: '#2D2D2D', borderColor: '#D4A11E' }}
                   onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#D4A11E'}
                   onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2D2D2D'}
                 >
                   <span className="font-bold text-lg transition-colors group-hover:text-black"
                     style={{ color: '#D4A11E' }}>
                     {etapa.numero}
                   </span>
                 </div>


                 {/* Content */}
                 <div className="flex-1 pt-3">
                   <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                     {etapa.titulo}
                     <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                       style={{ color: '#D4A11E' }} />
                   </h3>
                   <p className="text-neutral-400 leading-relaxed">
                     {etapa.descricao}
                   </p>
                 </div>
               </motion.div>
             ))}
           </div>
         </motion.div>
       </div>
     </div>
   </section>
 );
}
