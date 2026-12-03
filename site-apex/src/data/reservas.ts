/**
 * Conteúdo da página Apex Reservas. Só entra aqui o que já está confirmado; o que ainda é exemplo ou está a confirmar
 * vem marcado como [a confirmar] ou como placeholder.
 */
import { pricing as eventosPricing } from './eventos';

export const hero = {
  title: 'Mais reservas. Mais controle. Mais oportunidades para o seu negócio.',
  // No desktop, "Mais oportunidades para o seu negócio." vai para a segunda linha
  titleLines: ['Mais reservas. Mais controle.', 'Mais oportunidades para o seu negócio.'],
  // Um texto só: a frase de abertura e o parágrafo juntos
  lead: 'A plataforma completa de gestão comercial, operacional e financeira para kartódromos, kart rental e experiências de pilotagem. Gerencie suas pistas, traçados, veículos e baterias, comercialize reservas individuais ou fechadas, venda produtos e serviços adicionais e acompanhe seus recebimentos em uma única plataforma.',
  points: [
    { icon: 'schedule', label: 'Reservas online 24 horas por dia' },
    { icon: 'route', label: 'Gestão de múltiplas pistas, traçados e veículos' },
    { icon: 'groups', label: 'Baterias individuais e fechadas com gestão de convidados' },
    { icon: 'payments', label: 'Pagamentos, recebimentos, resgates e estornos' },
    { icon: 'language', label: 'Site de reservas personalizado com sua marca' },
  ],
  cta: 'Solicitar uma demonstração',
};

export const booking = {
  title: 'Sua pista sempre aberta para novas reservas',
  lead: 'Transforme sua presença digital em um canal de vendas disponível 24 horas por dia, sete dias por semana.',
  text: 'Com o Apex Reservas, seu estabelecimento possui uma página de reservas personalizada com sua identidade visual, permitindo que os clientes consultem experiências, escolham horários, contratem serviços adicionais e realizem pagamentos online.',
  items: [
    'Página de reservas personalizada com sua marca',
    'Consulta de horários e disponibilidade em tempo real',
    'Comercialização de diferentes experiências de pilotagem',
    'Reservas individuais e baterias fechadas',
    'Pagamentos online por Pix e cartão de crédito',
    'Comercialização de produtos e locação de equipamentos',
    'Integração das reservas com a agenda do estabelecimento',
  ],
  closing: 'Reduza a dependência de atendimentos por telefone e WhatsApp e permita que seus clientes realizem suas reservas com autonomia, a qualquer momento.',
  cta: 'Solicitar demonstração',
};

export const operation = {
  title: 'Controle toda a operação em um só lugar',
  lead: 'Pistas, veículos, horários, sessões e reservas ficam ligados na mesma plataforma. Quando uma reserva entra, a operação já enxerga o que muda.',
  /** Cada recurso alimenta o próximo; `then` é a frase de ligação com o item seguinte (o último não tem). */
  chain: [
    { id: 'pistas', title: 'Pistas', text: 'Cada pista com os seus horários.', then: 'recebem os veículos' },
    { id: 'veiculos', title: 'Veículos e karts', text: 'A frota que cada sessão usa.', then: 'ocupam os horários' },
    { id: 'horarios', title: 'Disponibilidade e horários', text: 'O que está livre, ocupado ou bloqueado.', then: 'formam as sessões' },
    { id: 'sessoes', title: 'Sessões e corridas', text: 'A programação de cada dia.', then: 'recebem as reservas' },
    { id: 'reservas', title: 'Reservas', text: 'Quem reservou e para quando.' },
  ],
};

export const modalities = {
  title: 'Do kartódromo a outras experiências de pilotagem',
  lead: 'Diferentes pistas, veículos e experiências. Uma só plataforma.',
  main: { name: 'Kartódromos', text: 'Indoor ou outdoor, a gestão de pistas, karts e reservas em um só lugar.', image: 'rv-kartodromo', alt: 'Três karts disputando posição em uma curva do kartódromo' },
  others: [
    { name: 'Experiências com carros', image: 'rv-carros', alt: 'Carro esportivo azul em uma curva de circuito, com o piloto ao volante' },
    { name: 'Outros veículos e experiências de pilotagem', image: 'rv-outros', alt: 'Piloto de quadriciclo em uma pista de terra com curvas e pneus na borda' },
  ],
  sizes: 'De operações pequenas a grandes: a plataforma acompanha o tamanho do seu negócio.',
};


/**
 * Como a empresa contrata o Apex Reservas. As formas seguem o formato da página de Eventos (abas).
 * As três formas (Reservas, Por evento e Mensalidade fixa) vêm de src/data/eventos.ts, com "Reservas" em primeiro.
 */
export const pricing = {
  title: 'Uma solução que acompanha o crescimento do seu negócio',
  paragraphs: [
    'Tenha acesso a uma plataforma especializada na gestão de reservas e experiências de pilotagem, com condições comerciais adequadas à realidade da sua operação.',
    'Conheça nossas modalidades de contratação, simule os valores das suas reservas e descubra as vantagens de utilizar o Apex Reservas individualmente ou em conjunto com o Apex Eventos.',
    'Transparência nas taxas, flexibilidade comercial e tecnologia para apoiar o crescimento do seu estabelecimento.',
  ],
  plans: [
    // As duas calculadoras são as mesmas da página de Eventos (src/data/eventos.ts), com "Reservas" em primeiro
    eventosPricing.plans.find((p) => p.id === 'reservas')!,
    eventosPricing.plans.find((p) => p.id === 'evento')!,
    eventosPricing.plans.find((p) => p.id === 'mensalidade')!,
  ],
};

/**
 * Empresas que usam o Apex para reservas (kartódromos, mas também operações com carros e outros veículos).
 * Enquanto `logos` estiver vazio, a seção mostra quadros de exemplo (placeholders) para apresentação.
 * INSTRUÇÃO PARA O DEV: preencher `logos` com { name, logo } (arquivos em /public/images/clientes/) e,
 * se houver menos de `minLogos` empresas reais e autorizadas, NÃO exibir a seção (ver src/pages/reservas.astro).
 */
export interface ProofLogo { name: string; logo: string }
export const proof = {
  title: 'Empresas que usam o Apex para reservas',
  minLogos: 3,
  logos: [] as ProofLogo[],
  placeholders: 6,
};

export const faq = [
  { title: 'O Apex funciona para kartódromos indoor e outdoor?', content: 'Sim. O Apex atende kartódromos indoor e outdoor.' },
  { title: 'É possível gerenciar diferentes pistas e veículos?', content: 'Sim. Você gerencia pistas, veículos e karts, além de horários, sessões e reservas, em um só lugar.' },
  { title: 'Os clientes conseguem fazer reservas pelo próprio site?', content: 'Sim. O estabelecimento tem um site em que os clientes consultam os horários disponíveis e fazem a reserva online.' },
  { title: 'Como funcionam os pagamentos das reservas?', content: 'O pagamento é realizado no momento da reserva, dentro da plataforma, e os valores são direcionados ao painel financeiro do estabelecimento. O recebimento ocorre em até 24 horas para pagamentos via Pix e em 30 dias para cartão, conforme os prazos da plataforma de pagamento.\nNo painel, você acompanha os valores recebidos, a receber, disponíveis para saque e já retirados no mês.\nA plataforma cobra um percentual sobre cada reserva realizada.' },
  { title: 'O sistema atende operações de diferentes tamanhos?', content: 'Sim. A plataforma serve de operações pequenas a grandes.' },
  { title: 'É possível usar o Apex para experiências com carros e outros veículos?', content: 'Sim. Os kartódromos são o foco principal, mas o Apex também atende operações com carros e outros veículos e experiências de pilotagem.' },
  { title: 'Como contratar o Apex?', content: 'Preencha o formulário no fim desta página e fale com a nossa equipe.', link: { label: 'Ir para o formulário', href: '#contato' } },
];

export const faqCta = { text: 'Ainda tem dúvidas? Fale com a nossa equipe.', label: 'Falar com a equipe' };

export const cta = {
  title: 'Leve a gestão do seu kartódromo para o próximo nível',
  paragraphs: [
    'Transforme sua operação com uma plataforma especializada em reservas, gestão de pistas, comercialização de experiências e controle financeiro.',
    'Mais autonomia para seus clientes. Mais eficiência para sua equipe. Mais oportunidades para o seu negócio.',
    'Conheça o Apex Reservas e descubra como a tecnologia pode transformar a gestão do seu estabelecimento.',
  ],
  ask: 'Solicite uma demonstração personalizada.',
  // Os três destaques da imagem de referência da seção
  highlights: [
    { icon: 'trending_up', label: 'Venda mais' },
    { icon: 'settings', label: 'Gerencie melhor' },
    { icon: 'groups', label: 'Simplifique a experiência' },
  ],
  submit: 'Solicitar demonstração personalizada',
};
