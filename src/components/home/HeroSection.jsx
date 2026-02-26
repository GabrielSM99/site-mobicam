import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Shield, Truck, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';


export default function HeroSection() {
 const scrollToContact = () => {
   document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
 };


 const scrollToSolucoes = () => {
   document.getElementById('solucoes')?.scrollIntoView({ behavior: 'smooth' });
 };


 return (
   <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
     {/* Background with gradient overlay */}
     <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 50%, #1A1A1A 100%)' }} />
    
     {/* Animated gold accent lines */}
     <div className="absolute inset-0 overflow-hidden">
       <motion.div
         initial={{ opacity: 0, x: -100 }}
         animate={{ opacity: 0.15, x: 0 }}
         transition={{ duration: 2, ease: "easeOut" }}
         className="absolute top-1/4 left-0 w-96 h-px"
         style={{ background: 'linear-gradient(to right, #D4A11E, transparent)' }}
       />
       <motion.div
         initial={{ opacity: 0, x: 100 }}
         animate={{ opacity: 0.15, x: 0 }}
         transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
         className="absolute top-1/3 right-0 w-72 h-px"
         style={{ background: 'linear-gradient(to left, #D4A11E, transparent)' }}
       />
       <motion.div
         initial={{ opacity: 0, y: 100 }}
         animate={{ opacity: 0.1, y: 0 }}
         transition={{ duration: 2, ease: "easeOut", delay: 0.6 }}
         className="absolute bottom-1/4 left-1/4 w-px h-48"
         style={{ background: 'linear-gradient(to top, #D4A11E, transparent)' }}
       />
     </div>


     {/* Grid pattern overlay */}
     <div
       className="absolute inset-0 opacity-[0.03]"
       style={{
         backgroundImage: `linear-gradient(rgba(212,161,30,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(212,161,30,0.4) 1px, transparent 1px)`,
         backgroundSize: '50px 50px'
       }}
     />


     <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
       {/* Logo/Brand */}
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8 }}
         className="mb-8"
       >
         <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
           style={{
             borderColor: 'rgba(212,161,30,0.3)',
             backgroundColor: 'rgba(212,161,30,0.1)',
             color: '#E6B62E'
           }}>
           <Shield className="w-4 h-4" />
           Segurança Inteligente para Frotas
         </span>
       </motion.div>


       {/* Main heading */}
       <motion.h1
         initial={{ opacity: 0, y: 40 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.2 }}
         className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
       >
         <span className="text-white">MOBI</span>
         <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(to right, #E6B62E, #D4A11E, #B88B1A)' }}>CAM</span>
       </motion.h1>


       <motion.p
         initial={{ opacity: 0, y: 40 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.4 }}
         className="mt-6 text-xl md:text-2xl text-neutral-400 max-w-3xl mx-auto font-light"
       >
         Inteligência em Monitoramento Embarcado
       </motion.p>


       <motion.p
         initial={{ opacity: 0, y: 40 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.5 }}
         className="mt-4 text-lg text-neutral-500 max-w-2xl mx-auto"
       >
         Transformamos tecnologia em economia real para o transportador gaúcho.
         Solução completa, sem mensalidades, com suporte local.
       </motion.p>


       {/* CTA Buttons */}
       <motion.div
         initial={{ opacity: 0, y: 40 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.6 }}
         className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
       >
         <Button
           onClick={scrollToContact}
           className="font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105"
           style={{
             background: 'linear-gradient(to right, #D4A11E, #E6B62E)',
             color: '#1A1A1A',
             boxShadow: '0 0 20px rgba(212,161,30,0.3)'
           }}
           onMouseEnter={(e) => {
             e.currentTarget.style.background = 'linear-gradient(to right, #E6B62E, #D4A11E)';
             e.currentTarget.style.boxShadow = '0 0 30px rgba(212,161,30,0.5)';
           }}
           onMouseLeave={(e) => {
             e.currentTarget.style.background = 'linear-gradient(to right, #D4A11E, #E6B62E)';
             e.currentTarget.style.boxShadow = '0 0 20px rgba(212,161,30,0.3)';
           }}
         >
           Solicitar Proposta
         </Button>
         <Button
           onClick={scrollToSolucoes}
           variant="outline"
           className="px-8 py-6 text-lg rounded-full transition-all duration-300"
           style={{
             borderColor: '#3A3A3A',
             color: '#E6B62E',
             backgroundColor: 'transparent'
           }}
           onMouseEnter={(e) => {
             e.currentTarget.style.borderColor = '#D4A11E';
             e.currentTarget.style.backgroundColor = 'rgba(212,161,30,0.1)';
           }}
           onMouseLeave={(e) => {
             e.currentTarget.style.borderColor = '#3A3A3A';
             e.currentTarget.style.backgroundColor = 'transparent';
           }}
         >
           Conhecer Soluções
         </Button>
       </motion.div>


       {/* Stats */}
       <motion.div
         initial={{ opacity: 0, y: 40 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.8, delay: 0.8 }}
         className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
       >
         {[
           { icon: Truck, label: 'Frotas Protegidas', value: '500+' },
           { icon: Eye, label: 'Câmeras Instaladas', value: '2.000+' },
           { icon: Shield, label: 'Anos de Experiência', value: '10+' },
         ].map((stat, index) => (
           <div key={index} className="text-center">
             <stat.icon className="w-6 h-6 mx-auto mb-2" style={{ color: '#D4A11E' }} />
             <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
             <div className="text-xs md:text-sm text-neutral-500 mt-1">{stat.label}</div>
           </div>
         ))}
       </motion.div>
     </div>


     {/* Scroll indicator */}
     <motion.div
       initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       transition={{ delay: 1.5, duration: 1 }}
       className="absolute bottom-8 left-1/2 -translate-x-1/2"
     >
       <motion.div
         animate={{ y: [0, 8, 0] }}
         transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
         className="flex flex-col items-center gap-2 text-neutral-600"
       >
         <span className="text-xs uppercase tracking-widest">Scroll</span>
         <ChevronDown className="w-5 h-5" />
       </motion.div>
     </motion.div>
   </section>
 );
}

