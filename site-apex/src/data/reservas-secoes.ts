/**
 * Seções 3 a 16 da página Apex Reservas (renderizadas por RvBlock.astro).
 * Textos fornecidos pelo time; os itens de lista vão sem o ponto final, como nas demais páginas.
 * `tone`: 'light' (gray-50) ou 'dark' (preto do site; com bg: '800' vira gray-800). Alternam entre si, e a de baixo nunca repete a de cima (a página começa com o topo preto, a seção 2 clara; só "solucoes" e "depoimentos" ficam escuras em sequência, em preto e gray-800).
 * `visual`: o que aparece ao lado (layout 'split') ou abaixo do texto (layout 'stack').
 */

export interface RvCard {
  title: string;
  /** Texto de apoio curto (fica em cinza, logo abaixo do título) */
  sub?: string;
  /** Parágrafos do cartão */
  texts?: string[];
  /** Foto do cartão (arquivo em /public/images/reservas/) */
  image?: string;
  alt?: string;
  /** Posição do corte da foto (CSS object-position), ex.: "50% 0%" mostra o topo */
  pos?: string;
  /** Foto de produto (fundo branco): encaixa inteira, sem cortar */
  contain?: boolean;
  /** Título da lista de itens dentro do cartão (ex.: "Gestão de pistas") */
  listTitle?: string;
  /** Ícone do cartão (quando não tem foto) */
  icon?: string;
  items?: string[];
  link?: { label: string; href: string };
}

export type RvVisual =
  | { type: 'image'; src: string; width: number; height: number; alt: string; notice?: string }
  | { type: 'hotspots'; src: string; width: number; height: number; alt: string; spots: { label: string; x: number; y: number; side: 'left' | 'right' }[] }
  | { type: 'email'; src: string; width: number; height: number; alt: string; from: string; subject: string; time: string }
  | { type: 'drill'; agenda: string; corrida: string; reserva: string; alt: string }
  | { type: 'video';src: string; poster: string; width: number; height: number; label: string; alt: string }
  | { type: 'slot'; icon: string; title: string; note: string }
  | { type: 'cards'; cols: 2 | 3 | 4; cards: RvCard[] }
  | { type: 'compare'; left: RvPanel; right: RvPanel }
  | { type: 'steps'; title: string; closing?: string; steps: { icon: string; title: string; text: string }[]; before?: RvVisual; after?: RvVisual; notice?: string };

export interface RvPanel { icon: string; title: string; items: string[] }

export interface RvSection {
  id: string;
  tone: 'light' | 'dark';
  bg?: '800';
  layout: 'split' | 'stack' | 'rows';
  title: string;
  /** O primeiro parágrafo é a frase de abertura (mais clara); os demais seguem em cinza */
  paragraphs: string[];
  groups?: { title: string; items: string[]; icon?: string }[];
  checks?: string[];
  closing?: string;
  closingAbove?: boolean; // layout 'stack': mostra a frase de fechamento antes do visual
  visual?: RvVisual;
  /** "Como funciona" em linha do tempo animada, dentro da coluna de texto (layout 'split'), depois dos tópicos */
  flow?: { title: string; steps: { icon: string; title: string; text: string }[] };
  /** Aviso visível para validação (mesmo estilo dos avisos de exemplo do site) */
  notice?: string;
}

export const rvSections: RvSection[] = [
  // 3
  {
    id: 'estrutura', tone: 'dark', layout: 'stack',
    title: 'Uma plataforma que se adapta à estrutura do seu kartódromo',
    paragraphs: [
      'Cada kartódromo possui suas próprias características, estruturas e modalidades de pilotagem. Por isso, o Apex Reservas oferece flexibilidade para configurar sua operação de acordo com as particularidades do seu negócio.',
      'Gerencie múltiplas pistas, diferentes traçados e categorias de veículos, criando experiências de pilotagem adequadas aos diferentes perfis de clientes.',
    ],
    visual: {
      type: 'cards', cols: 3,
      cards: [
        { title: 'Múltiplas pistas', texts: ['Gerencie diferentes pistas em um mesmo estabelecimento.'], image: 'pista-multiplas', alt: 'Vista aérea de um complexo com várias pistas de kart lado a lado',
          listTitle: 'Gestão de pistas', items: ['Cadastro de múltiplas pistas em um mesmo estabelecimento', 'Configuração de diferentes traçados para cada pista', 'Organização das pistas disponíveis para cada experiência'] },
        { title: 'Diferentes traçados', texts: ['Configure diferentes experiências em uma mesma pista.'], image: 'pista-tracados', alt: 'Vista aérea de uma pista de kart com um traçado cheio de curvas',
          listTitle: 'Flexibilidade operacional', items: ['Combinação de pistas, traçados e veículos', 'Configuração de diferentes experiências de pilotagem', 'Organização dos recursos disponíveis para a programação das baterias'] },
        { title: 'Tipos de veículos', texts: ['Karts infantis, adultos e diferentes motorizações.'], image: 'pista-veiculos', alt: 'Karts infantis e adultos de várias motorizações alinhados em kartódromo indoor',
          listTitle: 'Gestão de veículos', items: ['Cadastro de diferentes tipos de karts e veículos', 'Diferenciação entre karts infantis e adultos', 'Configuração de diferentes motorizações', 'Organização dos veículos por tipo de experiência'] },
      ],
    },
    closing: 'Uma solução preparada para acompanhar a diversidade e a evolução da sua operação.',
  },
  // 4
  {
    id: 'programacao', tone: 'light', layout: 'stack',
    title: 'Sua programação de pista, do seu jeito',
    paragraphs: [
      'Organize a programação do seu kartódromo com liberdade para combinar diferentes pistas, traçados, tipos de veículos e horários.',
      'Crie baterias e experiências de pilotagem de acordo com sua estratégia operacional e comercial, disponibilizando aos clientes somente os horários programados para reservas.',
    ],
    checks: [
      'Programação de baterias e sessões de pilotagem',
      'Combinação de pistas, traçados e tipos de veículos',
      'Organização de horários para diferentes experiências',
      'Programação de baterias infantis e adultas',
      'Programação de experiências com diferentes motorizações',
      'Gestão da disponibilidade de reservas',
      'Bloqueio de horários e dias específicos',
      'Bloqueio de reservas em datas destinadas a campeonatos, eventos privados ou outras atividades',
    ],
    closing: 'Tenha autonomia para organizar sua operação e comercializar diferentes experiências de acordo com a disponibilidade da sua estrutura.',
    closingAbove: true,
    visual: { type: 'video', src: '/videos/programacao.mp4', poster: '/videos/programacao-poster.webp', width: 1280, height: 574, label: 'Programação de baterias', alt: 'Gravação da ferramenta de programação de baterias do Apex Reservas, combinando pistas, traçados, veículos e horários' },
  },
  // 5
  {
    id: 'formas', tone: 'dark', bg: '800', layout: 'stack',
    title: 'Diferentes formas de reservar. Mais possibilidades de vender.',
    paragraphs: [
      'Atenda desde clientes que desejam participar individualmente de uma bateria até grupos que buscam uma experiência exclusiva de pilotagem.',
      'Com o Apex Reservas, seu estabelecimento pode comercializar vagas individuais ou disponibilizar horários completos para contratação exclusiva.',
    ],
    visual: {
      type: 'cards', cols: 2,
      cards: [
        { title: 'Reservas individuais', texts: ['O cliente escolhe uma experiência, seleciona um horário disponível e realiza sua reserva, compartilhando a bateria com outros participantes.'], image: 'reserva-individual', alt: 'Piloto de capacete dirigindo um kart azul numa curva da pista', pos: '42% 40%' },
        { title: 'Reservas de baterias fechadas', texts: ['O cliente contrata integralmente uma bateria, realiza o pagamento e garante a exclusividade do horário para seu grupo de convidados.', 'Ideal para encontros de amigos, aniversários, confraternizações e experiências corporativas.'], image: 'reserva-fechada', alt: 'Grupo de pilotos disputando uma bateria de kart em uma pista coberta' },
      ],
    },
    closing: 'Mais flexibilidade para seus clientes e novas oportunidades comerciais para o seu negócio.',
  },
  // 6
  {
    id: 'convidados', tone: 'light', layout: 'rows',
    title: 'Seu cliente organiza os convidados. Você garante a venda da bateria.',
    paragraphs: [
      'Simplifique a organização de grupos e experiências exclusivas com a gestão de convidados do Apex Reservas.',
      'Ao contratar uma bateria fechada, o cliente realiza o pagamento integral do horário e pode convidar seus amigos para participarem da experiência. Cada convidado complementa seu próprio cadastro, enquanto o responsável pela reserva acompanha o preenchimento das vagas.',
    ],
    groups: [
      { title: 'Para quem realiza a reserva', icon: 'person', items: ['Contratação exclusiva da bateria', 'Convite aos participantes', 'Preenchimento individual dos cadastros pelos convidados', 'Acompanhamento dos participantes confirmados', 'Controle das vagas ainda disponíveis no grupo'] },
      { title: 'Para o kartódromo', icon: 'storefront', items: ['Comercialização integral do horário', 'Pagamento antecipado da bateria', 'Organização prévia dos participantes', 'Redução do trabalho administrativo', 'Mais agilidade no atendimento do grupo'] },
    ],
    closing: 'Uma experiência mais organizada para todos, sem que o kartódromo precise intermediar o cadastro de cada participante.',
    flow: {
      title: 'Como funciona',
      steps: [
        { icon: 'event_available', title: 'Cliente escolhe a bateria', text: 'Seleciona uma experiência e um horário exclusivo.' },
        { icon: 'account_balance_wallet', title: 'Realiza o pagamento integral', text: 'Garante a contratação de toda a bateria.' },
        { icon: 'share', title: 'Convida seus amigos', text: 'Compartilha o convite com os participantes.' },
        { icon: 'how_to_reg', title: 'Convidados realizam seus cadastros', text: 'Cada participante informa seus próprios dados.' },
        { icon: 'groups', title: 'Acompanha o preenchimento das vagas', text: 'O responsável visualiza a composição do grupo.' },
        { icon: 'flag', title: 'Todos prontos para a experiência', text: 'O kartódromo recebe o grupo previamente organizado.' },
      ],
    },
  },
  // 7
  {
    id: 'agenda', tone: 'dark', layout: 'split',
    title: 'Toda a operação do seu kartódromo em uma única agenda',
    paragraphs: [
      'Centralize as reservas realizadas pela internet e aquelas registradas diretamente pela equipe do estabelecimento.',
      'Acompanhe a programação das baterias, os horários reservados, os participantes e os recursos vinculados a cada experiência de pilotagem.',
    ],
    checks: [
      'Agenda centralizada de reservas',
      'Visualização das baterias programadas',
      'Organização dos pilotos por data e horário',
      'Identificação dos participantes de cada bateria',
      'Visualização das pistas, traçados e veículos programados',
      'Acompanhamento de reservas individuais e fechadas',
      'Controle dos horários disponíveis, reservados e bloqueados',
      'Organização antecipada dos participantes',
    ],
    closing: 'Tenha uma visão clara da sua operação diária, reduza controles manuais e prepare sua equipe para receber os clientes de forma mais organizada.',
    visual: { type: 'drill', agenda: '/images/rv-agenda-hero.webp', corrida: '/images/reservas/detalhe-corrida.webp', reserva: '/images/reservas/detalhe-reserva.webp', alt: 'Agenda de reservas do Apex Reservas com calendário do mês, detalhe da corrida e detalhe da reserva' },
  },
  // 8
  {
    id: 'produtos', tone: 'light', layout: 'split',
    title: 'Vá além das reservas e amplie suas oportunidades de receita',
    paragraphs: [
      'Comercialize produtos, serviços e equipamentos adicionais diretamente no processo de reserva das experiências de pilotagem.',
      'O Apex Reservas permite que seu estabelecimento disponibilize itens complementares para venda ou locação, oferecendo mais conveniência aos clientes e novas oportunidades de faturamento.',
    ],
    visual: {
      type: 'hotspots', src: '/images/reservas/venda-produtos.webp', width: 900, height: 1125,
      alt: 'Piloto de macacão vermelho: locação de macacão e luvas e venda de balaclava no kartódromo',
      spots: [
        { label: 'Venda de balaclava', x: 53, y: 13, side: 'right' },
        { label: 'Locação de macacão', x: 50, y: 40, side: 'right' },
        { label: 'Locação de luvas', x: 57, y: 70, side: 'right' },
      ],
    },
    groups: [
      { title: 'Venda de produtos', items: ['Balaclavas', 'Acessórios de pilotagem', 'Outros produtos comercializados pelo estabelecimento'] },
      { title: 'Locação de equipamentos', items: ['Luvas', 'Macacões', 'Outros equipamentos utilizados nas experiências de pilotagem'] },
    ],
    closing: 'Permita que seus clientes contratem os itens necessários antecipadamente, facilitando a preparação da equipe, reduzindo atividades na recepção e contribuindo para aumentar o ticket médio de cada reserva.',
  },
  // 9
  {
    id: 'documentacao', tone: 'dark', layout: 'stack',
    title: 'Menos burocracia. Mais tempo para a experiência.',
    paragraphs: [
      'Digitalize o preenchimento e a assinatura dos termos de responsabilidade necessários para a participação nas experiências de pilotagem.',
      'Com o Apex Reservas, os participantes podem realizar seus cadastros e assinar digitalmente os termos, reduzindo a necessidade de preenchimento de documentos físicos no momento da chegada ao estabelecimento.',
    ],
    checks: [
      'Cadastro individual dos participantes',
      'Assinatura digital de termos de responsabilidade',
      'Centralização das informações dos participantes',
      'Organização antecipada da documentação',
      'Redução de formulários impressos e processos manuais',
    ],
    closing: 'Simplifique os procedimentos administrativos, agilize o atendimento na recepção e proporcione uma experiência mais fluida aos seus clientes.',
    visual: {
      type: 'compare',
      left: { icon: 'content_copy', title: 'Processo convencional', items: ['Preenchimento de fichas na recepção', 'Assinatura de documentos físicos', 'Organização manual das informações', 'Maior volume de atividades no atendimento'] },
      right: { icon: 'task', title: 'Com Apex Reservas', items: ['Cadastro digital dos participantes', 'Assinatura digital dos termos', 'Informações centralizadas', 'Preparação antecipada para o atendimento'] },
    },
  },
  // 10
  {
    id: 'comunicacao', tone: 'light', layout: 'split',
    title: 'Seus clientes informados e preparados para entrar na pista',
    paragraphs: [
      'Automatize a comunicação com os participantes e disponibilize as informações necessárias para que aproveitem suas experiências de pilotagem.',
      'Após a realização da reserva, o Apex Reservas envia comunicações por e-mail, confirmando a contratação e fornecendo orientações sobre os procedimentos de participação.',
    ],
    checks: [
      'Envio de confirmação da reserva por e-mail',
      'Comunicação das informações da experiência contratada',
      'Orientações sobre os procedimentos de pilotagem',
      'Instruções para a participação na atividade',
      'Redução da necessidade de comunicações manuais',
    ],
    closing: 'Proporcione mais segurança, organização e clareza aos clientes desde o momento da reserva até sua chegada ao kartódromo.',
    visual: { type: 'email', from: 'Veloz.Race', subject: 'Reserva confirmada: 12 de março, 14:50', time: '12 mar, 10:42', src: '/images/reservas/confirmacao-reserva.webp', width: 992, height: 1202, alt: 'Confirmação de reserva de kart por e-mail com data, pista, traçado e instruções para os participantes' },
  },
  // 11
  {
    id: 'financeiro', tone: 'dark', bg: '800', layout: 'split',
    title: 'Controle suas vendas e tenha autonomia sobre seus recebimentos',
    paragraphs: [
      'Gerencie as movimentações financeiras das suas reservas, vendas de produtos e locações de equipamentos em um painel financeiro centralizado.',
      'Acompanhe seus recebimentos, consulte os valores disponíveis e realize operações financeiras diretamente pela plataforma, com transparência sobre as taxas e movimentações.',
    ],
    checks: [
      'Pagamentos online por Pix e cartão de crédito',
      'Acompanhamento das vendas de reservas',
      'Controle das vendas de produtos e serviços adicionais',
      'Consulta dos pagamentos realizados',
      'Visualização dos valores a receber',
      'Consulta do saldo disponível para resgate',
      'Solicitação de resgates financeiros',
      'Acompanhamento dos valores já resgatados',
      'Gestão de estornos de pagamentos',
      'Transparência sobre as taxas aplicadas',
      'Flexibilidade para absorver ou repassar as taxas aos clientes',
    ],
    closing: 'Mais controle financeiro, transparência e autonomia para administrar as receitas do seu estabelecimento.',
    visual: {
      type: 'video', src: '/videos/financeiro.mp4', poster: '/videos/financeiro-poster.webp', width: 1280, height: 762, label: 'Painel financeiro',
      alt: 'Gravação do painel financeiro do Apex: valor disponível para resgate, valor a receber, resgatado no mês e extrato por mês',
    },
  },
  // 12
  {
    id: 'jornada', tone: 'light', layout: 'stack',
    title: 'Da primeira reserva à próxima experiência',
    paragraphs: [
      'Ofereça aos seus clientes uma jornada digital completa, intuitiva e personalizada, desde a escolha da experiência de pilotagem até o acompanhamento de suas reservas.',
      'Com o Apex Reservas, o cliente possui autonomia para organizar sua participação, contratar serviços adicionais e acessar as informações necessárias para aproveitar a experiência.',
    ],
    checks: [
      'Consulta das experiências disponíveis',
      'Escolha de datas e horários',
      'Reservas individuais ou baterias fechadas',
      'Pagamentos online',
      'Convite de amigos para experiências exclusivas',
      'Acompanhamento do cadastro dos convidados',
      'Compra de produtos adicionais',
      'Locação de equipamentos de pilotagem',
      'Assinatura digital dos termos de responsabilidade',
      'Recebimento de confirmações e instruções por e-mail',
      'Consulta ao histórico de reservas realizadas',
    ],
    visual: {
      type: 'steps', title: 'Jornada do cliente', closing: 'Uma experiência digital que começa antes da chegada à pista e continua disponível para as próximas aventuras.',
      steps: [
        { icon: 'smartphone', title: 'Acessa o site', text: 'Conhece as experiências oferecidas pelo kartódromo.' },
        { icon: 'calendar_month', title: 'Escolhe sua experiência', text: 'Seleciona a bateria, data e horário.' },
        { icon: 'groups', title: 'Define a modalidade de reserva', text: 'Individual ou exclusiva para seu grupo.' },
        { icon: 'shopping_bag', title: 'Personaliza sua experiência', text: 'Compra produtos e contrata equipamentos adicionais.' },
        { icon: 'account_balance_wallet', title: 'Realiza o pagamento', text: 'Confirma sua reserva online.' },
        { icon: 'person_add', title: 'Organiza seus convidados', text: 'Quando se trata de uma bateria fechada.' },
        { icon: 'task', title: 'Assina os termos', text: 'Realiza os procedimentos de documentação digitalmente.' },
        { icon: 'mail', title: 'Recebe as orientações', text: 'Consulta a confirmação e as instruções por e-mail.' },
        { icon: 'flag', title: 'Vive a experiência', text: 'Comparece ao kartódromo para pilotar.' },
        { icon: 'history', title: 'Acessa seu histórico', text: 'Consulta suas reservas realizadas.' },
      ],
    },
  },
  // 13
  {
    id: 'negocios', tone: 'dark', layout: 'stack',
    title: 'Tecnologia para diferentes negócios e experiências de pilotagem',
    paragraphs: [
      'O Apex Reservas foi desenvolvido para atender operações que comercializam horários, sessões e experiências de pilotagem, permitindo configurar diferentes estruturas, veículos e modalidades de participação.',
      'Seja para uma operação de kart rental indoor, um complexo automobilístico com múltiplas pistas ou uma empresa de experiências com veículos esportivos, a plataforma oferece flexibilidade para organizar e comercializar suas atividades.',
    ],
    visual: {
      type: 'cards', cols: 2,
      cards: [
        { title: 'Kartódromos indoor', texts: ['Gestão de baterias, veículos, horários e experiências em pistas cobertas.'], image: 'negocio-indoor', alt: 'Karts em uma pista indoor coberta' },
        { title: 'Kartódromos outdoor', texts: ['Gestão de múltiplas pistas, traçados e modalidades de kart rental.'], image: 'negocio-outdoor', alt: 'Três karts disputando posição em uma curva do kartódromo' },
        { title: 'Experiências com carros', texts: ['Comercialização de sessões e experiências com veículos esportivos.'], image: 'negocio-carros', alt: 'Carro esportivo azul em uma curva de circuito, com o piloto ao volante' },
        { title: 'Experiências para grupos', texts: ['Baterias exclusivas para aniversários, confraternizações e encontros corporativos.'], image: 'negocio-grupos', alt: 'Grupo de amigos ao lado de karts: bateria fechada para aniversário e confraternização em kartódromo' },
      ],
    },
  },
  // 14 (perfis)
  {
    id: 'perfis', tone: 'light', layout: 'stack',
    title: 'Benefícios para todos os envolvidos',
    paragraphs: [],
    visual: {
      type: 'cards', cols: 2,
      cards: [
        { title: 'Proprietários e gestores', icon: 'work', items: ['Novas oportunidades de faturamento', 'Comercialização integral de baterias fechadas', 'Autonomia financeira', 'Controle centralizado da operação', 'Canal de vendas disponível 24 horas'] },
        { title: 'Equipe de atendimento', icon: 'headset_mic', items: ['Redução do atendimento manual', 'Cadastros realizados antecipadamente', 'Documentação digital', 'Comunicações automatizadas', 'Agenda centralizada de reservas'] },
        { title: 'Equipe operacional', icon: 'settings', items: ['Programação organizada das baterias', 'Identificação dos participantes', 'Organização de pistas e veículos', 'Preparação dos equipamentos contratados', 'Visibilidade da programação diária'] },
        { title: 'Clientes e pilotos', icon: 'groups', items: ['Autonomia para realizar reservas', 'Experiências individuais ou exclusivas', 'Organização dos próprios convidados', 'Pagamentos e documentação digital', 'Histórico de reservas'] },
      ],
    },
  },
  // 15: seção compartilhada com a Home e a página de Eventos (veja solucoesSection)
  solucoesSection({ eventos: true }),
  // 16
  {
    id: 'depoimentos', tone: 'dark', bg: '800', layout: 'stack',
    title: 'Quem utiliza a Apex Hub conhece a diferença',
    paragraphs: [
      'Conheça a experiência de gestores e proprietários de kartódromos que utilizam o Apex Reservas para organizar suas operações, comercializar experiências de pilotagem e oferecer um atendimento mais eficiente aos seus clientes.',
    ],
    visual: { type: 'slot', icon: 'format_quote', title: 'Depoimento', note: 'Depoimento de um gestor ou proprietário de kartódromo que usa o Apex Reservas, com nome, cargo e foto.' },
  },
];

/**
 * Seção "Seu kartódromo tem diferentes operações. A Apex Hub tem soluções para elas.", usada na Home, em Eventos e em Reservas.
 * O parâmetro `links` diz quais cartões levam o botão "Conheça": em cada página fica de fora o cartão da própria página.
 */
export function solucoesSection(links: { eventos?: boolean; reservas?: boolean }, id = 'solucoes'): RvSection {
  return {
    id, tone: 'dark', layout: 'stack',
    title: 'Seu kartódromo tem diferentes operações. A Apex Hub tem soluções para elas.',
    paragraphs: [
      'Seja para organizar competições automobilísticas ou comercializar experiências de pilotagem, a Apex Hub oferece soluções especializadas para as diferentes atividades do seu estabelecimento.',
      'Com o Apex Eventos, você gerencia campeonatos, inscrições, pontuações, resultados, fornecedores e processos técnicos e desportivos.',
      'Com o Apex Reservas, você organiza sua operação diária, programa baterias, comercializa reservas, gerencia participantes e acompanha seus recebimentos.',
    ],
    visual: {
      type: 'cards', cols: 2,
      cards: [
        { title: 'Apex Eventos', sub: 'Competições automobilísticas', icon: 'emoji_events', items: ['Campeonatos e etapas', 'Inscrições de pilotos', 'Pontuação e resultados', 'Gestão técnica e desportiva', 'Gestão de fornecedores'], link: links.eventos ? { label: 'Conheça o Apex Eventos', href: '/eventos' } : undefined },
        { title: 'Apex Reservas', sub: 'Operação diária e entretenimento', icon: 'calendar_month', items: ['Pistas, traçados e veículos', 'Programação de baterias', 'Reservas individuais e fechadas', 'Produtos e equipamentos', 'Gestão comercial e financeira'], link: links.reservas ? { label: 'Conheça o Apex Reservas', href: '/reservas' } : undefined },
      ],
    },
    closing: 'Escolha a solução ideal para o seu negócio ou combine as duas para ampliar suas possibilidades de gestão.',
  };
}
