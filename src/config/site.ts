export const siteConfig = {
  brand: 'EcoBase',
  whatsappNumber: '5511999990000', // Número fictício provisório — substitua antes da publicação.
  instagramUrl: 'https://instagram.com/ecobase.studio',
  email: 'contato@ecobase.studio',
  hero: { title: 'Grandes negócios merecem grandes sites. Sem grandes custos', subtitle: 'Desenvolvemos sites profissionais que valorizam sua marca, conectam você aos seus clientes e oferecem excelente custo-benefício.', slogan: 'Escolha seu site pronto e, se precisar, conte com o suporte da EcoBase para realizar ajustes e melhorias no projeto adquirido.' },
  nav: [{ label: 'Soluções', href: '#servicos' }, { label: 'Planos', href: '#planos' }, { label: 'Como funciona', href: '#processo' }],
  services: [
    { title: 'Sites de portfólio', description: 'Projetos, trabalhos e resultados organizados para apresentar seu talento e experiência.', icon: 'BriefcaseBusiness' },
    { title: 'Sites demonstrativos e informativos', description: 'Experiências digitais para explicar ideias, serviços, produtos ou iniciativas com clareza.', icon: 'Info' },
    { title: 'Catálogos de produtos', description: 'Produtos organizados com imagens, informações e caminhos simples para contato ou orçamento.', icon: 'LayoutGrid' },
    { title: 'Centro de mídia', description: 'Conteúdos, notícias, vídeos e materiais reunidos em um espaço fácil de navegar.', icon: 'PlaySquare' },
  ],
  plans: [
    { name: 'Básico', info: 'Prazo de entrega menor por ter uma página e não incluir a publicação.', price: 'sob consulta', description: 'Uma página estratégica para começar sua presença online.', features: ['Página única estratégica', 'Cliente fornece a logo', 'Criação do site sem publicação'] },
    { name: 'Essencial', info: 'Prazo de entrega maior por incluir criação de logo, até duas páginas e publicação do site.', price: 'sob consulta', description: 'Mais estrutura, identidade visual e site publicado.', features: ['Até duas páginas', 'Criação de logo', 'Criação e publicação do site', 'Domínio e hospedagem anuais por conta do cliente'] },
    { name: 'Catálogo', info: 'Prazo de entrega maior por envolver organização de conteúdo, galeria de imagens e publicação.', price: 'sob consulta', description: 'Uma vitrine digital organizada para apresentar produtos ou serviços.', features: ['Até 5 páginas', 'Organização de produtos ou serviços', 'Galeria de imagens', 'Botões de contato ou orçamento', 'Criação de logo', 'Publicação do site', 'Domínio e hospedagem anuais por conta do cliente'] },
    { name: 'Presença', info: 'Prazo de entrega intermediário, conforme a personalização visual e a configuração do contato.', price: 'sob consulta', description: 'Presença digital personalizada para negócios que precisam ser encontrados e contatados.', features: ['Até 3 páginas', 'Criação de logo', 'Personalização visual', 'Formulário ou botão de WhatsApp', 'Publicação do site', 'Domínio e hospedagem por conta do cliente'], featured: true },
    { name: 'Personalizado', info: 'Escolha somente os recursos que fazem sentido para o seu projeto.', price: 'sob consulta', description: 'Monte sua solução com liberdade, sem um pacote pré-definido.', features: ['Até 3 páginas', 'Até 5 páginas', 'Criação de logo', 'Personalização visual', 'Organização de produtos ou serviços', 'Galeria de imagens', 'Botões de contato ou orçamento', 'Formulário ou botão de WhatsApp', 'Publicação do site', 'Suporte mensal opcional'] },
  ],
  commercialNotes: {
    support: 'Pequenas alterações, atualizações de conteúdo, suporte e orientações, além de ajustes pontuais no site adquirido na EcoBase.',
    extras: 'Novas páginas, funcionalidades ou mudanças maiores devem ser apresentadas e cobradas separadamente.',
  },
} as const;

export const iconMap = { BriefcaseBusiness: 'BriefcaseBusiness', Info: 'Info', LayoutGrid: 'LayoutGrid', PlaySquare: 'PlaySquare' } as const;
