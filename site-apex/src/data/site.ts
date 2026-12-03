/**
 * Conteúdo do site. ATENÇÃO: tudo marcado como `placeholder: true` é FICTÍCIO e serve só
 * para validar layout e movimento. Substitua por dados reais antes de publicar.
 */
export const DEMO_URL = '#demonstracao'; // pendente: destino real do pedido de demonstração
export const QUOTE_URL = '#demonstracao'; // pendente: destino real do pedido de orçamento (página personalizada)

export const nav = [
  { label: 'Eventos', href: '/eventos' },
  { label: 'Reservas', href: '/reservas' },
  { label: 'Perguntas frequentes', href: '/perguntas-frequentes' },
];

export const solutions = [
  {
    id: 'eventos', kicker: 'Apex Eventos', title: 'Organize o evento. Do grid à bandeirada',
    text: 'Gestão e organização de eventos automobilísticos.',
    value: 'Para organizadores: planejar e gerenciar cada evento em um só lugar.',
    cta: 'Conhecer Eventos', href: '/eventos', icon: 'flag',
  },
  {
    id: 'reservas', kicker: 'Apex Reservas', title: 'Gerencie as reservas e a operação da sua pista',
    text: 'Organize horários, categorias e disponibilidade em um só lugar.',
    value: 'Para kartódromos e estabelecimentos que oferecem experiências de pilotagem.',
    cta: 'Conhecer Reservas', href: '/reservas', icon: 'event_available',
  },
];

// FICTÍCIO (sem uso no momento): marcas de exemplo de páginas com marca própria
export const whiteLabel = {
  placeholder: true,
  event: { brand: 'Copa Exemplo', accent: '#2F6BFF', title: 'Copa Exemplo de Kart', meta: 'Etapa 3 · Kartódromo Exemplo', cta: 'Inscrever-se' },
  rental: { brand: 'Kart Arena', accent: '#16C784', title: 'Reserve sua bateria', meta: 'Kart Arena Exemplo · Sáb, 14h00', cta: 'Reservar' },
};

// FICTÍCIO
export const proof = {
  placeholder: true, // vale só para os números (stats)
  // Depoimento real (os números abaixo ainda são de exemplo)
  testimonials: [
    {
      quote: [
        'A Apex Hub facilitou todo o nosso processo de organização das competições, desde as inscrições dos pilotos até o controle dos pagamentos e da pontuação. Temos tudo o que precisamos em uma única plataforma, de forma simples, prática e organizada, evitando diversos transtornos para quem está à frente dos eventos.',
        'O grande diferencial é ser um sistema simples de utilizar, mas totalmente funcional, além da excelente qualidade do atendimento e suporte da equipe. Com certeza recomendamos a Apex Hub. Na verdade, já recomendamos!',
      ],
      solution: 'Apex Eventos',
      author: 'Lucian Brandalize',
      role: 'Presidente do Kart Clube Pato Branco – PR',
      image: '/images/depoimentos/lucian-brandalize.webp',
      imageAlt: 'Lucian Brandalize sorrindo na pista, de macacão amarelo e azul, segurando a bandeira do Brasil',
      imagePos: '60% 20%',
    },
    {
      quote: [
        'A Apex Hub foi fundamental para a gestão dos nossos campeonatos. O painel financeiro é um grande diferencial, e a plataforma é superintuitiva, facilitando as inscrições dos pilotos. A equipe oferece um atendimento ágil, sempre disposta a solucionar problemas e implementar novas funcionalidades. Recomendo demais pela confiança, capacidade de entregar soluções e credibilidade. São feras!',
      ],
      solution: 'Apex Eventos',
      author: 'Maiara',
      role: 'Administradora do Parque Kartódromo Joinville – SC',
      image: '/images/depoimentos/maiara.webp',
      imageAlt: 'Maiara sorrindo, de camisa branca, segurando um buquê de flores',
      imagePos: '50% 20%',
    },
  ],
  stats: [
    { value: 28, prefix: '', suffix: '', label: 'eventos realizados' },
    { value: 1500, prefix: '+', suffix: '', label: 'pilotos alcançados' },
  ],
};

// FICTÍCIO, exceto o primeiro item (1º JCI Kart Rental, evento real)
export const network = {
  placeholder: true,
  // kind: 'evento' (link para a página do evento) · 'kartodromo' (link para o site, que pode ser white label ou próprio, e também permite reservar)
  items: [
    // Eventos reais já encerrados (links ainda pendentes)
    { name: 'Open do Brasileiro de Kart 2025', kind: 'evento', status: 'Evento encerrado', href: '#' },
    { name: 'Copa Beto Carrero', kind: 'evento', status: 'Evento encerrado', href: '#' },
    { name: 'Campeonato Paranaense de Kart 2026 - Pato Branco', kind: 'evento', status: 'Evento encerrado', href: '#' },
    // Evento real (o mesmo de /eventos): 1º JCI Kart Rental
    { name: '1º JCI Kart Rental', kind: 'evento', status: 'Evento ativo', href: 'https://www.apexhub.com.br/junior-kart-clube/events/1-jci-kart-rental' },
    { name: 'Track Day Exemplo', kind: 'evento', status: 'Evento ativo', href: '#' },
    { name: 'Kart Arena Exemplo', kind: 'kartodromo', status: 'Kartódromo', href: '#' },
  ],
};

/**
 * TEXTO-BASE A VALIDAR: benefícios gerais redigidos a partir do briefing do projeto.
 * Nenhuma capacidade ou resultado foi confirmado pelo time do Apex.
 */
export const generalBenefits = [
  { icon: 'dashboard', title: 'Mais controle da operação', text: 'Acompanhe o andamento dos eventos e das reservas sem perder informações importantes.' },
  { icon: 'hub', title: 'Informação centralizada', text: 'Dados do evento ou da operação reunidos em um só lugar.' },
  { icon: 'task_alt', title: 'Menos processos manuais', text: 'Reduza tarefas repetitivas e controles paralelos no dia a dia.' },
  { icon: 'groups', title: 'Melhor experiência para o público', text: 'Participantes e clientes acessam informações e realizam suas ações em páginas claras e intuitivas.' },
  { icon: 'palette', title: 'Sua marca em destaque', text: 'A experiência do seu público leva a identidade da sua empresa, não a do Apex.' },
];

export const howItWorks = [
  {
    id: 'eventos', kicker: 'Apex Eventos',
    steps: [
      { n: '01', title: 'Configure o evento', text: 'Cadastre o evento e defina a identidade da sua marca.', mock: 'form' },
      { n: '02', title: 'Publique a página', text: 'O Apex gera a página do evento, com a sua marca, para o seu público.', mock: 'page' },
      { n: '03', title: 'Acompanhe e gerencie', text: 'Gerencie o evento pelo painel do organizador.', mock: 'list' },
    ],
  },
  {
    id: 'reservas', kicker: 'Apex Reservas',
    steps: [
      { n: '01', title: 'Configure o estabelecimento', text: 'Cadastre a operação e aplique a identidade do estabelecimento.', mock: 'form' },
      { n: '02', title: 'Receba as reservas', text: 'O cliente reserva pela página com a marca do kartódromo.', mock: 'page' },
      { n: '03', title: 'Administre a agenda', text: 'Acompanhe as reservas e a operação pelo painel.', mock: 'list' },
    ],
  },
];

// Exemplos ilustrativos: a lista NÃO é exaustiva e o último card indica que há outras modalidades
export const modalities = {
  items: [
    { name: 'Kart', image: 'mod-kart-1', position: '35% 50%', alt: 'Piloto num kart vermelho em curva de autódromo, em evento de kart' }, // mantém o kart inteiro no corte quadrado
    { name: 'Track day', image: 'mod-track-day', position: '100% 50%', alt: 'Porsche azul derrapando em pista, em evento de track day' }, // enquadra o carro inteiro quando a foto é cortada
    { name: 'Automobilismo virtual', image: 'mod-automobilismo-virtual', alt: 'Piloto num simulador de três telas, em evento de automobilismo virtual' },
    { name: 'E outras modalidades', image: 'mod-outras-modalidades', alt: 'Carros de corrida de diferentes categorias em uma pista de autódromo' },
  ],
};

/** Estrutura dos planos. Valores e condições NÃO fornecidos: ficam como pendência visível. */
export const plans = [
  {
    id: 'evento', name: 'Por evento + taxa',
    summary: 'O organizador contrata o Apex para eventos específicos, com cobrança adicional conforme as condições comerciais.',
    fit: 'Indicado para quem organiza eventos pontuais ou quer começar com um evento.',
    benefits: ['Contratação para eventos específicos', 'Taxa conforme as condições comerciais'],
    fields: [{ label: 'Valor por evento', value: 'A definir' }, { label: 'Taxa', value: 'A definir' }],
  },
  {
    id: 'pacote', name: 'Pacote integral',
    summary: 'Modelo para uma utilização mais ampla da plataforma, permitindo realizar múltiplos eventos conforme as condições contratadas.',
    fit: 'Indicado para quem organiza vários eventos e quer usar a plataforma de forma contínua.',
    benefits: ['Utilização mais ampla da plataforma', 'Múltiplos eventos conforme o contratado'],
    fields: [{ label: 'Valor do pacote', value: 'A definir' }, { label: 'Eventos incluídos', value: 'A definir' }],
  },
];

/**
 * PENDENTE DE INTEGRAÇÃO: endpoint do canal comercial que recebe o formulário de contato da Home
 * (POST JSON: { solutions: ("eventos"|"reservas")[], name, email, company, phone, message }). Enquanto estiver vazio, o formulário valida
 * os campos mas NÃO envia nada e avisa o visitante.
 */
export const CONTACT_ENDPOINT = '';
export const contactSolutions = [
  { value: 'eventos', title: 'Apex Eventos', icon: 'flag' },
  { value: 'reservas', title: 'Apex Reservas', icon: 'event_available' },
];
