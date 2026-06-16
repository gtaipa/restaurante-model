// =============================================================================
// DATA.JS — Dados de demonstração para três variantes de restaurante
// Tasca Premium | Le Château | Pizzaria Rápida
// Todos os textos em Português (Portugal)
// =============================================================================

window.DEMO_DATA = {

  // ===========================================================================
  // TASCA PREMIUM — Cozinha Portuguesa de Autor
  // ===========================================================================
  tasca: {
    stats: {
      reservasHoje: 12,
      pessoasHoje: 28,
      ocupacao: 60,
      receitaEstimada: 2840,
      mesasTotal: 10
    },

    tables: [
      {
        id: 1,
        name: 'Mesa 1',
        status: 'occupied',
        capacity: 2,
        guests: 2,
        client: 'Maria Santos',
        time: '19:00',
        order: 'Francesinha + Vinho tinto'
      },
      {
        id: 2,
        name: 'Mesa 2',
        status: 'free',
        capacity: 4
      },
      {
        id: 3,
        name: 'Mesa 3',
        status: 'reserved',
        capacity: 4,
        guests: 4,
        client: 'João Silva',
        time: '20:30',
        phone: '+351 912 345 678'
      },
      {
        id: 4,
        name: 'Mesa 4',
        status: 'free',
        capacity: 2
      },
      {
        id: 5,
        name: 'Mesa 5',
        status: 'reserved',
        capacity: 6,
        guests: 4,
        client: 'Ana Rodrigues',
        time: '19:30',
        vip: true,
        visits: 12
      },
      {
        id: 6,
        name: 'Mesa 6',
        status: 'occupied',
        capacity: 6,
        guests: 6,
        client: 'Grupo TechPorto',
        time: '19:15',
        order: 'Menu degustação'
      },
      {
        id: 7,
        name: 'Mesa 7',
        status: 'free',
        capacity: 4
      },
      {
        id: 8,
        name: 'Mesa 8',
        status: 'reserved',
        capacity: 4,
        guests: 2,
        client: 'Carlos Mendes',
        time: '20:00'
      },
      {
        id: 9,
        name: 'Mesa 9',
        status: 'occupied',
        capacity: 4,
        guests: 3,
        client: 'Pedro Ferreira',
        time: '19:45',
        order: 'Bacalhau à Brás'
      },
      {
        id: 10,
        name: 'Mesa 10',
        status: 'free',
        capacity: 6
      }
    ],

    reservations: [
      {
        id: 'R-1001',
        client: 'Maria Santos',
        phone: '+351 914 220 381',
        time: '19:00',
        guests: 2,
        mesa: 1,
        status: 'seated',
        notes: 'Cliente habitual'
      },
      {
        id: 'R-1002',
        client: 'Grupo TechPorto',
        phone: '+351 926 108 745',
        time: '19:15',
        guests: 6,
        mesa: 6,
        status: 'seated',
        notes: 'Jantar de equipa — menu degustação'
      },
      {
        id: 'R-1003',
        client: 'Ana Rodrigues',
        phone: '+351 963 441 209',
        time: '19:30',
        guests: 4,
        mesa: 5,
        status: 'confirmed',
        notes: 'VIP — lugar junto à janela'
      },
      {
        id: 'R-1004',
        client: 'Pedro Ferreira',
        phone: '+351 917 332 564',
        time: '19:45',
        guests: 3,
        mesa: 9,
        status: 'seated',
        notes: ''
      },
      {
        id: 'R-1005',
        client: 'Carlos Mendes',
        phone: '+351 931 554 892',
        time: '20:00',
        guests: 2,
        mesa: 8,
        status: 'confirmed',
        notes: 'Aniversário — preparar sobremesa'
      },
      {
        id: 'R-1006',
        client: 'João Silva',
        phone: '+351 912 345 678',
        time: '20:30',
        guests: 4,
        mesa: 3,
        status: 'confirmed',
        notes: 'Jantar de família'
      },
      {
        id: 'R-1007',
        client: 'Teresa Oliveira',
        phone: '+351 965 877 412',
        time: '20:30',
        guests: 2,
        mesa: null,
        status: 'pending',
        notes: 'Prefere zona interior'
      },
      {
        id: 'R-1008',
        client: 'Rui Nascimento',
        phone: '+351 924 661 038',
        time: '21:00',
        guests: 3,
        mesa: null,
        status: 'confirmed',
        notes: ''
      },
      {
        id: 'R-1009',
        client: 'Sofia Almeida',
        phone: '+351 938 209 154',
        time: '21:00',
        guests: 2,
        mesa: null,
        status: 'confirmed',
        notes: 'VIP — alergia a marisco'
      },
      {
        id: 'R-1010',
        client: 'Beatriz Lopes',
        phone: '+351 911 743 620',
        time: '21:30',
        guests: 4,
        mesa: null,
        status: 'pending',
        notes: 'Primeiro contacto'
      },
      {
        id: 'R-1011',
        client: 'Miguel Costa',
        phone: '+351 927 558 301',
        time: '21:30',
        guests: 2,
        mesa: null,
        status: 'confirmed',
        notes: 'Cliente frequente'
      },
      {
        id: 'R-1012',
        client: 'Inês Martins',
        phone: '+351 916 482 097',
        time: '22:00',
        guests: 5,
        mesa: null,
        status: 'pending',
        notes: 'Grupo — possível atraso'
      }
    ],

    clients: [
      {
        name: 'Ana Rodrigues',
        visits: 12,
        lastVisit: '2024-01-10',
        avgSpend: 35,
        vip: true,
        favorite: 'Polvo à lagareiro',
        phone: '+351 963 441 209'
      },
      {
        name: 'Carlos Mendes',
        visits: 8,
        lastVisit: '2024-01-08',
        avgSpend: 28,
        vip: false,
        favorite: 'Francesinha especial',
        phone: '+351 931 554 892'
      },
      {
        name: 'Sofia Almeida',
        visits: 7,
        lastVisit: '2024-01-05',
        avgSpend: 42,
        vip: true,
        favorite: 'Menu degustação',
        phone: '+351 938 209 154'
      },
      {
        name: 'Miguel Costa',
        visits: 5,
        lastVisit: '2024-01-03',
        avgSpend: 22,
        vip: false,
        favorite: 'Bacalhau à Brás',
        phone: '+351 927 558 301'
      },
      {
        name: 'Teresa Oliveira',
        visits: 4,
        lastVisit: '2023-12-28',
        avgSpend: 30,
        vip: false,
        favorite: 'Arroz de marisco',
        phone: '+351 965 877 412'
      }
    ],

    whatsappChats: [
      // Conversa 1: Reserva para 4 pessoas amanhã às 20h
      {
        id: 'chat-1',
        client: 'Ricardo Sousa',
        phone: '+351 919 204 563',
        messages: [
          { from: 'client', text: 'Boa tarde! Gostaria de reservar uma mesa para 4 pessoas amanhã às 20h, é possível?', time: '14:23' },
          { from: 'bot', text: 'Boa tarde, Ricardo! 😊 Claro que sim. Temos disponibilidade amanhã às 20h para 4 pessoas. Prefere zona interior ou junto à janela?', time: '14:23' },
          { from: 'client', text: 'Junto à janela, se possível. É uma ocasião especial.', time: '14:25' },
          { from: 'bot', text: 'Perfeito! Reserva confirmada: 📋\n\n📅 Amanhã\n🕐 20:00\n👥 4 pessoas\n📍 Mesa junto à janela\n🔖 Reserva #4829\n\nAlgum pedido especial que queira acrescentar?', time: '14:25' },
          { from: 'client', text: 'Seria possível ter um bolo de aniversário? Fazemos anos de casamento.', time: '14:27' },
          { from: 'bot', text: 'Muitos parabéns! 🎉 Claro, vamos preparar uma surpresa especial para vocês. Ficou tudo registado na reserva #4829. Até amanhã!', time: '14:27' }
        ]
      },
      // Conversa 2: Informações sobre horário e ementa
      {
        id: 'chat-2',
        client: 'Carla Baptista',
        phone: '+351 936 771 820',
        messages: [
          { from: 'client', text: 'Olá, boa noite! Quais são os vossos horários de funcionamento?', time: '18:10' },
          { from: 'bot', text: 'Boa noite, Carla! 🙂 O nosso horário é:\n\n🍽️ Almoço: 12h - 15h\n🌙 Jantar: 19h - 23h\n\nEstamos abertos de terça a domingo. Segunda-feira é o nosso dia de descanso.', time: '18:10' },
          { from: 'client', text: 'E têm opções vegetarianas na ementa?', time: '18:12' },
          { from: 'bot', text: 'Sim, temos! 🌿 A nossa ementa inclui:\n\n• Risotto de cogumelos e espargos\n• Salada de queijo de cabra com nozes\n• Legumes grelhados com molho de ervas\n• Tofu salteado à portuguesa\n\nO chef também adapta pratos a pedido. Quer que lhe envie a ementa completa em PDF?', time: '18:12' },
          { from: 'client', text: 'Sim, por favor! Obrigada.', time: '18:14' },
          { from: 'bot', text: 'Enviado! 📄 Se precisar de mais alguma informação ou quiser fazer uma reserva, estou à disposição. Bom serão! 😊', time: '18:14' }
        ]
      },
      // Conversa 3: Cancelamento de reserva
      {
        id: 'chat-3',
        client: 'Nuno Teixeira',
        phone: '+351 925 603 147',
        messages: [
          { from: 'client', text: 'Boa tarde. Preciso de cancelar a minha reserva para hoje à noite.', time: '16:45' },
          { from: 'bot', text: 'Boa tarde, Nuno. Sem problema. Pode indicar-me o número da reserva ou o nome, por favor?', time: '16:45' },
          { from: 'client', text: 'Está em nome de Nuno Teixeira, para as 21h.', time: '16:47' },
          { from: 'bot', text: 'Encontrei a reserva:\n\n🔖 Reserva #4815\n📅 Hoje, 21:00\n👥 3 pessoas\n\nConfirma o cancelamento?', time: '16:47' },
          { from: 'client', text: 'Sim, confirmo. Peço desculpa pelo incómodo.', time: '16:48' },
          { from: 'bot', text: 'Reserva #4815 cancelada com sucesso. ✅ Sem qualquer problema! Esperamos recebê-lo noutra ocasião. Até breve! 🙏', time: '16:48' }
        ]
      }
    ],

    weeklyOccupancy: [40, 55, 35, 75, 95, 100, 60]
  },

  // ===========================================================================
  // LE CHÂTEAU — Fine Dining Experience
  // ===========================================================================
  chateau: {
    stats: {
      reservasHoje: 8,
      pessoasHoje: 18,
      ocupacao: 75,
      receitaEstimada: 4200,
      mesasTotal: 8
    },

    tables: [
      {
        id: 1,
        name: 'Mesa 1',
        status: 'occupied',
        capacity: 2,
        guests: 2,
        client: 'Dr. António Figueiredo',
        time: '20:00',
        order: 'Tártaro de novilho + Château Margaux 2015'
      },
      {
        id: 2,
        name: 'Mesa 2',
        status: 'reserved',
        capacity: 4,
        guests: 4,
        client: 'Família Nogueira',
        time: '20:30',
        phone: '+351 918 770 234'
      },
      {
        id: 3,
        name: 'Mesa 3',
        status: 'occupied',
        capacity: 2,
        guests: 2,
        client: 'Eng.ª Margarida Reis',
        time: '19:30',
        order: 'Menu de degustação 7 momentos'
      },
      {
        id: 4,
        name: 'Mesa 4',
        status: 'free',
        capacity: 2
      },
      {
        id: 5,
        name: 'Mesa 5',
        status: 'occupied',
        capacity: 4,
        guests: 3,
        client: 'Prof. Henrique Vasconcelos',
        time: '20:00',
        order: 'Lombinho de vitela + Douro Reserva'
      },
      {
        id: 6,
        name: 'Mesa 6',
        status: 'reserved',
        capacity: 4,
        guests: 2,
        client: 'Dra. Leonor Brandão',
        time: '21:00',
        phone: '+351 934 112 567'
      },
      {
        id: 7,
        name: 'Mesa 7',
        status: 'occupied',
        capacity: 2,
        guests: 2,
        client: 'Sr. e Sra. Magalhães',
        time: '20:15',
        order: 'Lavagante grelhado + Alvarinho'
      },
      {
        id: 8,
        name: 'Mesa 8',
        status: 'free',
        capacity: 4
      }
    ],

    reservations: [
      {
        id: 'C-2001',
        client: 'Eng.ª Margarida Reis',
        phone: '+351 962 330 148',
        time: '19:30',
        guests: 2,
        mesa: 3,
        status: 'seated',
        notes: 'Menu degustação — harmonização de vinhos'
      },
      {
        id: 'C-2002',
        client: 'Dr. António Figueiredo',
        phone: '+351 913 887 412',
        time: '20:00',
        guests: 2,
        mesa: 1,
        status: 'seated',
        notes: 'VIP — mesa habitual junto à lareira'
      },
      {
        id: 'C-2003',
        client: 'Prof. Henrique Vasconcelos',
        phone: '+351 928 554 203',
        time: '20:00',
        guests: 3,
        mesa: 5,
        status: 'seated',
        notes: 'Jantar de negócios'
      },
      {
        id: 'C-2004',
        client: 'Sr. e Sra. Magalhães',
        phone: '+351 916 223 891',
        time: '20:15',
        guests: 2,
        mesa: 7,
        status: 'seated',
        notes: 'Aniversário de casamento — champanhe à chegada'
      },
      {
        id: 'C-2005',
        client: 'Família Nogueira',
        phone: '+351 918 770 234',
        time: '20:30',
        guests: 4,
        mesa: 2,
        status: 'confirmed',
        notes: 'Um membro com intolerância ao glúten'
      },
      {
        id: 'C-2006',
        client: 'Dra. Leonor Brandão',
        phone: '+351 934 112 567',
        time: '21:00',
        guests: 2,
        mesa: 6,
        status: 'confirmed',
        notes: 'Primeira visita — recomendação do sommelier'
      },
      {
        id: 'C-2007',
        client: 'Embaixador Rodrigo Pinto',
        phone: '+351 921 005 443',
        time: '21:30',
        guests: 2,
        mesa: null,
        status: 'confirmed',
        notes: 'VIP — privacidade máxima'
      },
      {
        id: 'C-2008',
        client: 'Arq. Francisca Duarte',
        phone: '+351 967 891 320',
        time: '21:30',
        guests: 3,
        mesa: null,
        status: 'pending',
        notes: 'Pode trazer convidado adicional'
      }
    ],

    clients: [
      {
        name: 'Dr. António Figueiredo',
        visits: 15,
        lastVisit: '2024-01-10',
        avgSpend: 95,
        vip: true,
        favorite: 'Tártaro de novilho com trufa negra',
        phone: '+351 913 887 412'
      },
      {
        name: 'Família Nogueira',
        visits: 9,
        lastVisit: '2024-01-07',
        avgSpend: 78,
        vip: true,
        favorite: 'Menu degustação 7 momentos',
        phone: '+351 918 770 234'
      },
      {
        name: 'Eng.ª Margarida Reis',
        visits: 7,
        lastVisit: '2024-01-10',
        avgSpend: 110,
        vip: true,
        favorite: 'Lavagante com risotto de açafrão',
        phone: '+351 962 330 148'
      },
      {
        name: 'Prof. Henrique Vasconcelos',
        visits: 6,
        lastVisit: '2024-01-09',
        avgSpend: 65,
        vip: false,
        favorite: 'Lombinho de vitela com jus de Porto',
        phone: '+351 928 554 203'
      },
      {
        name: 'Sr. e Sra. Magalhães',
        visits: 4,
        lastVisit: '2024-01-02',
        avgSpend: 88,
        vip: false,
        favorite: 'Robalo em crosta de ervas',
        phone: '+351 916 223 891'
      }
    ],

    whatsappChats: [
      // Conversa 1: Reserva formal para jantar
      {
        id: 'chat-c1',
        client: 'Dra. Leonor Brandão',
        phone: '+351 934 112 567',
        messages: [
          { from: 'client', text: 'Boa tarde. Gostaria de efetuar uma reserva para esta noite, por favor. Mesa para duas pessoas.', time: '15:30' },
          { from: 'bot', text: 'Boa tarde, Dra. Brandão. Será um prazer recebê-la. Temos disponibilidade às 21h00 ou às 21h30. Qual o horário da sua preferência?', time: '15:30' },
          { from: 'client', text: 'Às 21h00, por favor. Existe a possibilidade de ter uma mesa mais reservada?', time: '15:33' },
          { from: 'bot', text: 'Com toda a certeza. Reservei a Mesa 6, numa zona mais discreta da sala.\n\n📋 Confirmação:\n📅 Esta noite\n🕘 21:00\n👥 2 pessoas\n📍 Mesa 6 — zona reservada\n🔖 Reserva #C-2006\n\nDeseja que o nosso sommelier prepare uma sugestão de vinhos?', time: '15:34' },
          { from: 'client', text: 'Sim, agradecia. Preferência por vinhos do Douro.', time: '15:36' },
          { from: 'bot', text: 'Ficou registado. O sommelier terá uma seleção preparada à sua chegada. Até esta noite, Dra. Brandão. 🍷', time: '15:36' }
        ]
      },
      // Conversa 2: Informações sobre menus especiais
      {
        id: 'chat-c2',
        client: 'Família Nogueira',
        phone: '+351 918 770 234',
        messages: [
          { from: 'client', text: 'Boa tarde. Somos a Família Nogueira. Gostaríamos de saber se o menu de degustação pode ser adaptado para intolerância ao glúten.', time: '12:15' },
          { from: 'bot', text: 'Boa tarde! É um prazer ouvi-los novamente. Sim, o Chef adapta o menu de degustação a restrições alimentares. Substituímos os elementos com glúten sem comprometer a experiência gastronómica.', time: '12:16' },
          { from: 'client', text: 'Excelente. Nesse caso, gostaríamos de reservar para 4 pessoas esta noite às 20h30.', time: '12:18' },
          { from: 'bot', text: 'Reserva confirmada:\n\n📅 Esta noite\n🕗 20:30\n👥 4 pessoas\n🔖 Reserva #C-2005\n\nO Chef será informado sobre a adaptação sem glúten. Até logo! 🌟', time: '12:18' }
        ]
      },
      // Conversa 3: Cancelamento com reagendamento
      {
        id: 'chat-c3',
        client: 'Dr. Frederico Abreu',
        phone: '+351 961 442 875',
        messages: [
          { from: 'client', text: 'Boa tarde. Lamento, mas necessito cancelar a minha reserva para esta sexta-feira. Surgiu um compromisso inadiável.', time: '10:20' },
          { from: 'bot', text: 'Boa tarde, Dr. Abreu. Compreendemos perfeitamente. A sua reserva para sexta-feira, dia 12, às 20h30 para 2 pessoas — confirma o cancelamento?', time: '10:20' },
          { from: 'client', text: 'Confirmo, sim. Seria possível reagendar para sábado à mesma hora?', time: '10:22' },
          { from: 'bot', text: 'Cancelamento processado. ✅\n\nRelativamente a sábado, temos disponibilidade às 20h30. Reserva reagendada:\n\n📅 Sábado, dia 13\n🕗 20:30\n👥 2 pessoas\n🔖 Nova reserva #C-2041\n\nAguardamos a sua visita. Cumprimentos. 🙏', time: '10:23' }
        ]
      }
    ],

    weeklyOccupancy: [30, 45, 40, 65, 90, 95, 50]
  },

  // ===========================================================================
  // PIZZARIA RÁPIDA — Pizza Artesanal & Takeaway
  // ===========================================================================
  pizzaria: {
    stats: {
      reservasHoje: 22,
      pessoasHoje: 58,
      ocupacao: 80,
      receitaEstimada: 1560,
      mesasTotal: 12
    },

    tables: [
      {
        id: 1,
        name: 'Mesa 1',
        status: 'occupied',
        capacity: 4,
        guests: 4,
        client: 'Bruno e amigos',
        time: '19:00',
        order: '2x Margherita + 1x Pepperoni + Coca-Colas'
      },
      {
        id: 2,
        name: 'Mesa 2',
        status: 'occupied',
        capacity: 2,
        guests: 2,
        client: 'Daniela Moreira',
        time: '19:10',
        order: 'Pizza Quatro Queijos + Sangria'
      },
      {
        id: 3,
        name: 'Mesa 3',
        status: 'free',
        capacity: 4
      },
      {
        id: 4,
        name: 'Mesa 4',
        status: 'occupied',
        capacity: 6,
        guests: 5,
        client: 'Família Pinto',
        time: '18:45',
        order: 'Pizza Família XXL + Salada César'
      },
      {
        id: 5,
        name: 'Mesa 5',
        status: 'reserved',
        capacity: 4,
        guests: 3,
        client: 'Tiago Rocha',
        time: '19:30',
        phone: '+351 915 884 231'
      },
      {
        id: 6,
        name: 'Mesa 6',
        status: 'occupied',
        capacity: 2,
        guests: 2,
        client: 'Marta Vieira',
        time: '19:15',
        order: 'Calzone + Sumo de laranja natural'
      },
      {
        id: 7,
        name: 'Mesa 7',
        status: 'free',
        capacity: 4
      },
      {
        id: 8,
        name: 'Mesa 8',
        status: 'occupied',
        capacity: 4,
        guests: 4,
        client: 'Grupo Erasmus',
        time: '18:50',
        order: '3x Pizza Portuguesa + 1x Vegetariana'
      },
      {
        id: 9,
        name: 'Mesa 9',
        status: 'reserved',
        capacity: 6,
        guests: 6,
        client: 'Aniversário Leonor',
        time: '20:00',
        phone: '+351 926 337 150'
      },
      {
        id: 10,
        name: 'Mesa 10',
        status: 'occupied',
        capacity: 2,
        guests: 1,
        client: 'André Lopes',
        time: '19:20',
        order: 'Pizza Diavola + Cerveja artesanal'
      },
      {
        id: 11,
        name: 'Mesa 11',
        status: 'occupied',
        capacity: 4,
        guests: 3,
        client: 'Sara e colegas',
        time: '19:05',
        order: '2x Carbonara + 1x Hawaiana'
      },
      {
        id: 12,
        name: 'Mesa 12',
        status: 'free',
        capacity: 6
      }
    ],

    reservations: [
      {
        id: 'P-3001',
        client: 'Bruno Carvalho',
        phone: '+351 913 224 560',
        time: '19:00',
        guests: 4,
        mesa: 1,
        status: 'seated',
        type: 'mesa',
        notes: ''
      },
      {
        id: 'P-3002',
        client: 'Família Pinto',
        phone: '+351 964 780 112',
        time: '18:45',
        guests: 5,
        mesa: 4,
        status: 'seated',
        type: 'mesa',
        notes: 'Pizza família XXL'
      },
      {
        id: 'P-3003',
        client: 'Grupo Erasmus',
        phone: '+351 932 110 874',
        time: '18:50',
        guests: 4,
        mesa: 8,
        status: 'seated',
        type: 'mesa',
        notes: 'Estudantes — podem pedir mais'
      },
      {
        id: 'P-3004',
        client: 'Daniela Moreira',
        phone: '+351 917 563 248',
        time: '19:10',
        guests: 2,
        mesa: 2,
        status: 'seated',
        type: 'mesa',
        notes: ''
      },
      {
        id: 'P-3005',
        client: 'Tiago Rocha',
        phone: '+351 915 884 231',
        time: '19:30',
        guests: 3,
        mesa: 5,
        status: 'confirmed',
        type: 'mesa',
        notes: 'Quer ver jogo na TV'
      },
      {
        id: 'P-3006',
        client: 'Aniversário Leonor',
        phone: '+351 926 337 150',
        time: '20:00',
        guests: 6,
        mesa: 9,
        status: 'confirmed',
        type: 'mesa',
        notes: 'Aniversário — bolo trazido pelo cliente'
      },
      {
        id: 'P-3007',
        client: 'Gonçalo Ribeiro',
        phone: '+351 968 441 023',
        time: '20:00',
        guests: 2,
        mesa: null,
        status: 'confirmed',
        type: 'mesa',
        notes: ''
      },
      {
        id: 'P-3008',
        client: 'Patrícia Neves',
        phone: '+351 922 105 673',
        time: '20:30',
        guests: 4,
        mesa: null,
        status: 'pending',
        type: 'mesa',
        notes: ''
      },
      {
        id: 'P-3009',
        client: 'Fábio Correia',
        phone: '+351 911 338 907',
        time: '19:15',
        guests: 0,
        mesa: null,
        status: 'preparing',
        type: 'takeaway',
        notes: 'Takeaway — 2x Margherita + 1x Pepperoni'
      },
      {
        id: 'P-3010',
        client: 'Cláudia Soares',
        phone: '+351 935 660 418',
        time: '19:30',
        guests: 0,
        mesa: null,
        status: 'preparing',
        type: 'takeaway',
        notes: 'Takeaway — Pizza Vegetariana XL + Tiramisu'
      },
      {
        id: 'P-3011',
        client: 'Hugo Fernandes',
        phone: '+351 924 882 354',
        time: '19:45',
        guests: 0,
        mesa: null,
        status: 'confirmed',
        type: 'takeaway',
        notes: 'Takeaway — 3x Calzone + Cheesecake'
      },
      {
        id: 'P-3012',
        client: 'Rita Azevedo',
        phone: '+351 916 007 432',
        time: '20:00',
        guests: 0,
        mesa: null,
        status: 'confirmed',
        type: 'takeaway',
        notes: 'Takeaway — Pizza Portuguesa + Pizza Atum'
      },
      {
        id: 'P-3013',
        client: 'Diogo Marques',
        phone: '+351 939 771 005',
        time: '20:15',
        guests: 3,
        mesa: null,
        status: 'pending',
        type: 'mesa',
        notes: ''
      },
      {
        id: 'P-3014',
        client: 'Joana Pereira',
        phone: '+351 962 334 189',
        time: '20:30',
        guests: 2,
        mesa: null,
        status: 'pending',
        type: 'mesa',
        notes: ''
      },
      {
        id: 'P-3015',
        client: 'Marco Silva',
        phone: '+351 918 556 741',
        time: '20:00',
        guests: 0,
        mesa: null,
        status: 'pending',
        type: 'takeaway',
        notes: 'Takeaway — 4x Pizza variadas (ligar para confirmar sabores)'
      },
      {
        id: 'P-3016',
        client: 'Luísa Tavares',
        phone: '+351 927 003 682',
        time: '21:00',
        guests: 4,
        mesa: null,
        status: 'confirmed',
        type: 'mesa',
        notes: 'Grupo — podem chegar 10 min atrasados'
      },
      {
        id: 'P-3017',
        client: 'Filipe Santos',
        phone: '+351 933 218 496',
        time: '21:00',
        guests: 0,
        mesa: null,
        status: 'confirmed',
        type: 'takeaway',
        notes: 'Takeaway — 2x Pepperoni XL'
      },
      {
        id: 'P-3018',
        client: 'Carolina Dias',
        phone: '+351 914 670 823',
        time: '21:30',
        guests: 2,
        mesa: null,
        status: 'pending',
        type: 'mesa',
        notes: ''
      },
      {
        id: 'P-3019',
        client: 'Vasco Monteiro',
        phone: '+351 965 442 190',
        time: '21:30',
        guests: 5,
        mesa: null,
        status: 'confirmed',
        type: 'mesa',
        notes: 'Grupo grande — juntar mesas'
      },
      {
        id: 'P-3020',
        client: 'Alexandra Cunha',
        phone: '+351 921 885 347',
        time: '21:00',
        guests: 0,
        mesa: null,
        status: 'preparing',
        type: 'takeaway',
        notes: 'Takeaway — Pizza Quatro Estações + Bruschetta'
      },
      {
        id: 'P-3021',
        client: 'Pedro Gomes',
        phone: '+351 936 119 504',
        time: '22:00',
        guests: 2,
        mesa: null,
        status: 'pending',
        type: 'mesa',
        notes: 'Última mesa do dia'
      },
      {
        id: 'P-3022',
        client: 'Inês Castro',
        phone: '+351 919 773 068',
        time: '22:00',
        guests: 0,
        mesa: null,
        status: 'pending',
        type: 'takeaway',
        notes: 'Takeaway — confirmar disponibilidade'
      }
    ],

    clients: [
      {
        name: 'Bruno Carvalho',
        visits: 18,
        lastVisit: '2024-01-10',
        avgSpend: 14,
        vip: false,
        favorite: 'Pizza Pepperoni com extra queijo',
        phone: '+351 913 224 560'
      },
      {
        name: 'Família Pinto',
        visits: 11,
        lastVisit: '2024-01-09',
        avgSpend: 32,
        vip: true,
        favorite: 'Pizza Família XXL Portuguesa',
        phone: '+351 964 780 112'
      },
      {
        name: 'Daniela Moreira',
        visits: 9,
        lastVisit: '2024-01-10',
        avgSpend: 16,
        vip: false,
        favorite: 'Pizza Quatro Queijos',
        phone: '+351 917 563 248'
      },
      {
        name: 'Tiago Rocha',
        visits: 7,
        lastVisit: '2024-01-06',
        avgSpend: 18,
        vip: false,
        favorite: 'Calzone de fiambre e cogumelos',
        phone: '+351 915 884 231'
      },
      {
        name: 'Sara Martins',
        visits: 6,
        lastVisit: '2024-01-04',
        avgSpend: 12,
        vip: false,
        favorite: 'Pizza Vegetariana',
        phone: '+351 929 445 871'
      }
    ],

    whatsappChats: [
      // Conversa 1: Encomenda takeaway
      {
        id: 'chat-p1',
        client: 'Fábio Correia',
        phone: '+351 911 338 907',
        messages: [
          { from: 'client', text: 'Boas! Queria encomendar pizzas para levantar. É possível?', time: '18:50' },
          { from: 'bot', text: 'Boas, Fábio! 🍕 Claro! O que vais querer?', time: '18:50' },
          { from: 'client', text: '2 Margheritas e 1 Pepperoni. Quanto tempo demora?', time: '18:52' },
          { from: 'bot', text: 'Feito! O teu pedido:\n\n🍕 2x Margherita — 7,50€ cada\n🍕 1x Pepperoni — 8,50€\n💰 Total: 23,50€\n⏱️ Pronto em ~25 minutos\n🔖 Pedido #P-3009\n\nPodes levantar a partir das 19:15. Pagamento no balcão!', time: '18:52' },
          { from: 'client', text: 'Top! Até já 👍', time: '18:53' },
          { from: 'bot', text: 'Até já! 😄🍕', time: '18:53' }
        ]
      },
      // Conversa 2: Reserva de mesa para grupo
      {
        id: 'chat-p2',
        client: 'Leonor Fonseca',
        phone: '+351 926 337 150',
        messages: [
          { from: 'client', text: 'Olá! Quero reservar mesa para 6 pessoas hoje às 20h. É o aniversário da minha filha!', time: '16:30' },
          { from: 'bot', text: 'Olá, Leonor! 🎂 Parabéns para a tua filha! Temos a Mesa 9 disponível, que é a maior e fica no cantinho mais fixe da sala. Serve?', time: '16:30' },
          { from: 'client', text: 'Perfeito! Posso levar o bolo de aniversário? 🎂', time: '16:32' },
          { from: 'bot', text: 'Claro que sim! Podem trazer o bolo à vontade. 🎉\n\n📋 Reserva confirmada:\n📅 Hoje\n🕗 20:00\n👥 6 pessoas\n📍 Mesa 9\n🔖 Reserva #P-3006\n\nQueremos que o pessoal cante os parabéns? 😄', time: '16:33' },
          { from: 'client', text: 'Haha sim, ela ia adorar! Obrigada!', time: '16:34' },
          { from: 'bot', text: 'Combinado! 🎶 Até logo e muita festa! 🎈', time: '16:34' }
        ]
      },
      // Conversa 3: Pergunta sobre promoções
      {
        id: 'chat-p3',
        client: 'Rafael Nunes',
        phone: '+351 937 225 614',
        messages: [
          { from: 'client', text: 'Ei, têm alguma promoção hoje?', time: '17:45' },
          { from: 'bot', text: 'Olá, Rafael! 😊 Hoje temos:\n\n🔥 Terça Maluca — 2ª pizza a metade do preço!\n🍺 Combo: Pizza + Bebida por 10,90€\n👨‍👩‍👧‍👦 Família: Pizza XXL + 4 bebidas por 24,90€\n\nInteressa-te alguma?', time: '17:45' },
          { from: 'client', text: 'Eiii a Terça Maluca é top! Quero 2 Pepperoni então.', time: '17:47' },
          { from: 'bot', text: 'Boa escolha! 🍕🍕\n\n2x Pepperoni com promoção Terça Maluca:\n• 1ª Pizza: 8,50€\n• 2ª Pizza: 4,25€\n💰 Total: 12,75€\n\nQueres comer cá ou para levar?', time: '17:47' },
          { from: 'client', text: 'Para levar! Chego aí em 20 min.', time: '17:48' },
          { from: 'bot', text: 'Perfeito, ficam prontas! Até já, Rafael! 👋🍕', time: '17:48' }
        ]
      }
    ],

    weeklyOccupancy: [60, 65, 55, 70, 85, 90, 75]
  }
};
