/**
 * Conteúdo da página comercial do Apex Eventos.
 * Textos vieram do briefing. Tudo marcado como PLACEHOLDER (logos, indicadores, case, páginas de exemplo,
 * taxas do simulador) NÃO é dado real e deve ser substituído antes de publicar.
 */

export const hero = {
  title: 'Toda a gestão do seu evento automobilístico em uma única plataforma',
  text: 'Da inscrição do piloto à publicação dos resultados. Integre a gestão administrativa, financeira, operacional, técnica e desportiva de suas competições.',
  cta: 'Quero organizar meu evento',
  differentials: [
    { icon: 'how_to_reg', label: 'Inscrições e pagamentos online' },
    { icon: 'emoji_events', label: 'Gestão de campeonatos, pontuações e resultados' },
    { icon: 'build', label: 'Controle técnico e desportivo integrado' },
    { icon: 'account_balance_wallet', label: 'Gestão financeira e de fornecedores' },
  ],
};

export const compare = {
  title: 'Menos trabalho manual. Mais controle sobre seu evento',
  without: [
    'Inscrições e informações espalhadas',
    'Controle manual de participantes e vendas',
    'Planilhas para acompanhar resultados',
    'Gestão operacional descentralizada',
    'Dificuldade para visualizar o andamento do evento',
  ],
  with: [
    'Inscrições centralizadas',
    'Acompanhamento de vendas e participantes',
    'Informações organizadas em um só lugar',
    'Recursos para controle operacional',
    'Visibilidade sobre os resultados',
  ],
};

export const journey = {
  title: 'Do primeiro cadastro ao encerramento do evento',
  steps: [
    { n: 1, title: 'Configure seu evento', text: 'Configure categorias, inscrições, pagamentos, atividades de pista e outros detalhes para estruturar seu evento de acordo com suas necessidades.' },
    { n: 2, title: 'Divulgue e gerencie inscrições', text: 'Tenha uma página própria para divulgar seu evento e receber inscrições online, com opções que se adaptam à identidade da sua marca ou às necessidades da sua operação.' },
    { n: 3, title: 'Acompanhe tudo pelo painel', text: 'Acompanhe as inscrições, as compras de itens adicionais, os fornecedores e o financeiro do seu evento em um só lugar.' },
  ],
};

export const athlete = {
  title: 'Uma experiência simples também para quem participa',
  items: [
    { icon: 'web', label: 'Página de apresentação do evento' },
    { icon: 'how_to_reg', label: 'Inscrição e pagamento' },
    { icon: 'calendar_month', label: 'Informações e programação' },
    { icon: 'leaderboard', label: 'Ranking e resultados' },
  ],
  note: 'Eventos independentes ou campeonatos com várias etapas: você não precisa criar um campeonato para usar o Apex.',
};

/** Destaque de "Pagamentos e repasses" (último cartão da seção de recursos): texto completo, itens e a imagem recomendada. */
export const payment = {
  lead: 'Acompanhe todas as movimentações financeiras dos seus eventos em um painel centralizado, com transparência sobre vendas, taxas, valores a receber e saldo disponível.',
  text: 'Tenha autonomia para gerenciar seus recebimentos e solicitar o resgate dos valores disponíveis diretamente pela plataforma.',
  items: [
    'Acompanhamento das vendas e inscrições',
    'Controle dos pagamentos confirmados e pendentes',
    'Visualização dos valores a receber',
    'Consulta do saldo disponível para resgate',
    'Solicitação de resgates financeiros',
    'Acompanhamento dos valores já resgatados',
    'Visualização das taxas aplicadas',
    'Flexibilidade para absorver ou repassar as taxas aos participantes',
  ],
  // Captura real do painel financeiro (public/images/painel-financeiro-evento.webp). Se `image.src` for null, volta a aparecer o espaço reservado com `imageNote`
  image: { src: '/images/painel-financeiro-evento.webp' as string | null, width: 1542, height: 857, alt: 'Painel financeiro do Apex: cartões com o valor disponível para resgate (com o botão Resgatar), o valor a receber e o resgatado no mês, a conta de destino dos resgates e o extrato por mês' },
  imageNote: 'Captura real do painel financeiro, evidenciando os valores vendidos, a receber, disponíveis e resgatados, além da ação de solicitação de resgate.',
};

export const features = {
  title: 'Tudo o que seu evento precisa para acontecer',
  items: [
    { id: 'gestao', icon: 'monitoring', title: 'Gestão e resultados', text: 'Acompanhe vendas, inscrições, desempenho e resultados dos seus eventos.' },
    { id: 'operacao', icon: 'build', title: 'Controle operacional', text: 'Organize o credenciamento, a entrega de pneus, o abastecimento de combustível, o sorteio de motores e os fornecedores do evento.' },
    { id: 'marca', icon: 'palette', title: 'Sua marca em destaque', text: 'Personalize sua página de eventos com seu logo, cores e imagens, sem custo adicional. Se precisar de algo exclusivo, desenvolvemos uma página sob medida para sua operação, mediante orçamento.' },
    { id: 'pagamentos', icon: 'account_balance_wallet', title: 'Pagamentos e repasses', text: 'Receba pagamentos pela plataforma e acompanhe tudo no painel financeiro: o que está a receber e o que já está disponível para saque.' },
  ],
};

export const sizes = {
  title: 'Uma plataforma que acompanha o tamanho do seu evento',
  items: [
    { n: '01', image: 'size-pequeno', alt: 'Pilotos preparando karts na pista de um kartódromo, com amigos e familiares assistindo atrás da grade', name: 'Eventos pequenos', text: 'Facilidade para criar e administrar eventos sem uma estrutura complexa.' },
    { n: '02', image: 'size-medio', alt: 'Pilotos de motovelocidade disputando posição em uma curva de autódromo', name: 'Eventos médios', text: 'Mais controle sobre inscrições, vendas e operação.' },
    { n: '03', image: 'size-grande', alt: 'Pódio de uma grande competição de automobilismo, com pilotos erguendo troféus diante de arquibancadas lotadas', name: 'Grandes eventos', text: 'Recursos para administrar alto volume, fornecedores, etapas e necessidades operacionais.' },
  ],
};

// Números reais (28 eventos, +1.500 pilotos cadastrados) e banners de eventos reais
export const proof = {
  title: 'Eventos reais. Experiências que já passaram pelo Apex',
  // Banners de eventos que já passaram pelo Apex
  banners: [
    { id: 'cbc-2k24', name: 'Copa Beto Carrero 2K24' },
    { id: 'cbc-2025', name: 'Copa Beto Carrero 2025' },
    { id: 'catarinense-2024', name: 'Campeonato Catarinense de Kart 2024' },
    { id: 'gaucho-2026', name: 'Campeonato Gaúcho de Kart 2026' },
    { id: 'pato-branco-2026', name: 'Copa Pato Branquense 2026, 1ª etapa' },
  ],
  stats: [
    { label: 'eventos realizados', value: '28' },
    { label: 'pilotos cadastrados', value: '+1.500' },
  ],
};

/**
 * PLACEHOLDERS: modelo dos cards de próximos eventos. Substituir pelos eventos reais (integração com a lista de eventos do Apex).
 * status: 'abertas' | 'breve' | 'encerrado'
 */
export type EventStatus = 'abertas' | 'breve' | 'encerrado';
export interface EventItem {
  title: string; status: EventStatus; dates: string; venue: string; place: string; href: string; image?: string;
  /** Texto alternativo do banner (se faltar, usa "Banner do evento" + título) */
  imageAlt?: string;
  /** Dados usados pelos filtros e pela ordenação de /eventos/todos */
  state: string; // UF
  startsAt: string; // AAAA-MM-DD (início do evento)
  modality: string;
  categories: string[];
}
// Nos eventos de exemplo (placeholders), estado, data, modalidade e categorias são fictícios, só para os filtros funcionarem na apresentação.
export const events: EventItem[] = [
  // Evento real (dados da página pública no Apex): 1º JCI Kart Rental
  { title: '1º JCI Kart Rental', status: 'abertas', dates: '12/12/2026', venue: 'Kartódromo Internacional - Júnior Kart Clube', place: 'Chapecó - SC', href: 'https://www.apexhub.com.br/junior-kart-clube/events/1-jci-kart-rental', image: '/images/evento-jci.webp',
    imageAlt: 'Banner do 1º JCI Kart Rental, dia 12/12, com piloto em kart azul – Kartódromo Júnior Kart Clube, Chapecó',
    state: 'SC', startsAt: '2026-12-12', modality: 'Kart rental', categories: ['85 kg', '95 kg', '110 kg'] },
  { title: 'Título do evento 2', status: 'breve', dates: 'dd/mm/aaaa - dd/mm/aaaa', venue: 'Kartódromo [nome]', place: 'Cidade - UF', href: '#',
    state: 'PR', startsAt: '2027-01-23', modality: 'Kart', categories: ['Cadete', 'Mirim', 'F4 Sênior'] },
  { title: 'Título do evento 3', status: 'abertas', dates: 'dd/mm/aaaa - dd/mm/aaaa', venue: 'Kartódromo [nome]', place: 'Cidade - UF', href: '#',
    state: 'SC', startsAt: '2027-01-30', modality: 'Kart', categories: ['F4 Sênior', 'KZ Iniciante'] },
  { title: 'Título do evento 4', status: 'abertas', dates: 'dd/mm/aaaa - dd/mm/aaaa', venue: 'Kartódromo [nome]', place: 'Cidade - UF', href: '#',
    state: 'RS', startsAt: '2027-02-13', modality: 'Motovelocidade', categories: ['Júnior', 'Sênior'] },
  { title: 'Título do evento 5', status: 'breve', dates: 'dd/mm/aaaa - dd/mm/aaaa', venue: 'Kartódromo [nome]', place: 'Cidade - UF', href: '#',
    state: 'SP', startsAt: '2027-03-06', modality: 'Automobilismo virtual', categories: ['Pro', 'Amador'] },
  { title: 'Título do evento 6', status: 'encerrado', dates: 'dd/mm/aaaa - dd/mm/aaaa', venue: 'Kartódromo [nome]', place: 'Cidade - UF', href: '#',
    state: 'SC', startsAt: '2026-10-17', modality: 'Kart rental', categories: ['85 kg', '95 kg'] },
];
export const statusLabel: Record<EventStatus, string> = { abertas: 'Inscrições abertas', breve: 'Inscrições em breve', encerrado: 'Evento encerrado' };


/**
 * Taxas da forma "Por evento": na calculadora, a taxa por ingresso é um slider de 3% a 8% (`percentRange`), sem digitação.
 * `lowVolumePercent`, `highVolumePercent` e `volumeThreshold` só valem se `percentRange` não for informado (regra antiga por volume).
 */
export const perEventFees = { lowVolumePercent: 5, highVolumePercent: 5, volumeThreshold: 0, percentRange: { min: 3, max: 8, step: 0.5 } };

/** Calculadora do Apex Reservas: taxa fixa de 3% por reserva (sem slider). */
export const reservasFees = { lowVolumePercent: 3, highVolumePercent: 3, volumeThreshold: 0, fixedPercent: 3, priceMax: 1500 };
export const reservasSimCopy = {
  title: 'Simule o repasse das suas reservas',
  lead: 'Informe a quantidade de reservas e o valor médio de cada uma para descobrir quanto receberia.',
  qty: 'Quantidade de reservas',
  price: 'Valor médio da reserva',
  finalPrice: 'Valor final da reserva para o cliente',
  items: 'reservas',
  itemValue: 'o valor da reserva',
  unit: 'reserva',
};

/** Taxa do meio de pagamento (Pagar.me), em %, somada à taxa do Apex na calculadora. */
export const gatewayFees = { pix: 0.79, card: 3.3 };

export const pricing = {
  title: 'Três formas de contratar o Apex',
  plans: [
    {
      id: 'evento',
      name: 'Por evento',
      tagline: 'De 3% a 8% por pagamento',
      heading: 'Sem mensalidade. Taxa por pagamento, conforme a negociação',
      lead: 'Sem custos fixos para começar. A taxa vai de 3% a 8% por pagamento, conforme a negociação, mais as taxas de pagamento (cartão de crédito 3,3% e Pix 0,79%). Você decide se prefere absorvê-las ou repassá-las aos participantes.',
      points: [] as string[],
      payers: { title: 'Quem assume a taxa', items: ['Organizador', 'Participante'], caption: 'A escolha é do organizador' },
      calc: { ...perEventFees, gateway: gatewayFees },
    },
    {
      id: 'mensalidade',
      name: 'Mensalidade fixa para eventos',
      tagline: 'R$ 4.999,00 por mês',
      heading: 'Mensalidade fixa para eventos, mais as taxas de pagamento',
      lead: 'Para quem organiza eventos: pague uma mensalidade fixa de R$ 4.999,00, mais as taxas de pagamento por ingresso (cartão de crédito 3,3% e Pix 0,79%).',
      points: [] as string[],
      summary: {
        label: 'Mensalidade fixa para eventos',
        big: 'R$ 4.999,00/mês',
        rows: [
          { label: 'Taxas por ingresso', value: 'Cartão de crédito 3,3% · Pix 0,79%' },
          { label: 'Cobrança', value: 'Mensalidade fixa' },
        ],
      },
    },
    {
      id: 'reservas',
      name: 'Reservas',
      tagline: '3% por pagamento + suporte',
      heading: 'Apex Reservas: 3% por pagamento e suporte mensal',
      lead: 'Para quem usa o Apex Reservas: 3% por pagamento, mais as taxas de pagamento (cartão de crédito 3,3% e Pix 0,79%) e o suporte de R$ 599,00 por mês.',
      points: [] as string[],
      calc: { ...reservasFees, gateway: gatewayFees, copy: reservasSimCopy },
    },
  ],
};

/** Posicionamento da Apex Hub: três frentes de gestão, ecossistema e benefícios (seção logo após a Hero). */
export const positioning = {
  title: 'Da inscrição à decisão desportiva',
  subtitle: 'Toda a gestão do automobilismo em uma única plataforma.',
  text: 'Conectamos organizadores, federações, pilotos, equipes e comissários em uma operação integrada, da gestão do evento às decisões técnicas e desportivas.',
  fronts: [
    {
      id: 'evento', title: 'Gestão do evento', icon: 'event_available',
      items: [
        { icon: 'how_to_reg', label: 'Inscrições online' },
        { icon: 'payments', label: 'Pagamentos' },
        { icon: 'account_balance_wallet', label: 'Controle financeiro' },
      ],
    },
    {
      id: 'tecnica', title: 'Gestão técnica', icon: 'build',
      items: [
        { icon: 'engineering', label: 'Controle de motores' },
        { icon: 'history', label: 'Histórico de equipamentos' },
        { icon: 'lock', label: 'Lacres de pneus' },
      ],
    },
    {
      id: 'desportiva', title: 'Gestão desportiva', icon: 'gavel',
      items: [
        { icon: 'gavel', label: 'Aplicação automática de punições conforme o regulamento' },
        { icon: 'balance', label: 'Protestos desportivos com pagamento integrado' },
        { icon: 'space_dashboard', label: 'Painéis especializados para comissários' },
      ],
    },
  ],
  ecosystem: {
    title: 'Um ecossistema conectado',
    // Metade à esquerda, metade à direita da plataforma
    left: [
      { icon: 'event_note', label: 'Organizadores' },
      { icon: 'flag', label: 'Federações' },
      { icon: 'sports_motorsports', label: 'Pilotos' },
    ],
    right: [
      { icon: 'groups', label: 'Equipes' },
      { icon: 'build_circle', label: 'Comissários técnicos' },
      { icon: 'gavel', label: 'Comissários desportivos' },
    ],
  },
  benefits: [
    { icon: 'speed', label: 'Eficiência operacional' },
    { icon: 'route', label: 'Rastreabilidade' },
    { icon: 'visibility', label: 'Transparência' },
    { icon: 'workspace_premium', label: 'Profissionalização do automobilismo' },
  ],
};

/** Seção "Uma plataforma para todos os envolvidos na competição": um cartão por público (o último ocupa a largura toda no desktop). */
export const audience = {
  title: 'Uma plataforma para todos os envolvidos na competição',
  items: [
    { icon: 'assignment', title: 'Organizadores', text: 'Gestão de eventos, inscrições, vendas, campeonatos, pontuação, resultados e fornecedores.' },
    { icon: 'flag', title: 'Pilotos e equipes', text: 'Inscrições, pagamentos, compra de serviços, programação, resultados e protestos.' },
    { icon: 'account_balance', title: 'Federações', text: 'Acompanhamento dos eventos vinculados, inscritos, rankings e gestão técnica e desportiva.' },
    { icon: 'local_shipping', title: 'Fornecedores', text: 'Acesso às informações necessárias para distribuição de motores, pneus e combustível.' },
    { icon: 'build', title: 'Comissários técnicos', text: 'Controle de motores, trocas, pneus, lacres e histórico de equipamentos utilizados.' },
    { icon: 'gavel', title: 'Comissários desportivos', text: 'Gestão de punições, análise de protestos, ocorrências e decisões desportivas.' },
    { icon: 'mic', title: 'Narradores e equipes de transmissão', text: 'Acesso à listagem de pilotos inscritos e respectivas categorias, facilitando a preparação e a cobertura das competições.' },
  ],
};

/** Seção "Tudo o que o piloto precisa em um único lugar" (5ª da página): texto, funcionalidades e as telas do celular. */
export const pilot = {
  title: 'Tudo o que o piloto precisa em um único lugar',
  lead: 'Da inscrição ao resultado final, a Apex Hub oferece uma experiência digital que facilita a participação dos pilotos nas competições automobilísticas.',
  text: 'Com um único cadastro, o piloto pode acessar diferentes eventos, realizar suas inscrições, contratar produtos e serviços adicionais, efetuar pagamentos e acompanhar as informações de suas competições.',
  items: [
    { icon: 'badge', label: 'Cadastro único para participação em diferentes eventos' },
    { icon: 'how_to_reg', label: 'Inscrições online por categoria' },
    { icon: 'shopping_cart', label: 'Compra de pneus, motores, combustível e serviços adicionais' },
    { icon: 'payments', label: 'Pagamentos online' },
    { icon: 'calendar_month', label: 'Acesso à programação do evento' },
    { icon: 'leaderboard', label: 'Consulta de resultados e classificação dos campeonatos' },
    { icon: 'gavel', label: 'Consulta de punições desportivas' },
    { icon: 'flag', label: 'Solicitação de protestos' },
    { icon: 'receipt_long', label: 'Pagamento integrado das taxas de protestos, quando exigidas pelo regulamento' },
  ],
  // Um celular com a visão do piloto. Quando houver a gravação de tela (inscrição, pagamento, resultados), coloque o caminho do vídeo em `video` (ex.: '/video/piloto.mp4')
  // e, se quiser, o quadro inicial em `poster`; enquanto isso, a página real de campeonato rola sozinha dentro do celular.
  video: null as string | null,
  poster: null as string | null,
  screen: { src: '/images/landing-mobile.webp', width: 430, height: 4864, alt: 'Tela do celular com a página de um campeonato: abertura, progresso da temporada, ranking e etapas com inscrições abertas' },
};

/** Seção "Conecte seus fornecedores à operação do evento" (6ª da página). */
export const suppliers = {
  title: 'Conecte seus fornecedores à operação do evento',
  lead: 'Organize a participação dos fornecedores de motores, pneus, combustível e demais produtos ou serviços relacionados à competição.',
  text: 'Cada fornecedor pode possuir seu próprio acesso à plataforma, sendo vinculado aos eventos em que atua e visualizando as informações necessárias para sua operação.',
  items: [
    { icon: 'add_link', label: 'Cadastro e vinculação de fornecedores aos eventos' },
    { icon: 'groups', label: 'Compartilhamento da listagem de pilotos inscritos' },
    { icon: 'inventory_2', label: 'Acompanhamento dos produtos e serviços contratados' },
    { icon: 'tire_repair', label: 'Controle da distribuição de pneus' },
    { icon: 'local_gas_station', label: 'Controle do fornecimento e abastecimento de combustível' },
    { icon: 'precision_manufacturing', label: 'Controle da entrega e distribuição de motores' },
    { icon: 'casino', label: 'Sorteio de motores' },
    { icon: 'hub', label: 'Centralização das informações operacionais do evento' },
  ],
  closing: 'Mais integração entre organizadores e fornecedores, reduzindo a necessidade de planilhas, listas impressas e trocas manuais de informações.',
};

/** Seção "Gestão técnica" (7ª da página): três frentes com foto, benefícios em destaque e fechamento. */
export const technical = {
  title: 'Gestão técnica: controle, rastreabilidade e eficiência nas competições',
  lead: 'Digitalize os processos técnicos das competições automobilísticas com recursos especializados para organizadores, federações, fornecedores e comissários técnicos.',
  text: 'A Apex Hub permite controlar a distribuição, utilização e substituição de equipamentos, além de acompanhar o fornecimento e consumo de combustível durante as competições. Todas as informações são centralizadas em uma única plataforma, proporcionando maior controle operacional, rastreabilidade e transparência.',
  cards: [
    {
      id: 'motores', image: '/images/tecnica/motores.webp', alt: 'Motor de kart OK-N em detalhe, controlado pela gestão técnica de motores do Apex Eventos',
      title: 'Gestão de motores',
      summary: 'Sorteio, distribuição, trocas, histórico de utilização e aplicação automática de punições.',
      items: [
        'Sorteio e distribuição de motores',
        'Vinculação dos motores aos pilotos',
        'Registro e controle das trocas de motores',
        'Histórico individual de utilização de cada motor',
        'Identificação dos pilotos que utilizaram determinado equipamento',
        'Controle da quantidade de trocas realizadas por piloto',
        'Aplicação automática de punições por troca de motor, conforme as regras configuradas para a competição',
      ],
    },
    {
      id: 'pneus', image: '/images/tecnica/pneus.webp', alt: 'Equipe preparando e calibrando pneus de kart no box',
      title: 'Gestão de pneus',
      summary: 'Distribuição, lacres, controle de utilização e rastreabilidade por piloto.',
      items: [
        'Controle de distribuição e entrega de pneus',
        'Registro e controle dos lacres de pneus',
        'Vinculação dos pneus aos pilotos',
        'Controle dos pneus utilizados durante a competição',
        'Histórico de utilização e rastreabilidade dos pneus',
        'Centralização das informações para fiscalização dos comissários técnicos',
      ],
    },
    {
      id: 'combustivel', image: '/images/tecnica/combustivel.webp', alt: 'Integrante de equipe com barba abastecendo um kart no paddock de um campeonato de kart, ao lado de outro integrante',
      title: 'Gestão de combustível',
      summary: 'Distribuição, registro de abastecimentos, histórico e controle de consumo por piloto.',
      items: [
        'Controle do fornecimento e distribuição de combustível',
        'Registro dos abastecimentos realizados durante a competição',
        'Controle da quantidade de combustível fornecida por piloto',
        'Histórico individual de abastecimentos',
        'Acompanhamento do consumo de combustível durante o evento',
        'Integração das informações entre organizadores e fornecedores de combustível',
      ],
    },
  ],
  benefitsTitle: 'Benefícios em destaque',
  benefits: [
    { icon: 'history', title: 'Rastreabilidade', text: 'Histórico de utilização de motores, pneus e combustível.' },
    { icon: 'local_gas_station', title: 'Controle de consumo', text: 'Acompanhamento das quantidades de combustível fornecidas.' },
    { icon: 'settings', title: 'Automação de regulamentos', text: 'Aplicação automática de punições por troca de motor.' },
    { icon: 'account_tree', title: 'Integração operacional', text: 'Organizadores, fornecedores e comissários conectados.' },
  ],
  closing: 'Mais do que digitalizar registros, a Apex Hub integra a gestão técnica à gestão operacional e desportiva, reduzindo controles manuais, facilitando a fiscalização, proporcionando maior controle de consumo e automatizando a aplicação das regras previstas nos regulamentos das competições.',
};

/** Seção "A informação certa para quem precisa dela": compartilhar a listagem de inscritos e as informações do evento com quem atua na competição. */
export const infoShare = {
  title: 'A informação certa para quem precisa dela',
  lead: 'Compartilhe informações do evento com os diferentes profissionais envolvidos na competição, facilitando a comunicação e a integração das atividades.',
  text: 'Disponibilize a listagem de inscritos para narradores, federações, fornecedores e demais envolvidos na operação do evento, proporcionando mais autonomia e reduzindo a necessidade de solicitações manuais de informações.',
  source: 'Listagem de inscritos e informações do evento',
  roles: [
    { id: 'narradores', icon: 'mic', title: 'Narradores', text: 'Acesso à listagem de pilotos e categorias.' },
    { id: 'federacoes', icon: 'account_balance', title: 'Federações', text: 'Acompanhamento dos eventos, inscritos e rankings.' },
    { id: 'motores', icon: 'precision_manufacturing', title: 'Fornecedores de motores', text: 'Informações necessárias para distribuição dos equipamentos.' },
    { id: 'pneus', icon: 'tire_repair', title: 'Fornecedores de pneus', text: 'Acompanhamento dos participantes e da entrega dos pneus.' },
    { id: 'combustivel', icon: 'local_gas_station', title: 'Fornecedores de combustível', text: 'Informações para organização do fornecimento e abastecimento.' },
    { id: 'comissarios', icon: 'gavel', title: 'Comissários', text: 'Acesso aos recursos técnicos e desportivos da competição.' },
  ],
};

/** Seção "Tecnologia para federações de automobilismo" (logo após a gestão desportiva): texto e o que a federação faz e com quem se integra. */
export const federations = {
  title: 'Tecnologia para federações de automobilismo',
  lead: 'A Apex Hub oferece recursos especializados para federações que desejam digitalizar e profissionalizar a gestão de suas competições.',
  text: 'Acompanhe os eventos vinculados à federação, consulte os participantes, publique rankings e utilize os módulos de gestão técnica e desportiva para centralizar os processos conduzidos pelos comissários.',
  closing: 'Um ecossistema digital que promove padronização, rastreabilidade e eficiência operacional.',
  panelTitle: 'Recursos para federações',
  ecosystemTitle: 'Conectando os envolvidos na competição',
  // O que a federação faz na plataforma (do segundo parágrafo)
  actions: [
    { icon: 'link', label: 'Eventos vinculados à federação' },
    { icon: 'groups', label: 'Consulta dos participantes' },
    { icon: 'leaderboard', label: 'Publicação de rankings' },
    { icon: 'build', label: 'Gestão técnica' },
    { icon: 'gavel', label: 'Gestão desportiva' },
  ],
  // Quem se integra (do terceiro parágrafo)
  ecosystem: ['Organizadores', 'Pilotos', 'Fornecedores', 'Comissários técnicos', 'Comissários desportivos'],
};

/** Seção "Gestão desportiva integrada aos regulamentos da competição" (logo após a gestão técnica): texto, funcionalidades e dois fluxos. */
export const sporting = {
  title: 'Gestão desportiva integrada aos regulamentos da competição',
  lead: 'Digitalize o trabalho dos comissários desportivos e centralize o gerenciamento de ocorrências, punições, protestos e decisões durante os eventos automobilísticos.',
  text: 'A Apex Hub disponibiliza um ambiente especializado para a condução dos processos desportivos, conectando pilotos, organizadores, federações e comissários.',
  items: [
    { icon: 'gavel', label: 'Registro e gerenciamento de punições' },
    { icon: 'rule', label: 'Aplicação automática de penalidades conforme regras técnicas configuradas' },
    { icon: 'campaign', label: 'Solicitação de protestos diretamente pelos pilotos' },
    { icon: 'payments', label: 'Pagamento online das taxas de protestos' },
    { icon: 'verified', label: 'Validação do pagamento obrigatório antes da abertura do protesto' },
    { icon: 'space_dashboard', label: 'Painel de análise para comissários desportivos' },
    { icon: 'fact_check', label: 'Avaliação de ocorrências e punições' },
    { icon: 'task_alt', label: 'Deferimento e indeferimento de solicitações' },
    { icon: 'history', label: 'Registro e histórico das decisões desportivas' },
  ],
  closing: 'Mais agilidade, rastreabilidade e transparência na condução das competições.',
  // Fluxo 1: automação de punições por troca de motor (o último passo é o resultado, em destaque)
  penaltyFlow: {
    title: 'Automação de punições por troca de motor',
    steps: [
      { icon: 'build', label: 'Registro da troca de motor' },
      { icon: 'calculate', label: 'Contabilização das trocas do piloto' },
      { icon: 'rule', label: 'Verificação das regras configuradas' },
    ],
    result: { icon: 'gavel', label: 'Aplicação automática da punição' },
    caption: 'Quando o regulamento prevê punições, a plataforma identifica a penalidade correspondente à quantidade de trocas realizadas.',
  },
  // Fluxo 2: protestos desportivos (termina em duas decisões possíveis)
  protestFlow: {
    title: 'Fluxo digital de protestos desportivos',
    steps: [
      { icon: 'campaign', label: 'Piloto inicia a solicitação' },
      { icon: 'payments', label: 'Pagamento da taxa, quando exigida' },
      { icon: 'verified', label: 'Validação do pagamento' },
      { icon: 'send', label: 'Encaminhamento aos comissários' },
    ],
    // Última etapa: a decisão, que termina em deferimento ou indeferimento
    decision: { icon: 'gavel', label: 'Decisão dos comissários' },
    outcomes: [
      { id: 'ok', label: 'Deferimento', icon: 'check_circle' },
      { id: 'no', label: 'Indeferimento', icon: 'cancel' },
    ],
    caption: 'Quando há cobrança obrigatória, o protesto somente é formalizado após a confirmação do pagamento. A decisão permanece sob responsabilidade dos comissários.',
  },
};

/** Seção de campeonatos (4ª da página): texto, funcionalidades e as imagens da composição. */
export const championship = {
  title: 'Seus campeonatos, da primeira etapa ao resultado final',
  lead: 'Organize eventos independentes ou campeonatos com múltiplas etapas, categorias e sistemas de pontuação.',
  text: 'Com a Apex Hub, você centraliza os resultados das competições, acompanha a evolução da pontuação dos pilotos e disponibiliza os rankings do campeonato em uma página pública, facilitando o acesso de pilotos, equipes e torcedores.',
  items: [
    { icon: 'emoji_events', label: 'Gestão de campeonatos e etapas' },
    { icon: 'rule', label: 'Configuração das regras de pontuação' },
    { icon: 'leaderboard', label: 'Controle da pontuação por piloto e categoria' },
    { icon: 'sports_score', label: 'Registro e publicação dos resultados das provas' },
    { icon: 'query_stats', label: 'Acompanhamento da classificação do campeonato' },
    { icon: 'public', label: 'Publicação do ranking geral' },
    { icon: 'history', label: 'Histórico de resultados das etapas' },
  ],
  // Tela do painel administrativo de pontuação: quando houver o print, coloque o caminho aqui (ex.: '/images/painel-pontuacao.webp') e o espaço reservado dá lugar à imagem
  admin: { src: null as string | null, width: 1600, height: 1000, alt: 'Painel administrativo do Apex com a pontuação do campeonato por piloto e categoria' },
  // Gravação do painel: lançamento da pontuação (tem prioridade sobre a imagem)
  adminVideo: { src: '/videos/pontuacao-painel.mp4', poster: '/videos/pontuacao-painel-poster.webp', width: 1280, height: 576, alt: 'Gravação do painel administrativo do Apex: lançamento da pontuação das etapas e a tabela de pontuação por piloto' },
};
