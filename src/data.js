export const themes = {
  tasca: {
    name: 'Tasca Premium',
    subtitle: 'Cozinha Portuguesa de Autor',
    logo: 'T',
    colors: {
      primary: '#1f2937',
      secondary: '#f59e0b',
      success: '#10b981',
      alert: '#ef4444',
      accent: '#d97706',
      bgDark: '#111827',
      bgLight: '#f9fafb',
      surface: '#f3f4f6',
    },
    font: 'Poppins',
    location: 'Porto, Portugal',
    horario: '12h-15h / 19h-23h',
    telefone: '+351 222 001 234',
  },
  chateau: {
    name: 'Le Château',
    subtitle: 'Fine Dining Experience',
    logo: 'C',
    colors: {
      primary: '#1a1a2e',
      secondary: '#c9a227',
      success: '#059669',
      alert: '#dc2626',
      accent: '#b8860b',
      bgDark: '#0f0f23',
      bgLight: '#faf9f6',
      surface: '#f5f3ee',
    },
    font: 'Playfair Display',
    location: 'Foz do Douro, Porto',
    horario: '19h30-23h30',
    telefone: '+351 222 005 678',
  },
  pizzaria: {
    name: 'Pizzaria Rápida',
    subtitle: 'Pizza Artesanal & Takeaway',
    logo: 'P',
    colors: {
      primary: '#7f1d1d',
      secondary: '#f97316',
      success: '#22c55e',
      alert: '#ef4444',
      accent: '#ea580c',
      bgDark: '#450a0a',
      bgLight: '#fff7ed',
      surface: '#fef3c7',
    },
    font: 'Nunito',
    location: 'Cedofeita, Porto',
    horario: '11h-23h',
    telefone: '+351 222 009 876',
  },
};

export const tickerItems = [
  'Reservas Online',
  'Chatbot WhatsApp',
  'Gestão de Mesas',
  'Dashboard em Tempo Real',
  'Sem Comissões',
  'Dados 100% Seus',
];

export const features = [
  {
    number: '01',
    name: 'Reservas 24 horas',
    description:
      'Os clientes reservam directamente — pelo site, pelo WhatsApp, a qualquer hora. Sem telefonemas perdidos, sem intermediários, sem comissões.',
  },
  {
    number: '02',
    name: 'Chatbot WhatsApp',
    description:
      'O bot responde, confirma e cria reservas automaticamente. Tu só apareces quando quiseres — para as conversas que valem a pena.',
  },
  {
    number: '03',
    name: 'Gestão de mesas',
    description:
      'Mapa visual de todas as mesas em tempo real. Disponível, reservada, ocupada — sem confusões, sem papel, sem erros.',
  },
  {
    number: '04',
    name: 'Dashboard limpo',
    description:
      'Reservas do dia, histórico de clientes, ocupação e estatísticas — tudo num ecrã que não distrai durante o serviço.',
  },
  {
    number: '05',
    name: 'CRM de clientes',
    description:
      'Sabe quem vem, com que frequência, quantas pessoas traz. O CRM que te ajuda a tratar cada visita como a primeira e a última.',
  },
];

export const pricingPlans = [
  {
    name: 'Starter',
    price: '€50',
    features: [
      'Dashboard de reservas completo',
      'Gestão visual de mesas',
      'Até 200 reservas por mês',
      'Histórico de clientes',
      'Suporte por email',
    ],
  },
  {
    name: 'Pro',
    badge: 'Recomendado',
    price: '€100',
    features: [
      'Tudo do Starter',
      'Chatbot WhatsApp activo',
      'Reservas ilimitadas',
      'Confirmações automáticas',
      'Relatórios mensais',
      'Suporte prioritário',
    ],
  },
];

export const testimonials = [
  {
    name: 'Manuel Ferreira',
    role: 'Dono — Tasca do Manuel, Porto',
    text: 'Desde que implementámos o sistema, as nossas reservas por WhatsApp triplicaram. Os clientes adoram a facilidade.',
    avatar: 'M',
    accent: 'gold',
  },
  {
    name: 'Carla Sousa',
    role: 'Gerente — Bistrô Ribeira, Porto',
    text: 'A gestão de mesas em tempo real é incrível. Já não perdemos reservas por falta de organização.',
    avatar: 'C',
    accent: 'primary',
  },
  {
    name: 'Ricardo Lopes',
    role: 'Chef — Pizzaria da Baixa, Porto',
    text: 'O melhor investimento que fizemos. Em 2 meses recuperámos o investimento só com as reservas extra.',
    avatar: 'R',
    accent: 'success',
  },
];

export const dashboardData = {
  stats: {
    reservasHoje: 12,
    pessoasHoje: 28,
    ocupacao: 68,
    receitaEstimada: 2840,
  },
  tables: [
    { id: 1, status: 'occupied', capacity: 2, guests: 2, client: 'Maria Santos', time: '19:00', order: 'Francesinha + Vinho tinto' },
    { id: 2, status: 'free', capacity: 4 },
    { id: 3, status: 'reserved', capacity: 4, guests: 4, client: 'João Silva', time: '20:30', phone: '+351 912 345 678' },
    { id: 4, status: 'free', capacity: 2 },
    { id: 5, status: 'reserved', capacity: 6, guests: 4, client: 'Ana Rodrigues', time: '19:30', vip: true, visits: 12 },
    { id: 6, status: 'occupied', capacity: 6, guests: 6, client: 'Grupo TechPorto', time: '19:15', order: 'Menu degustação' },
    { id: 7, status: 'free', capacity: 4 },
    { id: 8, status: 'reserved', capacity: 4, guests: 2, client: 'Carlos Mendes', time: '20:00' },
    { id: 9, status: 'occupied', capacity: 4, guests: 3, client: 'Pedro Ferreira', time: '19:45', order: 'Bacalhau à Brás' },
    { id: 10, status: 'free', capacity: 6 },
  ],
  reservations: [
    { id: 'R-1001', client: 'Maria Santos', time: '19:00', guests: 2, mesa: 1, status: 'seated', notes: 'Cliente habitual' },
    { id: 'R-1002', client: 'Ana Rodrigues', time: '19:30', guests: 4, mesa: 5, status: 'confirmed', notes: 'Mesa VIP junto à janela' },
    { id: 'R-1003', client: 'João Silva', time: '20:30', guests: 4, mesa: 3, status: 'pending', notes: 'Pedido de aniversário' },
    { id: 'R-1004', client: 'Carlos Mendes', time: '20:00', guests: 2, mesa: 8, status: 'confirmed', notes: 'Chegam de Porto de Mós' },
  ],
  conversations: [
    {
      name: 'ReservaBot',
      time: 'Agora',
      incoming: 'Quero reservar para 2 pessoas amanhã às 20h',
      outgoing: 'Confirmado! Reserva #1246 para 2 pessoas às 20:00 ✓',
    },
    {
      name: 'Ana Rodrigues',
      time: '18:42',
      incoming: 'Podem guardar um lugar à janela?',
      outgoing: 'Claro — anotado e reservado.',
    },
  ],
  clients: [
    { name: 'Ana Rodrigues', visits: 12, total: '€1 380', tag: 'VIP' },
    { name: 'João Silva', visits: 7, total: '€890', tag: 'Frequente' },
    { name: 'Maria Santos', visits: 5, total: '€640', tag: 'Recente' },
  ],
  occupancy: [40, 55, 35, 75, 95, 100, 60],
};
