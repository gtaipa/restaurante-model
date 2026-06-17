export const features = [
  {
    icon: '💬',
    title: 'Chatbot WhatsApp',
    desc: 'Responde, confirma e marca automaticamente — 24 horas, 7 dias. Você só intervém quando quer.',
  },
  {
    icon: '📅',
    title: 'Página de Marcações',
    desc: 'Link próprio para partilhar no Instagram, Google ou WhatsApp. Os clientes marcam sozinhos.',
  },
  {
    icon: '📊',
    title: 'Dashboard Simples',
    desc: 'Marcações do dia, histórico de clientes, conversas — tudo num ecrã, sem complicações.',
  },
  {
    icon: '🔔',
    title: 'Lembretes Automáticos',
    desc: 'WhatsApp 24h antes da marcação. Menos faltas, menos tempo perdido, mais receita.',
  },
  {
    icon: '📆',
    title: 'Google Calendar',
    desc: 'Sincroniza com o calendário que já usa. Sem duplicar trabalho, sem esquecer nada.',
  },
  {
    icon: '🚫',
    title: 'Zero Comissões',
    desc: 'Preço fixo mensal. Sem percentagens por marcação, sem surpresas na factura.',
  },
];

export const steps = [
  {
    num: '01',
    title: 'Configuramos tudo',
    desc: 'Adaptamos o chatbot e o dashboard ao seu negócio em 48 horas. Sem complicações técnicas do seu lado.',
  },
  {
    num: '02',
    title: 'Os clientes marcam sozinhos',
    desc: 'Pelo WhatsApp ou pela página de marcações. O bot trata de tudo — confirma, verifica horários, regista.',
  },
  {
    num: '03',
    title: 'Você gere num ecrã',
    desc: 'Vê as marcações do dia, o histórico e as mensagens. Tudo organizado, sem papel, sem stress.',
  },
];

export const plans = [
  {
    name: 'Starter',
    price: '50',
    period: '/mês',
    desc: 'Para quem quer começar a automatizar.',
    features: [
      'Chatbot WhatsApp',
      'Dashboard de marcações',
      'Até 150 marcações/mês',
      'Histórico de clientes',
      'Suporte por email',
    ],
    cta: 'Começar',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '100',
    period: '/mês',
    badge: 'Popular',
    desc: 'Para negócios que querem o pacote completo.',
    features: [
      'Tudo do Starter',
      'Marcações ilimitadas',
      'Página de marcações própria',
      'Lembretes automáticos',
      'Google Calendar sync',
      'Suporte prioritário',
    ],
    cta: 'Escolher Pro',
    highlighted: true,
  },
];

export const testimonials = [
  {
    name: 'Ricardo Mendes',
    role: 'Barbearia Central — Porto',
    text: 'Antes respondia a 40 mensagens por dia só para marcar cortes. Agora o bot faz isso sozinho e eu foco no que importa.',
    avatar: 'R',
  },
  {
    name: 'Ana Ferreira',
    role: 'Clínica Dental Smile — Gaia',
    text: 'Os lembretes automáticos reduziram as faltas em 60%. O investimento pagou-se no primeiro mês.',
    avatar: 'A',
  },
  {
    name: 'Tiago Costa',
    role: 'Studio Pilates Flow — Matosinhos',
    text: 'A página de marcações é genial. Ponho o link no Instagram e os clientes marcam sozinhos.',
    avatar: 'T',
  },
];

export const dashboardData = {
  stats: {
    marcacoesHoje: 14,
    clientesTotal: 186,
    taxaPresenca: 94,
    receitaMes: 3420,
  },
  marcacoes: [
    { id: 'M-2001', cliente: 'João Martins', servico: 'Corte + Barba', hora: '09:30', duracao: '45min', status: 'concluido', telefone: '+351 912 345 678' },
    { id: 'M-2002', cliente: 'Ana Ribeiro', servico: 'Coloração', hora: '10:00', duracao: '90min', status: 'em-curso', telefone: '+351 923 456 789' },
    { id: 'M-2003', cliente: 'Pedro Santos', servico: 'Corte Masculino', hora: '11:30', duracao: '30min', status: 'confirmado', telefone: '+351 934 567 890' },
    { id: 'M-2004', cliente: 'Maria Costa', servico: 'Manicure', hora: '14:00', duracao: '45min', status: 'confirmado', telefone: '+351 945 678 901' },
    { id: 'M-2005', cliente: 'Rui Ferreira', servico: 'Corte + Lavagem', hora: '14:30', duracao: '40min', status: 'pendente', telefone: '+351 956 789 012' },
    { id: 'M-2006', cliente: 'Sofia Lopes', servico: 'Brushing', hora: '16:00', duracao: '30min', status: 'confirmado', telefone: '+351 967 890 123' },
    { id: 'M-2007', cliente: 'Carlos Mendes', servico: 'Barba', hora: '17:00', duracao: '20min', status: 'confirmado', telefone: '+351 978 901 234' },
  ],
  conversas: [
    { nome: 'WhatsApp Bot', hora: 'Agora', tipo: 'bot', mensagens: [
      { de: 'cliente', texto: 'Olá, quero marcar um corte para amanhã' },
      { de: 'bot', texto: 'Olá! Claro. Amanhã temos disponível às 10:00, 11:30 e 15:00. Qual prefere?' },
      { de: 'cliente', texto: '11:30' },
      { de: 'bot', texto: 'Perfeito! Marcação confirmada para amanhã às 11:30 — Corte Masculino. Receberá lembrete 24h antes. ✓' },
    ]},
    { nome: 'Maria Costa', hora: '14:23', tipo: 'cliente', mensagens: [
      { de: 'cliente', texto: 'Consigo mudar a minha marcação de hoje para as 15h?' },
      { de: 'bot', texto: 'Verificando disponibilidade... ✓ Às 15:00 está livre! Marcação actualizada. Até logo!' },
    ]},
    { nome: 'Rui Ferreira', hora: '12:05', tipo: 'cliente', mensagens: [
      { de: 'cliente', texto: 'Quanto custa corte + lavagem?' },
      { de: 'bot', texto: 'Corte + Lavagem: €18. Quer marcar? Diga-me o dia e hora que prefere.' },
    ]},
  ],
};

export const servicosDemo = [
  { id: 1, nome: 'Corte Masculino', duracao: 30, preco: 12 },
  { id: 2, nome: 'Corte + Barba', duracao: 45, preco: 18 },
  { id: 3, nome: 'Corte + Lavagem', duracao: 40, preco: 15 },
  { id: 4, nome: 'Barba', duracao: 20, preco: 8 },
  { id: 5, nome: 'Coloração', duracao: 90, preco: 35 },
  { id: 6, nome: 'Brushing', duracao: 30, preco: 15 },
];

export const horariosDisponiveis = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00',
];
