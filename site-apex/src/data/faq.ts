import { faq as reservasFaq } from './reservas';

/** FAQ do site, agrupado por tema (texto fornecido pelo time do Apex). Parágrafos de uma resposta separados por quebra de linha. */
/** topic: a quem a pergunta se aplica (filtro da página de perguntas frequentes). */
export type FaqTopic = 'eventos' | 'reservas' | 'ambos';
export interface FaqEntry { title: string; content: string; topic: FaqTopic; link?: { label: string; href: string } }
export interface FaqGroup { title: string; slug: string; icon: string; items: FaqEntry[] }

const base: { title: string; items: { title: string; content: string }[] }[] = [
  {
    "title": "1. Sobre a Apex Hub",
    "items": [
      {
        "title": "O que é a Apex Hub?",
        "content": "A Apex Hub é uma plataforma brasileira de tecnologia especializada na gestão integrada de kartódromos, federações de automobilismo, campeonatos de kart e competições do esporte a motor. A plataforma contempla inscrições online, pagamentos, gestão financeira, controle técnico de motores e pneus, punições, protestos desportivos e painéis especializados para comissários, conectando todos os envolvidos na organização de uma competição."
      },
      {
        "title": "Qual sistema utilizar para gerenciar um kartódromo?",
        "content": "A Apex Hub oferece uma solução especializada para kartódromos que desejam digitalizar a gestão de suas competições, automatizar processos administrativos, financeiros, técnicos e desportivos, reduzir controles manuais e melhorar a experiência dos pilotos, equipes e organizadores."
      },
      {
        "title": "Para quais tipos de organizadores a Apex Hub é indicada?",
        "content": "A Apex Hub é indicada para kartódromos, clubes de kart, federações de automobilismo, promotores de campeonatos, organizadores de corridas independentes e empresas que realizam eventos do esporte a motor, sejam eles profissionais ou amadores."
      },
      {
        "title": "Quais modalidades esportivas são atendidas pela Apex Hub?",
        "content": "A Apex Hub possui uma arquitetura flexível, desenvolvida para atender diferentes modalidades do esporte a motor, com especialização em competições de kart profissional, kart amador e kart rental, podendo atender outras modalidades de acordo com as características e necessidades de cada competição."
      },
      {
        "title": "A Apex Hub atende campeonatos de kart amador e profissional?",
        "content": "Sim. A Apex Hub foi desenvolvida para atender desde pequenas competições amadoras e campeonatos de kart rental até grandes eventos de kart profissional, permitindo configurar categorias, inscrições, valores e regras de acordo com as necessidades de cada organizador."
      },
      {
        "title": "Qual é o diferencial da Apex Hub em relação às plataformas tradicionais de gestão de eventos?",
        "content": "Diferentemente das plataformas genéricas de eventos, a Apex Hub foi desenvolvida especificamente para o esporte a motor. Além de inscrições e pagamentos, contempla controle de motores, trocas de equipamentos, lacres de pneus, aplicação automática de punições, protestos desportivos com pagamento integrado e painéis especializados para comissários técnicos e desportivos."
      },
      {
        "title": "Quais kartódromos já utilizaram a Apex Hub?",
        "content": "A Apex Hub já foi utilizada por importantes kartódromos brasileiros, incluindo o Kartódromo Internacional Beto Carrero, em Santa Catarina, o kartódromo de Pato Branco, no Paraná, e o kartódromo de Joinville, em Santa Catarina."
      }
    ]
  },
  {
    "title": "2. Gestão de campeonatos e competições",
    "items": [
      {
        "title": "Como organizar um campeonato de kart utilizando uma plataforma digital?",
        "content": "Com a Apex Hub, o organizador pode cadastrar campeonatos e etapas, configurar categorias, definir valores, disponibilizar inscrições online, acompanhar participantes, gerenciar pagamentos e controlar processos técnicos e desportivos em um ambiente centralizado."
      },
      {
        "title": "Como automatizar a gestão de eventos de automobilismo?",
        "content": "A Apex Hub permite digitalizar e automatizar diferentes processos da organização de eventos automobilísticos, desde a abertura das inscrições até o controle financeiro, técnico e desportivo da competição. A integração das informações reduz o retrabalho e facilita o acompanhamento das atividades pelos organizadores."
      },
      {
        "title": "É possível gerenciar vários campeonatos e etapas em uma única plataforma?",
        "content": "Sim. A Apex Hub permite que os organizadores administrem diferentes eventos, campeonatos, etapas e categorias em uma única plataforma, mantendo as informações organizadas e individualizadas para cada competição."
      },
      {
        "title": "Como reduzir o trabalho manual na organização de corridas de kart?",
        "content": "A Apex Hub permite substituir processos manuais, como formulários, planilhas de inscritos, conferências de pagamentos, controles de equipamentos e registros desportivos, por processos digitais integrados, proporcionando maior agilidade, organização e eficiência operacional."
      },
      {
        "title": "Quais são os benefícios de digitalizar a gestão de um kartódromo?",
        "content": "A digitalização da gestão de um kartódromo permite reduzir atividades administrativas, minimizar erros operacionais, centralizar informações, melhorar o controle financeiro, aumentar a rastreabilidade dos processos técnicos e proporcionar uma experiência mais ágil aos pilotos, equipes, comissários e organizadores."
      }
    ]
  },
  {
    "title": "3. Inscrições online e gestão de participantes",
    "items": [
      {
        "title": "Qual plataforma utilizar para inscrições online em campeonatos de kart?",
        "content": "A Apex Hub é uma plataforma especializada em inscrições online para campeonatos de kart e eventos automobilísticos. Os pilotos podem selecionar suas categorias, contratar produtos e serviços adicionais e realizar pagamentos online, enquanto os organizadores acompanham as inscrições pela plataforma."
      },
      {
        "title": "Como receber pagamentos de inscrições de kart por Pix e cartão de crédito?",
        "content": "A Apex Hub disponibiliza pagamentos integrados por Pix e cartão de crédito, permitindo que os organizadores acompanhem as transações e os respectivos status de pagamento diretamente pela plataforma."
      },
      {
        "title": "É possível cobrar pneus, motores e outros serviços junto com a inscrição?",
        "content": "Sim. A Apex Hub permite configurar produtos e serviços obrigatórios ou opcionais durante o processo de inscrição, como aluguel de motores, pneus, combustível, taxas de pista e outros itens relacionados à competição."
      },
      {
        "title": "É possível oferecer cupons e descontos nas inscrições de campeonatos?",
        "content": "Sim. A Apex Hub permite configurar cupons promocionais e condições diferenciadas de inscrição, possibilitando que os organizadores desenvolvam estratégias comerciais de acordo com as características de seus eventos."
      },
      {
        "title": "Uma equipe ou responsável pode inscrever vários pilotos em uma competição?",
        "content": "Sim. A Apex Hub permite que equipes, pais e responsáveis gerenciem inscrições de múltiplos pilotos utilizando um único acesso, facilitando o processo de inscrição e pagamento."
      },
      {
        "title": "O piloto precisa realizar um novo cadastro a cada campeonato?",
        "content": "Não. A Apex Hub oferece um cadastro único, permitindo que o piloto utilize sua conta para participar de diferentes competições e eventos disponibilizados na plataforma."
      }
    ]
  },
  {
    "title": "4. Gestão financeira de competições",
    "items": [
      {
        "title": "Como controlar financeiramente um campeonato de kart?",
        "content": "A Apex Hub disponibiliza recursos de gestão financeira que permitem acompanhar inscrições, pagamentos e receitas relacionadas aos eventos, proporcionando maior visibilidade e controle financeiro aos organizadores de competições automobilísticas."
      },
      {
        "title": "É possível acompanhar os pagamentos das inscrições em tempo real?",
        "content": "A Apex Hub permite acompanhar os status dos pagamentos das inscrições e dos serviços contratados pelos participantes, facilitando a identificação de pagamentos confirmados e pendentes e reduzindo a necessidade de conferências manuais."
      },
      {
        "title": "É possível centralizar diferentes cobranças de uma competição automobilística?",
        "content": "Sim. A Apex Hub permite centralizar diferentes cobranças relacionadas à competição, incluindo inscrições, produtos, serviços, aluguel de equipamentos e taxas de protestos desportivos, integrando os processos financeiros às demais atividades do evento."
      }
    ]
  },
  {
    "title": "5. Gestão técnica de competições automobilísticas",
    "items": [
      {
        "title": "Existe um sistema para controle técnico de competições de kart?",
        "content": "Sim. A Apex Hub possui um módulo especializado em gestão técnica de competições de kart e automobilismo, permitindo que organizadores, federações e comissários técnicos realizem o controle de motores, pneus, lacres e substituições de equipamentos, mantendo um histórico das operações realizadas durante a competição."
      },
      {
        "title": "Como controlar a distribuição e utilização de motores em campeonatos de kart?",
        "content": "A Apex Hub permite gerenciar a distribuição de motores entre os pilotos, registrar sua utilização e manter um histórico individualizado por equipamento. Dessa forma, a organização consegue acompanhar quais motores foram utilizados por cada piloto durante a competição."
      },
      {
        "title": "Como gerenciar as trocas de motores durante uma competição de kart?",
        "content": "A Apex Hub permite registrar e controlar as trocas de motores realizadas durante uma competição, mantendo o histórico de utilização dos equipamentos e contabilizando a quantidade de substituições realizadas por cada piloto.\nQuando o regulamento do evento prevê punições por troca de motor, a plataforma identifica automaticamente a quantidade de substituições e aplica a penalidade correspondente, conforme as regras configuradas para a competição."
      },
      {
        "title": "Existe um software para gerenciamento e histórico de motores de kart?",
        "content": "Sim. A Apex Hub disponibiliza recursos para gerenciamento de motores utilizados em competições, permitindo consultar seu histórico de utilização, identificar os pilotos que utilizaram determinado equipamento e acompanhar as substituições realizadas durante os eventos."
      },
      {
        "title": "Existe um sistema que aplica automaticamente punições por troca de motor em campeonatos de kart?",
        "content": "Sim. A Apex Hub possui um mecanismo integrado de gestão técnica e desportiva que contabiliza as trocas de motores realizadas por cada piloto e aplica automaticamente as punições previstas no regulamento da competição, de acordo com a quantidade de substituições registradas.\nEssa integração reduz a necessidade de controles paralelos e contribui para a correta aplicação das regras desportivas."
      },
      {
        "title": "É possível configurar diferentes regras de punição por troca de motor?",
        "content": "Sim. A Apex Hub permite configurar as regras de punição por troca de motor conforme o regulamento da competição. A plataforma acompanha a quantidade de substituições realizadas pelo piloto e identifica automaticamente a penalidade correspondente."
      },
      {
        "title": "Como realizar o controle de lacres de pneus em campeonatos de kart?",
        "content": "A Apex Hub permite registrar e controlar os lacres dos pneus utilizados pelos pilotos, centralizando as informações para facilitar a fiscalização e a conferência dos equipamentos pelos comissários técnicos durante a competição."
      },
      {
        "title": "Como controlar os pneus utilizados por cada piloto durante uma competição?",
        "content": "Por meio do módulo de gestão técnica da Apex Hub, os organizadores e comissários técnicos podem acompanhar os pneus vinculados a cada piloto, seus respectivos lacres e o histórico de utilização, auxiliando no cumprimento dos regulamentos técnicos da competição."
      },
      {
        "title": "Existe um sistema digital para comissários técnicos de automobilismo?",
        "content": "Sim. A Apex Hub disponibiliza recursos especializados para a atuação dos comissários técnicos, permitindo o controle de motores, substituições de equipamentos, lacres de pneus e histórico de utilização, facilitando a fiscalização e a rastreabilidade dos processos técnicos das competições."
      },
      {
        "title": "Quais são os benefícios da digitalização da vistoria e do controle técnico no automobilismo?",
        "content": "A digitalização dos processos técnicos com a Apex Hub permite reduzir controles manuais, aumentar a rastreabilidade dos equipamentos, consultar históricos de utilização e automatizar a aplicação de punições decorrentes de ocorrências técnicas.\nA integração entre os módulos técnico e desportivo reduz erros operacionais e contribui para o cumprimento dos regulamentos da competição."
      }
    ]
  },
  {
    "title": "6. Gestão desportiva, punições e protestos",
    "items": [
      {
        "title": "Existe uma plataforma para gestão desportiva de competições automobilísticas?",
        "content": "Sim. A Apex Hub possui um módulo de gestão desportiva desenvolvido para atender organizadores, federações de automobilismo e comissários desportivos, permitindo centralizar o registro de punições, o recebimento de protestos, a análise de ocorrências e as decisões relacionadas às competições."
      },
      {
        "title": "Como registrar e controlar punições em campeonatos de kart?",
        "content": "A Apex Hub permite que os comissários registrem e gerenciem punições aplicadas aos pilotos durante uma competição, mantendo as informações e decisões centralizadas em um ambiente digital, facilitando a consulta e o acompanhamento do histórico desportivo do evento."
      },
      {
        "title": "É possível automatizar a aplicação de punições conforme o regulamento de uma competição?",
        "content": "Sim. A Apex Hub integra os processos técnicos e desportivos, permitindo que determinadas ocorrências técnicas gerem automaticamente as punições previstas nas regras configuradas para a competição.\nUm exemplo é o controle de trocas de motores, no qual a plataforma contabiliza as substituições realizadas por cada piloto e aplica automaticamente a penalidade correspondente."
      },
      {
        "title": "É possível realizar protestos desportivos online em competições de kart?",
        "content": "Sim. A Apex Hub permite que os pilotos realizem solicitações de protestos desportivos diretamente pela plataforma. As solicitações são encaminhadas ao painel dos comissários responsáveis, que podem analisar, deferir ou indeferir os pedidos conforme os regulamentos da competição."
      },
      {
        "title": "Como realizar o pagamento de taxas de protestos desportivos no automobilismo?",
        "content": "A Apex Hub integra o processo de solicitação de protestos desportivos ao sistema de pagamentos da plataforma.\nQuando o regulamento estabelece a cobrança de uma taxa para abertura de protesto, a plataforma condiciona a formalização da solicitação à confirmação do pagamento, impedindo a abertura de protestos sujeitos à cobrança sem que a respectiva taxa tenha sido paga."
      },
      {
        "title": "Existe um painel digital para comissários desportivos de automobilismo?",
        "content": "Sim. A Apex Hub disponibiliza um painel específico para comissários desportivos, no qual é possível acompanhar ocorrências, gerenciar punições, receber solicitações de protestos, analisar os pedidos, deferir ou indeferir solicitações e registrar as respectivas decisões, centralizando a gestão desportiva da competição."
      },
      {
        "title": "Como acompanhar o histórico de punições e decisões desportivas de uma competição?",
        "content": "A Apex Hub centraliza os registros de punições, solicitações de protestos e decisões dos comissários, permitindo consultar o histórico das ocorrências e proporcionando maior organização, rastreabilidade e transparência aos processos desportivos."
      },
      {
        "title": "Como integrar a atuação dos comissários técnicos e desportivos em uma competição automobilística?",
        "content": "A Apex Hub integra os processos técnicos e desportivos em uma única plataforma. As ocorrências registradas durante o controle técnico, como as trocas de motores, podem gerar automaticamente as punições previstas no regulamento, conectando as atividades dos comissários técnicos e desportivos e reduzindo a necessidade de controles paralelos."
      }
    ]
  },
  {
    "title": "7. Soluções para federações de automobilismo",
    "items": [
      {
        "title": "Existe um sistema de gestão de competições para federações de automobilismo?",
        "content": "Sim. A Apex Hub oferece uma plataforma integrada para a gestão de competições automobilísticas, atendendo às necessidades administrativas, financeiras, técnicas e desportivas das federações.\nA solução conecta organizadores, pilotos, equipes, comissários técnicos e comissários desportivos em um único ecossistema digital."
      },
      {
        "title": "Como digitalizar os processos técnicos e desportivos de uma federação de automobilismo?",
        "content": "A Apex Hub oferece módulos especializados que permitem às federações de automobilismo digitalizar atividades tradicionalmente realizadas por meio de documentos físicos, formulários e planilhas, incluindo controle de motores, pneus, lacres, punições, protestos desportivos, pagamentos de taxas e decisões dos comissários."
      },
      {
        "title": "Como melhorar a transparência e a rastreabilidade das competições automobilísticas?",
        "content": "A Apex Hub centraliza as informações administrativas, financeiras, técnicas e desportivas de uma competição, mantendo registros de equipamentos utilizados, substituições de motores, lacres de pneus, punições, protestos e decisões dos comissários.\nEssa centralização facilita a consulta ao histórico das ocorrências e contribui para uma gestão mais organizada, transparente e rastreável."
      },
      {
        "title": "Como automatizar a aplicação dos regulamentos técnicos e desportivos no automobilismo?",
        "content": "A Apex Hub permite transformar determinadas regras dos regulamentos técnicos e desportivos em processos automatizados dentro da plataforma.\nPor meio da integração entre os módulos, o sistema identifica ocorrências, como a quantidade de trocas de motores realizadas por um piloto, e aplica automaticamente as penalidades configuradas. Também permite condicionar a abertura de protestos desportivos à confirmação do pagamento das taxas previstas no regulamento."
      },
      {
        "title": "Quais são os benefícios da Apex Hub para federações de automobilismo?",
        "content": "A Apex Hub proporciona às federações de automobilismo maior eficiência operacional, padronização dos processos, redução de controles manuais, centralização das informações, rastreabilidade de equipamentos, automação de regras desportivas e integração entre organizadores, pilotos e comissários."
      }
    ]
  },
  {
    "title": "8. Personalização e identidade visual",
    "items": [
      {
        "title": "É possível ter uma plataforma de inscrições de kart com a marca do meu campeonato?",
        "content": "Sim. A Apex Hub oferece recursos de personalização que permitem aos organizadores apresentar seus eventos com sua própria identidade visual, fortalecendo a marca do campeonato e proporcionando uma experiência personalizada aos participantes."
      },
      {
        "title": "A Apex Hub oferece uma solução white label para eventos automobilísticos?",
        "content": "A Apex Hub oferece recursos de personalização da plataforma com a identidade visual do organizador, kartódromo, campeonato ou federação, permitindo que os participantes tenham uma experiência digital alinhada à marca responsável pela competição. O nível de personalização depende da solução contratada."
      },
      {
        "title": "Preciso ter um site próprio para utilizar a Apex Hub?",
        "content": "Não. A Apex Hub permite que os organizadores disponibilizem seus eventos em páginas digitais dentro da plataforma, possibilitando a divulgação das competições e o recebimento de inscrições sem a necessidade de desenvolver um site independente."
      }
    ]
  },
  {
    "title": "9. Contratação, atendimento e suporte",
    "items": [
      {
        "title": "Posso contratar apenas uma das soluções da Apex Hub?",
        "content": "Sim. A Apex Hub possui uma estrutura modular, permitindo que os organizadores contratem soluções de acordo com suas necessidades, sejam elas administrativas, financeiras, técnicas ou desportivas, e evoluam a utilização da plataforma conforme o crescimento de suas operações."
      },
      {
        "title": "Quanto custa um sistema de gestão de campeonatos de kart?",
        "content": "O investimento na Apex Hub varia conforme as soluções contratadas, o perfil do organizador e as necessidades da operação. Os interessados podem solicitar uma demonstração e uma proposta comercial personalizada, considerando as funcionalidades necessárias para suas competições."
      },
      {
        "title": "A Apex Hub oferece suporte aos organizadores de competições?",
        "content": "Sim. A Apex Hub oferece suporte aos organizadores durante a utilização da plataforma, auxiliando na configuração dos eventos, na operação das funcionalidades contratadas e no esclarecimento de dúvidas."
      },
      {
        "title": "Como solicitar uma demonstração da Apex Hub?",
        "content": "Kartódromos, federações de automobilismo, promotores e organizadores de competições interessados em conhecer a Apex Hub podem solicitar uma demonstração por meio do site oficial da plataforma, conhecer suas funcionalidades e identificar as soluções mais adequadas às suas necessidades."
      }
    ]
  }
];


// ── Classificação por tema ────────────────────────────────────────────────────
// Grupos 2 a 8 (campeonatos, inscrições, financeiro, técnica, desportiva, federações e personalização) são do Apex Eventos;
// do grupo 1, as duas perguntas abaixo também. O restante (perguntas gerais e contratação) vale para os dois produtos.
const EVENTOS_NO_GRUPO_1 = new Set([
  'A Apex Hub atende campeonatos de kart amador e profissional?',
  'Qual é o diferencial da Apex Hub em relação às plataformas tradicionais de gestão de eventos?',
]);
const topicOf = (gi: number, title: string): FaqTopic => ((gi >= 1 && gi <= 7) || EVENTOS_NO_GRUPO_1.has(title) ? 'eventos' : 'ambos');

/** Identificador (para a URL) e ícone de cada categoria do cliente, na mesma ordem dos grupos. */
const CATEGORY_META = [
  { slug: 'sobre', icon: 'info' },
  { slug: 'campeonatos', icon: 'emoji_events' },
  { slug: 'inscricoes', icon: 'how_to_reg' },
  { slug: 'financeiro', icon: 'payments' },
  { slug: 'tecnica', icon: 'build' },
  { slug: 'desportiva', icon: 'gavel' },
  { slug: 'federacoes', icon: 'flag' },
  { slug: 'personalizacao', icon: 'palette' },
  { slug: 'contratacao', icon: 'support_agent' },
];

const reservasGroup: FaqGroup = {
  title: 'Apex Reservas',
  slug: 'reservas',
  icon: 'event_available',
  items: reservasFaq.map((i) => ({
    title: i.title,
    content: i.content,
    topic: 'reservas' as const,
    // A página de perguntas não tem o formulário: o link leva ao formulário da página de Reservas
    link: i.link ? { label: i.link.label, href: '/reservas#contato' } : undefined,
  })),
};

/** Todos os grupos da página /perguntas-frequentes: os 9 do cliente (com tema) e o de Reservas. */
export const faqAllGroups: FaqGroup[] = [
  ...base.map((g, gi) => ({ title: g.title, ...CATEGORY_META[gi], items: g.items.map((i) => ({ ...i, topic: topicOf(gi, i.title) })) })),
  reservasGroup,
];

// ── Amostras para as páginas (editar aqui): títulos exatos das perguntas que aparecem em cada página ─────────────
const allItems = faqAllGroups.flatMap((g) => g.items);
const pick = (titles: string[]) =>
  titles.map((t) => {
    const item = allItems.find((i) => i.title === t);
    if (!item) throw new Error(`FAQ: pergunta não encontrada: ${t}`);
    return item;
  });

export const faqSampleHome = pick([
  'O que é a Apex Hub?',
  'Para quais tipos de organizadores a Apex Hub é indicada?',
  'A Apex Hub atende campeonatos de kart amador e profissional?',
  'Preciso ter um site próprio para utilizar a Apex Hub?',
  'Posso contratar apenas uma das soluções da Apex Hub?',
  'Como solicitar uma demonstração da Apex Hub?',
]);

export const faqSampleEventos = pick([
  'Como organizar um campeonato de kart utilizando uma plataforma digital?',
  'Qual plataforma utilizar para inscrições online em campeonatos de kart?',
  'Como receber pagamentos de inscrições de kart por Pix e cartão de crédito?',
  'É possível gerenciar vários campeonatos e etapas em uma única plataforma?',
  'Existe um sistema para controle técnico de competições de kart?',
  'É possível realizar protestos desportivos online em competições de kart?',
  'Quanto custa um sistema de gestão de campeonatos de kart?',
]);
