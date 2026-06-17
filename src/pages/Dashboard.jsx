import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { dashboardData } from '../data';

const statusLabels = {
  'concluido': 'Concluído',
  'em-curso': 'Em curso',
  'confirmado': 'Confirmado',
  'pendente': 'Pendente',
};

function Stat({ label, value, suffix = '', icon }) {
  return (
    <motion.div
      className="db-stat"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="db-stat__icon">{icon}</div>
      <div className="db-stat__val">{value}{suffix}</div>
      <div className="db-stat__label">{label}</div>
    </motion.div>
  );
}

function BookingsTable({ marcacoes }) {
  return (
    <div className="db-card">
      <div className="db-card__header">
        <h3 className="db-card__title">Marcações de Hoje</h3>
        <span className="db-card__count">{marcacoes.length} marcações</span>
      </div>
      <div className="db-table-wrap">
        <table className="db-table">
          <thead>
            <tr>
              <th>Hora</th>
              <th>Cliente</th>
              <th>Serviço</th>
              <th>Duração</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {marcacoes.map(m => (
              <tr key={m.id} className={m.status === 'em-curso' ? 'db-table__active' : ''}>
                <td className="db-table__time">{m.hora}</td>
                <td className="db-table__client">{m.cliente}</td>
                <td>{m.servico}</td>
                <td>{m.duracao}</td>
                <td>
                  <span className={`db-badge db-badge--${m.status}`}>
                    {statusLabels[m.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ChatPanel({ conversas, activeChatIdx, onSelectChat }) {
  const active = conversas[activeChatIdx];
  return (
    <div className="db-card db-chat">
      <div className="db-card__header">
        <h3 className="db-card__title">WhatsApp</h3>
        <span className="db-chat__live">● Live</span>
      </div>
      <div className="db-chat__layout">
        <div className="db-chat__list">
          {conversas.map((c, i) => (
            <button
              key={c.nome}
              className={`db-chat__item${i === activeChatIdx ? ' db-chat__item--active' : ''}`}
              onClick={() => onSelectChat(i)}
            >
              <div className="db-chat__item-avatar">
                {c.tipo === 'bot' ? '⚡' : c.nome[0]}
              </div>
              <div className="db-chat__item-info">
                <div className="db-chat__item-name">{c.nome}</div>
                <div className="db-chat__item-preview">
                  {c.mensagens[c.mensagens.length - 1].texto.slice(0, 40)}…
                </div>
              </div>
              <div className="db-chat__item-time">{c.hora}</div>
            </button>
          ))}
        </div>
        <div className="db-chat__msgs">
          {active.mensagens.map((msg, i) => (
            <div key={i} className={`db-chat__msg db-chat__msg--${msg.de}`}>
              {msg.texto}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [activeChatIdx, setActiveChatIdx] = useState(0);
  const { stats, marcacoes, conversas } = dashboardData;

  return (
    <div className="db">
      <header className="db-header">
        <div className="db-header__left">
          <Link to="/" className="db-header__back">← AutoFlow</Link>
          <div className="db-header__sep" />
          <h1 className="db-header__title">Barbearia Central</h1>
          <span className="db-header__badge">Demo</span>
        </div>
        <div className="db-header__right">
          <span className="db-header__date">
            {new Date().toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}
          </span>
        </div>
      </header>

      <main className="db-main">
        <div className="db-stats">
          <Stat icon="📅" value={stats.marcacoesHoje} label="Marcações hoje" />
          <Stat icon="👥" value={stats.clientesTotal} label="Clientes total" />
          <Stat icon="✓" value={stats.taxaPresenca} suffix="%" label="Taxa presença" />
          <Stat icon="€" value={stats.receitaMes.toLocaleString('pt-PT')} label="Receita este mês" />
        </div>

        <div className="db-grid">
          <BookingsTable marcacoes={marcacoes} />
          <ChatPanel
            conversas={conversas}
            activeChatIdx={activeChatIdx}
            onSelectChat={setActiveChatIdx}
          />
        </div>
      </main>
    </div>
  );
}
