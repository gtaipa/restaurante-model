import { useEffect, useMemo, useState } from 'react';
import {
  dashboardData,
  features,
  pricingPlans,
  testimonials,
  themes,
  tickerItems,
} from './data';

const formatCurrency = new Intl.NumberFormat('pt-PT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

function App() {
  const [page, setPage] = useState('landing');
  const [showLogin, setShowLogin] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [themeKey, setThemeKey] = useState('tasca');
  const [dashboardSection, setDashboardSection] = useState('overview');
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState('demo@tasca.pt');
  const [password, setPassword] = useState('demo123');

  const theme = themes[themeKey];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    document.body.style.fontFamily = `'${theme.font}', sans-serif`;
    document.title = `${theme.name} — CRM para Reservas`;
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setShowLogin(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openLogin = () => {
    setLoginError('');
    setShowLogin(true);
  };

  const closeLogin = () => {
    setShowLogin(false);
    setLoginError('');
  };

  const handleLogin = (event) => {
    event.preventDefault();

    if (email.trim() === 'demo@tasca.pt' && password === 'demo123') {
      setShowLogin(false);
      setPage('dashboard');
      setDashboardSection('overview');
      setLoginError('');
      return;
    }

    setLoginError('Credenciais inválidas. Use demo@tasca.pt / demo123');
  };

  const reveal = mounted ? 'in' : '';

  const renderedDashboard = useMemo(() => {
    const commonStats = dashboardData.stats;

    const statCards = [
      {
        label: 'Reservas Hoje',
        value: commonStats.reservasHoje,
        className: 'stat-card-reservas',
        accent: 'var(--color-secondary)',
      },
      {
        label: 'Pessoas Esperadas',
        value: commonStats.pessoasHoje,
        className: 'stat-card-pessoas',
        accent: 'var(--color-primary)',
      },
      {
        label: 'Ocupação',
        value: `${commonStats.ocupacao}%`,
        className: 'stat-card-ocupacao',
        accent: 'var(--color-success)',
      },
      {
        label: 'Receita Estimada',
        value: formatCurrency.format(commonStats.receitaEstimada),
        className: 'stat-card-receita',
        accent: '#8b5cf6',
      },
    ];

    const tableStatusLabel = (status) =>
      status === 'occupied' ? 'Ocupada' : status === 'reserved' ? 'Reservada' : 'Livre';

    const tableStatusColor = (status) =>
      status === 'occupied'
        ? 'var(--color-alert)'
        : status === 'reserved'
          ? 'var(--color-secondary)'
          : 'var(--color-success)';

    const SectionShell = ({ children }) => (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">{children}</div>
    );

    if (dashboardSection === 'tables') {
      return (
        <SectionShell>
          <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-primary)' }}>
            Gestão de Mesas
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {dashboardData.tables.map((table) => (
              <div key={table.id} className={`mesa-card ${table.status}`}>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="font-bold text-lg" style={{ color: tableStatusColor(table.status) }}>
                    Mesa {table.id}
                  </span>
                </div>
                <span
                  className="text-xs text-white px-2.5 py-1 rounded-full font-semibold"
                  style={{ background: tableStatusColor(table.status) }}
                >
                  {tableStatusLabel(table.status)}
                </span>
                <span className="text-xs text-gray-500 mt-2">
                  {table.status === 'free' ? `Cap: ${table.capacity} pax` : `${table.client || ''}${table.guests ? ` (${table.guests} pax)` : ''}`}
                </span>
                {table.time ? (
                  <span className="text-[10px] font-bold mt-1" style={{ color: tableStatusColor(table.status) }}>
                    {table.time}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </SectionShell>
      );
    }

    if (dashboardSection === 'reservations') {
      return (
        <SectionShell>
          <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-primary)' }}>
            Reservas de Hoje
          </h2>
          <div className="space-y-3">
            {dashboardData.reservations.map((reservation) => (
              <div
                key={reservation.id}
                className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
              >
                <div>
                  <p className="font-bold text-gray-800">{reservation.client}</p>
                  <p className="text-sm text-gray-500">{reservation.notes}</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="font-semibold" style={{ color: 'var(--color-primary)' }}>
                    {reservation.time}
                  </span>
                  <span className="text-gray-500">Mesa {reservation.mesa}</span>
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                    style={{
                      background:
                        reservation.status === 'confirmed'
                          ? 'var(--color-secondary)'
                          : reservation.status === 'seated'
                            ? 'var(--color-success)'
                            : 'var(--color-alert)',
                    }}
                  >
                    {reservation.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionShell>
      );
    }

    if (dashboardSection === 'whatsapp') {
      return (
        <SectionShell>
          <div className="chat-header px-6 py-4 flex items-center gap-3 rounded-t-2xl -m-6 mb-6">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white">💬</span>
            </div>
            <div>
              <p className="text-white font-bold">ChatBot WhatsApp</p>
              <p className="text-green-200 text-sm">Atendimento automático ativo</p>
            </div>
          </div>
          <div className="space-y-4">
            {dashboardData.conversations.map((conversation) => (
              <div key={`${conversation.name}-${conversation.time}`} className="space-y-2">
                <div className="text-xs uppercase tracking-[0.2em] text-gray-400 font-bold">
                  {conversation.name} · {conversation.time}
                </div>
                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 max-w-xl">
                  <p className="text-sm text-gray-700">{conversation.incoming}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-2xl rounded-tr-none shadow-sm border border-green-100 max-w-xl ml-auto">
                  <p className="text-sm text-gray-800">{conversation.outgoing}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionShell>
      );
    }

    if (dashboardSection === 'clients') {
      return (
        <SectionShell>
          <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-primary)' }}>
            Clientes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dashboardData.clients.map((client) => (
              <div key={client.name} className="client-card rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-bold text-gray-900">{client.name}</p>
                    <p className="text-sm text-gray-500">{client.visits} visitas</p>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ background: 'var(--color-secondary)' }}
                  >
                    {client.tag}
                  </span>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-sm text-gray-500">Total gasto</span>
                  <span className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>
                    {client.total}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SectionShell>
      );
    }

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card) => (
            <div key={card.label} className={`stat-card ${card.className}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="stat-label">{card.label}</p>
                  <p className="stat-value">{card.value}</p>
                </div>
                <div className="stat-icon" style={{ background: `${card.accent}15` }}>
                  <div
                    className="w-3.5 h-3.5 rounded-full"
                    style={{ background: card.accent }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <SectionShell>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ color: 'var(--color-primary)' }}>
                Planta de Mesas
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {dashboardData.tables.map((table) => (
                  <div key={table.id} className={`mesa-card ${table.status}`}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="font-bold text-lg" style={{ color: tableStatusColor(table.status) }}>
                        Mesa {table.id}
                      </span>
                    </div>
                    <span
                      className="text-xs text-white px-2.5 py-1 rounded-full font-semibold"
                      style={{ background: tableStatusColor(table.status) }}
                    >
                      {tableStatusLabel(table.status)}
                    </span>
                    <span className="text-xs text-gray-500 mt-2">
                      {table.status === 'free' ? `Cap: ${table.capacity} pax` : `${table.client || ''}${table.guests ? ` (${table.guests} pax)` : ''}`}
                    </span>
                    {table.vip ? (
                      <span className="text-[10px] font-bold mt-1" style={{ color: 'var(--color-secondary)' }}>
                        ★ VIP
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </SectionShell>

            <SectionShell>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ color: 'var(--color-primary)' }}>
                Ocupação Semanal
              </h3>
              <div className="chart-card">
                <div className="chart-container" style={{ height: '250px' }}>
                  <div className="h-full flex items-end justify-between gap-2">
                    {dashboardData.occupancy.map((value, index) => (
                      <div key={index} className="w-full rounded-t-sm relative group" style={{ height: `${value}%`, background: index === 5 ? 'var(--color-primary)' : 'var(--color-secondary)', opacity: index === 5 ? 1 : 0.75 }}>
                        {index === 5 ? (
                          <div className="absolute -top-7 left-1/2 -translate-x-1/2 text-white text-[10px] px-2 py-0.5 rounded opacity-100" style={{ background: 'var(--color-primary)' }}>
                            Hoje
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-medium">
                  <span>Seg</span>
                  <span>Ter</span>
                  <span>Qua</span>
                  <span>Qui</span>
                  <span>Sex</span>
                  <span>Sáb</span>
                  <span>Dom</span>
                </div>
              </div>
            </SectionShell>
          </div>

          <div className="space-y-8">
            <SectionShell>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2" style={{ color: 'var(--color-primary)' }}>
                Próximas Chegadas
              </h3>
              <div className="space-y-3">
                {dashboardData.reservations.slice(0, 3).map((reservation, index) => (
                  <div key={reservation.id} className="bg-gray-50 p-3 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm text-gray-800">
                        {reservation.client}
                        {index === 0 ? <span className="text-xs ml-1" style={{ color: 'var(--color-secondary)' }}>★ VIP</span> : null}
                      </p>
                      <p className="text-xs text-gray-500">Mesa {reservation.mesa} • {reservation.guests} pessoas</p>
                    </div>
                    <span className="font-bold text-sm" style={{ color: 'var(--color-primary)' }}>
                      {reservation.time}
                    </span>
                  </div>
                ))}
              </div>
            </SectionShell>

            <SectionShell>
              <div className="chat-header px-4 py-3 flex items-center gap-3 rounded-2xl -m-6 mb-6">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">💬</span>
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-sm">WhatsApp Bot</p>
                  <p className="text-green-200 text-xs">● Online</p>
                </div>
                <span className="notification-badge" style={{ position: 'static' }}>
                  3
                </span>
              </div>
              <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
                {dashboardData.conversations.map((conversation) => (
                  <div key={conversation.time} className="p-4 border-b border-gray-200 last:border-b-0 space-y-3">
                    <div className="text-xs uppercase tracking-[0.18em] text-gray-400 font-bold">
                      {conversation.name} · {conversation.time}
                    </div>
                    <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm text-sm text-gray-700 max-w-[85%]">
                      <p>{conversation.incoming}</p>
                    </div>
                    <div className="p-3 rounded-lg rounded-tr-none shadow-sm text-sm text-gray-800 max-w-[85%] ml-auto" style={{ background: '#dcf8c6' }}>
                      <p>{conversation.outgoing}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionShell>
          </div>
        </div>
      </>
    );
  }, [dashboardSection]);

  return (
    <>
      <div id="landing-page" className={page === 'landing' ? '' : 'hidden'}>
        <nav className="top-nav">
          <a className="nav-logo" href="#hero">
            Tasca Premium
          </a>
          <ul className="nav-links">
            <li><a href="#about">Sistema</a></li>
            <li><a href="#features">Funcionalidades</a></li>
            <li><a href="#demo">Demo</a></li>
            <li><a href="#pricing">Preços</a></li>
          </ul>
          <button type="button" className="nav-cta" onClick={openLogin}>
            Solicitar demo
          </button>
        </nav>

        <section className="hero" id="hero">
          <div className="hero-left">
            <p className={`hero-eyebrow ${reveal}`}>CRM para restaurantes</p>
            <h1 className="hero-h1">
              Reservas.
              <br />
              <em>Sem</em>
              <br />
              esforço.
            </h1>
            <p className="hero-body">
              Um sistema construído para quem serve mesas — não para quem programa. Reservas online, chatbot WhatsApp e gestão de mesas numa só plataforma, sem comissões.
            </p>
            <div className="hero-row">
              <button type="button" onClick={openLogin} className="btn-dark">
                Ver demo →
              </button>
              <a href="#features" className="btn-ghost-dark">
                Como funciona
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-shell">
              <div className="dash">
                <div className="dash-bar">
                  <div className="dash-dots">
                    <div className="d-dot d-r" />
                    <div className="d-dot d-y" />
                    <div className="d-dot d-g" />
                  </div>
                  <span className="dash-bar-title">Tasca Premium · Porto</span>
                  <span />
                </div>
                <div className="dash-inner">
                  <div className="dash-metrics">
                    <div className="m-box"><div className="m-val">12</div><div className="m-lbl">Reservas hoje</div></div>
                    <div className="m-box"><div className="m-val">28</div><div className="m-lbl">Pessoas</div></div>
                    <div className="m-box"><div className="m-val">68%</div><div className="m-lbl">Ocupação</div></div>
                  </div>
                  <div className="dash-sub">Próximas reservas</div>
                  <div className="r-row"><div className="r-dot rg" /><span className="r-name">João Silva</span><span className="r-detail">Mesa 3 · 4 pax</span><span className="r-time">20:00</span></div>
                  <div className="r-row"><div className="r-dot rg" /><span className="r-name">Maria Santos</span><span className="r-detail">Mesa 1 · 2 pax</span><span className="r-time">20:30</span></div>
                  <div className="r-row"><div className="r-dot ry" /><span className="r-name">Carlos Ferreira</span><span className="r-detail">Mesa 5 · 6 pax</span><span className="r-time">21:00</span></div>
                  <div className="r-row"><div className="r-dot rm" /><span className="r-name">Ana Rodrigues</span><span className="r-detail">Mesa 2 · 3 pax</span><span className="r-time">21:30</span></div>
                  <div className="wa-box">
                    <div className="wa-ic">💬</div>
                    <div>
                      <div className="wa-tag">WhatsApp · agora</div>
                      <div className="wa-txt">+351 912 ··· → "Quero reservar para 2 pessoas amanhã às 20h"</div>
                      <div className="wa-rep">Bot → "Confirmado! Reserva #1246 para 2 pessoas às 20:00 ✓"</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <span className="hero-side-tag">Porto · 2026</span>
          </div>
        </section>

        <div className="stats-bar">
          <div className="stat-cell"><div className="stat-n">24/7</div><div className="stat-l">Reservas activas</div></div>
          <div className="stat-cell"><div className="stat-n">€0</div><div className="stat-l">Comissões cobradas</div></div>
          <div className="stat-cell"><div className="stat-n">2 min</div><div className="stat-l">Para configurar</div></div>
          <div className="stat-cell"><div className="stat-n">100%</div><div className="stat-l">Dados seus</div></div>
        </div>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {tickerItems.concat(tickerItems).map((item, index) => (
              <span key={`${item}-${index}`} className="ticker-item">
                {item}
                {index < tickerItems.concat(tickerItems).length - 1 ? <span className="ticker-sep">✽</span> : null}
              </span>
            ))}
          </div>
        </div>

        <section className="about" id="about">
          <div className="about-left">
            <span className="sec-label">O sistema</span>
            <h2 className="about-h2">
              Feito para
              <br />
              restaurantes
              <br />
              <em>a sério.</em>
            </h2>
            <p className="about-body">
              As plataformas tradicionais cobram comissão por cada cliente que é teu. A Tasca Premium é diferente: pagas uma mensalidade fixa, os clientes ficam contigo, os dados ficam contigo, o relacionamento fica contigo.
            </p>
            <blockquote className="about-quote">
              "O essencial não são as reservas — é o que acontece depois delas."
            </blockquote>
          </div>
          <div className="about-right">
            <div className="about-card">
              <div className="about-card-top">
                <span>Hospitalidade</span>
                <span>Reservas 24/7</span>
              </div>
              <div className="about-card-visual">
                <div className="about-card-ring" />
                <div className="about-card-ring about-card-ring--2" />
                <div className="about-card-chip">Mesa com vista</div>
                <div className="about-card-chip about-card-chip--2">Check-in automático</div>
              </div>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="feat-head">
            <h2 className="feat-h2">
              O que
              <br />
              <em>inclui.</em>
            </h2>
            <p className="feat-intro">
              Cada funcionalidade foi pensada para reduzir o trabalho manual e libertar a equipa para o que realmente importa: o serviço.
            </p>
          </div>
          <ul className="feat-list">
            {features.map((feature) => (
              <li key={feature.number} className="feat-item">
                <span className="feat-num">{feature.number}</span>
                <span className="feat-name">{feature.name}</span>
                <p className="feat-desc">{feature.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="preview" id="demo">
          <div>
            <p className="prev-eyebrow">Dashboard</p>
            <h2 className="prev-h2">
              Tudo o que precisas,
              <br />
              <em>num só ecrã.</em>
            </h2>
            <p className="prev-body">
              Sem excesso de informação. Sem cliques desnecessários. Construído para ser usado no serviço — rápido, limpo, e sempre actualizado.
            </p>
            <button type="button" onClick={openLogin} className="btn-outline-light">
              Ver demo →
            </button>
          </div>

          <div className="dash">
            <div className="dash-bar">
              <div className="dash-dots">
                <div className="d-dot d-r" />
                <div className="d-dot d-y" />
                <div className="d-dot d-g" />
              </div>
              <span className="dash-bar-title">Tasca Premium · Vista rápida</span>
              <span />
            </div>
            <div className="dash-inner">
              <div className="dash-metrics">
                <div className="m-box"><div className="m-val">12</div><div className="m-lbl">Reservas hoje</div></div>
                <div className="m-box"><div className="m-val">28</div><div className="m-lbl">Pessoas</div></div>
                <div className="m-box"><div className="m-val">68%</div><div className="m-lbl">Ocupação</div></div>
              </div>
              <div className="dash-sub">Próximas reservas</div>
              <div className="r-row"><div className="r-dot rg" /><span className="r-name">João Silva</span><span className="r-detail">Mesa 3 · 4 pax</span><span className="r-time">20:00</span></div>
              <div className="r-row"><div className="r-dot rg" /><span className="r-name">Maria Santos</span><span className="r-detail">Mesa 1 · 2 pax</span><span className="r-time">20:30</span></div>
              <div className="r-row"><div className="r-dot ry" /><span className="r-name">Carlos Ferreira</span><span className="r-detail">Mesa 5 · 6 pax</span><span className="r-time">21:00</span></div>
              <div className="r-row"><div className="r-dot rm" /><span className="r-name">Ana Rodrigues</span><span className="r-detail">Mesa 2 · 3 pax</span><span className="r-time">21:30</span></div>
              <div className="wa-box">
                <div className="wa-ic">💬</div>
                <div>
                  <div className="wa-tag">WhatsApp · agora</div>
                  <div className="wa-txt">+351 912 ··· → "Quero reservar para 2 pessoas amanhã às 20h"</div>
                  <div className="wa-rep">Bot → "Confirmado! Reserva #1246 para 2 pessoas às 20:00 ✓"</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pricing" id="pricing">
          <div className="price-head">
            <h2 className="price-h2">
              Preços
              <br />
              <em>directos.</em>
            </h2>
            <p className="feat-intro">Sem contratos anuais. Sem comissões. Cancelas quando quiseres.</p>
          </div>
          <div className="price-grid">
            {pricingPlans.map((plan) => (
              <div key={plan.name} className="plan">
                {plan.badge ? <div className="plan-badge">{plan.badge}</div> : <div className="plan-spacer" />}
                <div className="plan-name">{plan.name}</div>
                <div className="plan-price">
                  <sub>€</sub>
                  {plan.price.replace('€', '')}
                  <span> / mês</span>
                </div>
                <div className="plan-div" />
                <ul className="plan-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <button type="button" onClick={openLogin} className="btn-plan">
                  {plan.name === 'Pro' ? 'Começar gratuitamente →' : 'Começar →'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="social-proof">
          <div className="social-head">
            <h2>O que dizem os nossos clientes</h2>
          </div>
          <div className="social-grid">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="quote-card">
                <div className="quote-stars">★★★★★</div>
                <p>"{testimonial.text}"</p>
                <div className="quote-person">
                  <span className={`avatar ${testimonial.accent === 'primary' ? 'avatar--primary' : testimonial.accent === 'success' ? 'avatar--success' : ''}`}>{testimonial.avatar}</span>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer id="contacto">
          <div className="foot-top">
            <div>
              <div className="foot-brand">Tasca Premium</div>
              <p className="foot-tag">Um sistema de reservas construído em Portugal, para restaurantes portugueses.</p>
            </div>
            <div>
              <div className="foot-col-title">Sistema</div>
              <ul className="foot-links">
                <li><a href="#features">Funcionalidades</a></li>
                <li><a href="#pricing">Preços</a></li>
                <li><a href="#demo">Demo</a></li>
              </ul>
            </div>
            <div>
              <div className="foot-col-title">Contacto</div>
              <ul className="foot-links">
                <li><a href="mailto:hello@tascapremium.pt">hello@tascapremium.pt</a></li>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="foot-bot">
            <span className="foot-copy">© 2026 Tasca Premium. Porto, Portugal.</span>
            <div className="foot-legal">
              <a href="#">Privacidade</a>
              <a href="#">Termos</a>
            </div>
          </div>
        </footer>
      </div>

      <div id="dashboard-page" className={page === 'dashboard' ? '' : 'hidden'}>
        <div className="dashboard-container">
          <aside className="sidebar">
            <div className="sidebar-header">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-xl" style={{ background: 'var(--color-secondary)' }}>
                  <span>{theme.logo}</span>
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{theme.name}</p>
                  <p className="text-xs text-gray-400">{theme.subtitle}</p>
                </div>
              </div>
            </div>

            <nav className="sidebar-nav">
              {[
                ['overview', 'Dashboard'],
                ['tables', 'Mesas'],
                ['reservations', 'Reservas'],
                ['whatsapp', 'WhatsApp'],
                ['clients', 'Clientes'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`sidebar-link ${dashboardSection === key ? 'active' : ''}`}
                  onClick={() => setDashboardSection(key)}
                >
                  <span className="link-icon">•</span>
                  <span>{label}</span>
                </button>
              ))}
            </nav>

            <div className="sidebar-footer">
              <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-3">Variante</p>
              <div className="space-y-1">
                {Object.entries(themes).map(([key, variant]) => (
                  <button
                    key={key}
                    type="button"
                    className={`theme-btn w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 ${themeKey === key ? 'active' : ''}`}
                    onClick={() => setThemeKey(key)}
                  >
                    <span className="w-3 h-3 rounded-full" style={{ background: variant.colors.secondary }} />
                    {variant.name}
                  </button>
                ))}
              </div>

              <button type="button" data-action="logout" className="sidebar-link mt-4 w-full" onClick={() => { setPage('landing'); setDashboardSection('overview'); }}>
                <span className="link-icon">↩</span>
                <span>Sair da Demo</span>
              </button>
            </div>
          </aside>

          <main className="main-content">
            <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-30">
              <div>
                <h1 className="text-xl font-bold" style={{ color: 'var(--color-primary)' }}>Painel de Controlo</h1>
                <p className="text-sm text-gray-500">Sábado, 13 de Janeiro • Período: Jantar</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-lg font-bold" style={{ color: 'var(--color-primary)' }}>20:30</span>
                <div className="w-px h-8 bg-gray-200" />
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: 'var(--color-secondary)' }}>
                    D
                  </div>
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">Demo</span>
                </div>
              </div>
            </header>

            <div className="dashboard-section p-8">{renderedDashboard}</div>
          </main>
        </div>
      </div>

      <div className={`modal-overlay ${showLogin ? 'visible active' : 'hidden'}`} role="dialog" aria-modal="true" onClick={(event) => event.target === event.currentTarget && closeLogin()}>
        <div id="login-modal" className="modal-content relative">
          <button type="button" className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition" aria-label="Fechar" onClick={closeLogin}>
            ✕
          </button>

          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4" style={{ background: 'var(--color-secondary)' }}>
              <span>{theme.logo}</span>
            </div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--color-primary)' }}>
              Entrar na Demo
            </h2>
            <p className="text-gray-500 text-sm mt-2">{theme.name}</p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="demo@tasca.pt"
                className="login-input w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none transition text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••"
                className="login-input w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none transition text-sm"
              />
            </div>

            {loginError ? (
              <div className="text-sm text-red-500 bg-red-50 rounded-lg p-3 text-center font-medium">
                {loginError}
              </div>
            ) : null}

            <button type="submit" className="w-full text-white py-3.5 rounded-xl font-bold text-lg transition hover:opacity-90 flex items-center justify-center gap-2" style={{ background: 'var(--color-secondary)' }}>
              Entrar →
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">
              Use <strong>demo@tasca.pt</strong> / <strong>demo123</strong>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default App;
