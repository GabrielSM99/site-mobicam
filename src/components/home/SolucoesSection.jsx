import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Bus, GraduationCap, Car, ChevronRight, Check } from 'lucide-react';
image: '/escolar.jpeg'

const solucoes = [
 {
   id: 'caminhoes',
   icon: Truck,
   title: 'Caminhões e Logística',
   description: 'Prevenção de sinistros, controle de carga e provas contra falsas alegações em acidentes.',
   benefits: [
     'Gravação contínua em alta definição',
     'Provas irrefutáveis em sinistros',
     'Monitoramento de carga em tempo real',
     'Redução de custos com seguro'
   ],
   image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&auto=format'
 },
 {
   id: 'onibus',
   icon: Bus,
   title: 'Ônibus e Lotações',
   description: 'Monitoramento de fluxo de passageiros e segurança do motorista com câmeras de alta definição.',
   benefits: [
     'Contagem automática de passageiros',
     'Câmeras internas e externas',
     'Monitoramento em tempo real',
     'Proteção contra vandalismo'
   ],
   image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&auto=format'
 },
 {
   id: 'escolar',
   icon: GraduationCap,
   title: 'Transporte Escolar',
   description: 'Segurança rigorosa para o transporte de crianças com monitoramento completo.',
   benefits: [
     'Câmeras de alta resolução',
     'Registro de embarque e desembarque',
     'Acesso remoto para pais',
     'Conformidade com legislação'
   ],
   image: '/escolar.jpeg' 
 },
 {
   id: 'apps',
   icon: Car,
   title: 'Apps de Transporte',
   description: 'Kits compactos com gravação interna e áudio para proteção do motorista Uber/99.',
   benefits: [
     'Kit discreto e compacto',
     'Gravação de áudio integrada',
     'Proteção da conta do motorista',
     'Provas em casos de conflito'
   ],
   image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&auto=format'
 }
];


export default function SolucoesSection() {
 const [activeTab, setActiveTab] = useState('caminhoes');
 const activeSolucao = solucoes.find(s => s.id === activeTab);


 return (
   <section id="solucoes" className="relative py-32" style={{ backgroundColor: '#1A1A1A' }}>
     {/* Background accent */}
     <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
       style={{ background: 'linear-gradient(to left, rgba(212,161,30,0.08), transparent)' }} />
    
     <div className="max-w-7xl mx-auto px-6 lg:px-8">
       {/* Section header */}
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 0.8 }}
         className="mb-16"
       >
         <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#D4A11E' }}>
           Sistemas de Monitoramento
         </span>
         <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
           CFTV Veicular
         </h2>
         <p className="mt-6 text-neutral-400 max-w-2xl text-lg">
           Soluções completas de monitoramento para cada tipo de operação.
         </p>
       </motion.div>


       <div className="grid lg:grid-cols-12 gap-12">
         {/* Tabs */}
         <div className="lg:col-span-4">
           <div className="space-y-3">
             {solucoes.map((solucao, index) => (
               <motion.button
                 key={solucao.id}
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: index * 0.1 }}
                 onClick={() => setActiveTab(solucao.id)}
                 className="w-full flex items-center gap-4 p-5 rounded-2xl text-left transition-all duration-300 border"
                 style={activeTab === solucao.id ? {
                   background: 'linear-gradient(to right, rgba(212,161,30,0.25), rgba(212,161,30,0.12))',
                   borderColor: 'rgba(212,161,30,0.4)'
                 } : {
                   backgroundColor: 'rgba(26,26,26,0.5)',
                   borderColor: '#3A3A3A'
                 }}
                 onMouseEnter={(e) => {
                   if (activeTab !== solucao.id) {
                     e.currentTarget.style.borderColor = '#2D2D2D';
                   }
                 }}
                 onMouseLeave={(e) => {
                   if (activeTab !== solucao.id) {
                     e.currentTarget.style.borderColor = '#3A3A3A';
                   }
                 }}
               >
                 <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                   style={activeTab === solucao.id ? {
                     backgroundColor: '#D4A11E',
                     color: '#1A1A1A'
                   } : {
                     backgroundColor: '#3A3A3A',
                     color: '#6B7280'
                   }}>
                   <solucao.icon className="w-6 h-6" />
                 </div>
                 <div className="flex-1">
                   <h3 className={`font-semibold transition-colors ${
                     activeTab === solucao.id ? 'text-white' : 'text-neutral-300'
                   }`}>
                     {solucao.title}
                   </h3>
                 </div>
                 <ChevronRight className="w-5 h-5 transition-all"
                   style={{
                     color: activeTab === solucao.id ? '#D4A11E' : '#525252',
                     transform: activeTab === solucao.id ? 'translateX(4px)' : 'translateX(0)'
                   }} />
               </motion.button>
             ))}
           </div>
         </div>


         {/* Content */}
         <div className="lg:col-span-8">
           <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               transition={{ duration: 0.4 }}
               className="relative"
             >
               {/* Image */}
               <div className="relative rounded-3xl overflow-hidden mb-8 aspect-video">
                 <img
                   src={activeSolucao.image}
                   alt={activeSolucao.title}
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0"
                   style={{ background: 'linear-gradient(to top, #1A1A1A, rgba(26,26,26,0.2), transparent)' }} />
                
                 {/* Title overlay */}
                 <div className="absolute bottom-0 left-0 right-0 p-8">
                   <h3 className="text-3xl font-bold text-white mb-2">
                     {activeSolucao.title}
                   </h3>
                   <p className="text-neutral-300 text-lg">
                     {activeSolucao.description}
                   </p>
                 </div>
               </div>


               {/* Benefits */}
               <div className="grid sm:grid-cols-2 gap-4">
                 {activeSolucao.benefits.map((benefit, index) => (
                   <motion.div
                     key={benefit}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: index * 0.1 }}
                     className="flex items-center gap-3 p-4 rounded-xl border"
                     style={{ backgroundColor: 'rgba(26,26,26,0.5)', borderColor: '#3A3A3A' }}
                   >
                     <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                       style={{ backgroundColor: 'rgba(212,161,30,0.25)' }}>
                       <Check className="w-4 h-4" style={{ color: '#D4A11E' }} />
                     </div>
                     <span className="text-neutral-300">{benefit}</span>
                   </motion.div>
                 ))}
               </div>
             </motion.div>
           </AnimatePresence>
         </div>
       </div>
     </div>
   </section>
 );
}
