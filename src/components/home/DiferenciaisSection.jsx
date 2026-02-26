import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Users, Wallet } from 'lucide-react';


const diferenciais = [
 {
   icon: MapPin,
   title: 'DNA Gaúcho',
   description: 'Suporte local e agilidade que empresas de outros estados não conseguem oferecer no RS. Estamos ao lado da sua garagem.',
   highlight: 'Atendimento Regional'
 },
 {
   icon: Users,
   title: 'Modelo de Autonomia',
   description: 'Não apenas instalamos; treinamos o seu time. Ensinamos seu funcionário a instalar e dar manutenção, reduzindo drasticamente seu custo operacional.',
   highlight: 'Redução de OPEX'
 },
 {
   icon: Wallet,
   title: 'Custo Zero de Software',
   description: 'Utilizamos o ecossistema gratuito e atualizado por parceiros. Você é dono dos seus dados, sem taxas mensais de plataforma.',
   highlight: 'Sem Mensalidades'
 }
];


export default function DiferenciaisSection() {
 return (
   <section className="relative py-32" style={{ backgroundColor: '#2D2D2D' }}>
     {/* Decorative elements */}
     <div className="absolute top-0 left-0 w-full h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(212,161,30,0.3), transparent)' }} />
    
     <div className="max-w-7xl mx-auto px-6 lg:px-8">
       {/* Section header */}
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.8 }}
         className="text-center mb-20"
       >
         <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#D4A11E' }}>
           Por que escolher a Mobicam
         </span>
         <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
           Diferenciais Estratégicos
         </h2>
         <p className="mt-6 text-neutral-400 max-w-2xl mx-auto text-lg">
           Consolidamos um modelo de negócio único no Rio Grande do Sul:
           entregamos a solução completa e capacitamos sua própria equipe.
         </p>
       </motion.div>


       {/* Cards grid */}
       <div className="grid md:grid-cols-3 gap-8">
         {diferenciais.map((item, index) => (
           <motion.div
             key={index}
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: index * 0.2 }}
             className="group relative"
           >
             <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
               style={{ background: 'linear-gradient(to bottom, rgba(212,161,30,0.15), transparent)' }} />
            
             <div className="relative p-8 rounded-3xl border backdrop-blur-sm transition-all duration-500 h-full"
               style={{
                 borderColor: '#3A3A3A',
                 backgroundColor: 'rgba(26,26,26,0.6)'
               }}
               onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(212,161,30,0.4)'}
               onMouseLeave={(e) => e.currentTarget.style.borderColor = '#3A3A3A'}
             >
               {/* Icon */}
               <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                 style={{ background: 'linear-gradient(to bottom right, rgba(212,161,30,0.25), rgba(212,161,30,0.1))' }}>
                 <item.icon className="w-7 h-7" style={{ color: '#D4A11E' }} />
               </div>


               {/* Highlight badge */}
               <span className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
                 style={{ backgroundColor: 'rgba(212,161,30,0.15)', color: '#E6B62E' }}>
                 {item.highlight}
               </span>


               {/* Content */}
               <h3 className="text-xl font-semibold text-white mb-3">
                 {item.title}
               </h3>
               <p className="text-neutral-400 leading-relaxed">
                 {item.description}
               </p>


               {/* Decorative corner */}
               <div className="absolute bottom-4 right-4 w-12 h-12 border-r border-b rounded-br-2xl"
                 style={{ borderColor: 'rgba(212,161,30,0.15)' }} />
             </div>
           </motion.div>
         ))}
       </div>
     </div>
   </section>
 );
}
