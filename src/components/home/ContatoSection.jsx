import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ContatoSection() {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    email: '',
    telefone: '',
    tipoFrota: '',
    mensagem: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Ligação real com o backend PHP na Locaweb
      const response = await fetch('/enviar-email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        
        // Reset do formulário após 3 segundos
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            nome: '',
            empresa: '',
            email: '',
            telefone: '',
            tipoFrota: '',
            mensagem: ''
          });
        }, 3000);
      } else {
        toast.error('Erro ao enviar. Por favor, tente pelo WhatsApp ou E-mail.');
      }
    } catch (error) {
      console.error('Erro de conexão:', error);
      toast.error('Erro de conexão com o servidor.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contato" className="relative py-32" style={{ backgroundColor: '#2D2D2D' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #1A1A1A, transparent, #1A1A1A)' }} />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#D4A11E' }}>
            Fale Conosco
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Solicite sua Proposta
          </h2>
          <p className="mt-6 text-neutral-400 max-w-2xl mx-auto text-lg">
            Entre em contato e descubra como podemos transformar a segurança da sua frota.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Info de Contato */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="space-y-6">
              <a href="https://wa.me/5551980556432" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-800/50 border border-neutral-800 hover:border-green-500/30 transition-colors">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(34,197,94,0.2)' }}>
                  <MessageCircle className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <div className="text-neutral-400 text-sm">WhatsApp</div>
                  <div className="text-white font-medium">(51) 98055-6432</div>
                </div>
              </a>

              <a href="mailto:contato@mobicam.com.br"
                 className="flex items-center gap-4 p-4 rounded-2xl border transition-colors"
                 style={{ backgroundColor: 'rgba(58,58,58,0.5)', borderColor: '#3A3A3A' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(212,161,30,0.25)' }}>
                  <Mail className="w-6 h-6" style={{ color: '#D4A11E' }} />
                </div>
                <div>
                  <div className="text-neutral-400 text-sm">E-mail</div>
                  <div className="text-white font-medium">contato@mobicam.com.br</div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Formulário */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl border"
              style={{ backgroundColor: 'rgba(58,58,58,0.4)', borderColor: '#3A3A3A' }}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-neutral-300 text-sm font-medium mb-2">Nome *</label>
                  <Input required value={formData.nome} onChange={(e) => handleChange('nome', e.target.value)}
                    className="text-white bg-[#2D2D2D] border-[#3A3A3A] focus:border-[#D4A11E]" />
                </div>
                <div>
                  <label className="block text-neutral-300 text-sm font-medium mb-2">Empresa *</label>
                  <Input required value={formData.empresa} onChange={(e) => handleChange('empresa', e.target.value)}
                    className="text-white bg-[#2D2D2D] border-[#3A3A3A] focus:border-[#D4A11E]" />
                </div>
                <div>
                  <label className="block text-neutral-300 text-sm font-medium mb-2">E-mail *</label>
                  <Input required type="email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)}
                    className="text-white bg-[#2D2D2D] border-[#3A3A3A] focus:border-[#D4A11E]" />
                </div>
                <div>
                  <label className="block text-neutral-300 text-sm font-medium mb-2">Telefone *</label>
                  <Input required type="tel" value={formData.telefone} 
                    onChange={(e) => handleChange('telefone', e.target.value.replace(/\D/g, ''))}
                    className="text-white bg-[#2D2D2D] border-[#3A3A3A] focus:border-[#D4A11E]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-neutral-300 text-sm font-medium mb-2">Tipo de Frota</label>
                  <Select value={formData.tipoFrota} onValueChange={(value) => handleChange('tipoFrota', value)}>
                    <SelectTrigger className="text-white bg-[#2D2D2D] border-[#3A3A3A]">
                      <SelectValue placeholder="Selecione o tipo de frota" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="caminhoes">Caminhões e Logística</SelectItem>
                      <SelectItem value="onibus">Ônibus e Lotações</SelectItem>
                      <SelectItem value="escolar">Transporte Escolar</SelectItem>
                      <SelectItem value="apps">Apps de Transporte</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-neutral-300 text-sm font-medium mb-2">Mensagem</label>
                  <Textarea value={formData.mensagem} onChange={(e) => handleChange('mensagem', e.target.value)}
                    rows={4} className="text-white bg-[#2D2D2D] border-[#3A3A3A] focus:border-[#D4A11E] resize-none" />
                </div>
              </div>

              <Button type="submit" disabled={isSubmitting || submitted} className="w-full mt-8 font-semibold py-6 text-lg rounded-xl transition-all"
                style={{ background: 'linear-gradient(to right, #D4A11E, #E6B62E)', color: '#1A1A1A', boxShadow: '0 0 25px rgba(212,161,30,0.4)' }}>
                {submitted ? <><CheckCircle className="w-5 h-5 mr-2" /> Enviado!</> : 
                 isSubmitting ? <div className="w-5 h-5 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" /> : 
                 <><Send className="w-5 h-5 mr-2" /> Enviar Mensagem</>}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}