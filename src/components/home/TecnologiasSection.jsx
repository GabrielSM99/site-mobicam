import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Radio, Globe, Server, Zap, CloudOff } from 'lucide-react';


const tecnologias = [
 {
   icon: Radio,
   title: 'Sistema 4G',
   subtitle: 'Tempo Real',
   description: 'Acesso ao vivo às imagens de qualquer lugar do mundo via servidor gratuito Intelbras.',
   features: ['Streaming em tempo real', 'Servidor gratuito Intelbras', 'Apenas custo do chip de dados'],
   color: '#D4A11E'
 },
 {
   icon: Wifi,
   title: 'Sistema Wi-Fi',
   subtitle: 'Descarregamento Automático',
   description: 'Ao entrar na garagem, o veículo descarrega automaticamente todas as gravações no servidor local.',
   features: ['Download automático', 'Sem intervenção humana', 'Sem retirada de HDs'],
   color: '#E6B62E'
 }
];


const equipamentos = [
 { icon: Server, name: 'DVRs Veiculares (MDVRs)' },
 { icon: Globe, name: 'Câmeras Visão Noturna' },
 { icon: Zap, name: 'Sensores de Fadiga' },
 { icon: CloudOff, name: 'Monitores de Cabine' }
];


export default function TecnologiasSection() {
 return (
   <section className="relative py-32 overflow-hidden" style={{ backgroundColor: '#2D2D2D' }}>
     {/* Background pattern */}
     <div className="absolute inset-0 opacity-5">
       <div className="absolute inset-0" style={{
         backgroundImage: `radial-gradient(circle at 2px 2px, rgba(212,161,30,0.6) 1px, transparent 0)`,
         backgroundSize: '40px 40px'
       }} />
     </div>


     <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
       {/* Section header */}
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.8 }}
         className="text-center mb-20"
       >
         <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#D4A11E' }}>
           Conectividade Avançada
         </span>
         <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
           Tecnologias de Ponta
         </h2>
         <p className="mt-6 text-neutral-400 max-w-2xl mx-auto text-lg">
           Duas opções de conectividade para atender às necessidades da sua operação.
         </p>
       </motion.div>


       {/* Technology cards */}
       <div className="grid md:grid-cols-2 gap-8 mb-20">
         {tecnologias.map((tech, index) => (
           <motion.div
             key={index}
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: index * 0.2 }}
             className="relative group"
           >
             <div className="absolute inset-0 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
               style={{ background: 'linear-gradient(to right, rgba(212,161,30,0.15), rgba(230,182,46,0.15))' }} />
            
             <div className="relative p-8 md:p-10 rounded-3xl border backdrop-blur-sm transition-all duration-500"
               style={{ borderColor: '#3A3A3A', backgroundColor: 'rgba(26,26,26,0.5)' }}
               onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(212,161,30,0.4)'}
               onMouseLeave={(e) => e.currentTarget.style.borderColor = '#3A3A3A'}
             >
               {/* Icon with gradient background */}
               <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                 style={{ background: `linear-gradient(to bottom right, ${tech.color}, rgba(212,161,30,0.6))` }}>
                 <tech.icon className="w-8 h-8" style={{ color: '#1A1A1A' }} />
               </div>


               {/* Title */}
               <div className="mb-4">
                 <h3 className="text-2xl font-bold text-white">{tech.title}</h3>
                 <span className="font-medium" style={{ color: '#D4A11E' }}>{tech.subtitle}</span>
               </div>


               {/* Description */}
               <p className="text-neutral-400 mb-6 leading-relaxed">
                 {tech.description}
               </p>


               {/* Features list */}
               <ul className="space-y-3">
                 {tech.features.map((feature, idx) => (
                   <li key={idx} className="flex items-center gap-3 text-neutral-300">
                     <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#D4A11E' }} />
                     {feature}
                   </li>
                 ))}
               </ul>
             </div>
           </motion.div>
         ))}
       </div>


       {/* Equipment showcase */}
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.8 }}
         className="text-center"
       >
         <h3 className="text-2xl font-bold text-white mb-8">
           Equipamentos de Alta Performance
         </h3>
         <p className="text-neutral-400 mb-10 max-w-2xl mx-auto">
           Parceria com a Intelbras e outras grandes empresas para garantir a robustez que o trecho exige.
         </p>


         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
           {equipamentos.map((equip, index) => (
             <motion.div
               key={index}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: index * 0.1 }}
               className="p-6 rounded-2xl border transition-colors group"
               style={{ backgroundColor: 'rgba(58,58,58,0.4)', borderColor: '#3A3A3A' }}
               onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(212,161,30,0.3)'}
               onMouseLeave={(e) => e.currentTarget.style.borderColor = '#3A3A3A'}
             >
               <equip.icon className="w-8 h-8 mx-auto mb-4 group-hover:scale-110 transition-transform"
                 style={{ color: '#D4A11E' }} />
               <span className="text-neutral-300 text-sm">{equip.name}</span>
             </motion.div>
           ))}
         </div>
       </motion.div>
     </div>
   </section>
 );
}