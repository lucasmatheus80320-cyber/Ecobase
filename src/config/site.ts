export const siteConfig = {
  brand: 'ecoBase',
  whatsappNumber: '5511999990000', // Número fictício provisório — substitua antes da publicação.
  instagramUrl: 'https://www.instagram.com/_ecobase_/',
  email: 'ecobase.studio@gmail.com',
  hero: { title: 'Seu negócio merece um grande site. Sem grandes custos', subtitle: 'Desenvolvemos sites profissionais que valorizam sua marca, conectam você aos seus clientes e oferecem excelente custo-benefício.', slogan: 'Escolha seu site pronto e, se precisar, conte com o suporte da ecoBase para realizar ajustes e melhorias no projeto adquirido.' },
  nav: [{ label: 'Soluções', href: '#servicos' }, { label: 'Planos', href: '#planos' }, { label: 'Como funciona', href: '#processo' }],
  services: [
    { title: 'Sites institucionais', description: 'Presença digital completa para apresentar sua empresa, autoridade e diferenciais.', icon: 'Building2' },
    { title: 'Landing pages', description: 'Páginas focadas em conversão para campanhas, lançamentos e captação de contatos.', icon: 'MousePointerClick' },
    { title: 'Sites de portfólio', description: 'Projetos, trabalhos e resultados organizados para apresentar seu talento e experiência.', icon: 'BriefcaseBusiness' },
    { title: 'Sites demonstrativos e informativos', description: 'Experiências digitais para explicar ideias, serviços, produtos ou iniciativas com clareza.', icon: 'Info' },
    { title: 'Catálogos de produtos', description: 'Produtos organizados com imagens, informações e caminhos simples para contato ou orçamento.', icon: 'LayoutGrid' },
    { title: 'Centro de mídia', description: 'Conteúdos, notícias, vídeos e materiais reunidos em um espaço fácil de navegar.', icon: 'PlaySquare' },
  ],
  plans: [
    { name: 'Básico', info: 'Prazo de entrega menor por ter uma página e não incluir a publicação.', price: 'R$ 400', description: 'Uma página estratégica para começar sua presença online.', features: ['Página única estratégica', 'Cliente fornece a logo', 'Criação do site sem publicação', 'Recursos de acessibilidade inclusos'], featured: false },
    { name: 'Essencial', info: 'Prazo de entrega maior por incluir criação de logo, até duas páginas e publicação do site.', price: 'R$ 750', description: 'Mais estrutura, identidade visual e site publicado.', features: ['Até 2 páginas', 'Criação de logo', 'Criação e publicação do site', 'Domínio e hospedagem anuais por conta do cliente', 'Recursos de acessibilidade inclusos'], featured: false },
    { name: 'Presença', info: 'Prazo de entrega intermediário, conforme a personalização visual e a configuração do contato.', price: 'R$ 1.000', description: 'Presença digital personalizada para negócios que precisam ser encontrados e contatados.', features: ['Até 3 páginas', 'Criação de logo', 'Personalização visual', 'Formulário ou botão de WhatsApp', 'Publicação do site', 'Integração com Google Analytics', 'Domínio e hospedagem por conta do cliente', 'Recursos de acessibilidade inclusos'], featured: false },
    { name: 'Catálogo', info: 'Prazo de entrega maior por envolver organização de conteúdo, galeria de imagens e publicação.', price: 'R$ 1.500', description: 'Uma vitrine digital organizada para apresentar produtos ou serviços.', features: ['Até 5 páginas', 'Organização de produtos ou serviços', 'Galeria de imagens', 'Botões de contato ou orçamento', 'Criação de logo', 'Publicação do site', 'Integração com Google Analytics', 'Domínio e hospedagem anuais por conta do cliente', 'Recursos de acessibilidade inclusos'], featured: false },
    { name: 'Personalizado', info: 'Escolha somente os recursos que fazem sentido para o seu projeto.', price: 'A partir de R$ 1.200', description: 'Monte sua solução com liberdade. Os recursos de acessibilidade estão inclusos sem custo adicional.', features: ['Até 3 páginas', 'Até 5 páginas', 'Criação de logo', 'Personalização visual', 'Organização de produtos ou serviços', 'Galeria de imagens', 'Botões de contato ou orçamento', 'Formulário ou botão de WhatsApp', 'Publicação do site', 'Integração com Google Analytics', 'Suporte mensal opcional'], featured: false },
  ],
  commercialNotes: {
    payment: 'Pagamento por Pix ou por cartão de crédito via link de pagamento.',
    support: 'Pequenas alterações, atualizações de conteúdo, suporte e orientações, além de ajustes pontuais no site adquirido na ecoBase. Opcional: R$ 60/mês, com até uma hora de pequenos ajustes.',
    extras: 'Novas páginas, funcionalidades ou mudanças maiores devem ser apresentadas e cobradas separadamente. Referência: R$ 100 por hora, mediante orçamento e aprovação prévia.',
  },
} as const;

export const iconMap = { BriefcaseBusiness: 'BriefcaseBusiness', Info: 'Info', LayoutGrid: 'LayoutGrid', PlaySquare: 'PlaySquare' } as const;


