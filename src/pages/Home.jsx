import React, { useState } from 'react';
import HeroSection from '@/components/home/HeroSection';
import DiferenciaisSection from '@/components/home/DiferenciaisSection';
import SolucoesSection from '@/components/home/SolucoesSection';
import TecnologiasSection from '@/components/home/TecnologiasSection';
import ConsultoriaSection from '@/components/home/ConsultoriaSection';
import ContatoSection from '@/components/home/ContatoSection';
import Footer from '@/components/home/Footer';


export default function Home() {
 return (
   <div className="min-h-screen" style={{ backgroundColor: '#1A1A1A' }}>
     <HeroSection />
     <DiferenciaisSection />
     <SolucoesSection />
     <TecnologiasSection />
     <ConsultoriaSection />
     <ContatoSection />
     <Footer />
   </div>
 );
}

