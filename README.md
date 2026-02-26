# Mobicam - Monitoramento de Frotas 🚚

Este é o site informacional da **Mobicam**, uma empresa especializada em soluções de monitoramento e câmeras para frotas. O projeto foi desenvolvido com foco em performance, design responsivo e um sistema de orçamento integrado via PHP.

## 🛠️ Tecnologias Utilizadas

* **Frontend:** React.js com Vite.
* **Estilização:** Tailwind CSS.
* **Animações:** Framer Motion & Lucide Icons.
* **Backend:** PHP 8.0 (processamento de formulários via SMTP/Postfix).
* **Hospedagem:** Locaweb (Ambiente Linux).

## 🚀 Funcionalidades

- [x] Landing page responsiva e moderna.
- [x] Seções de serviços (Caminhões, Vans, Ônibus, Escolar).
- [x] Formulário de contato dinâmico com validação em tempo real.
- [x] Integração com backend PHP para envio de orçamentos por e-mail.
- [x] Otimização para SEO e carregamento rápido de imagens.

## 📁 Estrutura de Pastas (Destaques)

* `/src`: Componentes React e lógica da aplicação.
* `/public`: Assets estáticos e o script `enviar-email.php` (essencial para o deploy).
* `php.ini`: Configurações personalizadas para o ambiente de produção na Locaweb.

## ⚙️ Configuração para Produção (Locaweb)

Para o funcionamento correto do envio de e-mails em servidores Locaweb com PHP 8.0, o projeto utiliza:
1.  **Parâmetro `-r`**: OBRIGATÓRIO para o Postfix da Locaweb para evitar bloqueio de remetente.
2.  **php.ini customizado**: Necessário para habilitar a função `mail()` se estiver desativada por padrão.

### Como rodar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/GabrielSM99/site-mobicam.git](https://github.com/GabrielSM99/site-mobicam.git)
Instale as dependências:

```bash
npm install

Rode em modo de desenvolvimento:

npm run dev

Deploy

Ao rodar npm run build, o Vite moverá o script enviar-email.php da pasta /public para a raiz da /dist.

 O conteúdo da /dist deve ser carregado na pasta public_html do servidor Linux.
