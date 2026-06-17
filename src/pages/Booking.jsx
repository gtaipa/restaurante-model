import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { servicosDemo, horariosDisponiveis } from '../data';

function getTomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function getNext7Days() {
  const days = [];
  for (let i = 1; i <= 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      value: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short' }),
      weekday: d.toLocaleDateString('pt-PT', { weekday: 'short' }),
      day: d.getDate(),
    });
  }
  return days;
}

export default function Booking() {
  const [step, setStep] = useState(0);
  const [servico, setServico] = useState(null);
  const [data, setData] = useState(getTomorrow());
  const [hora, setHora] = useState(null);
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const days = getNext7Days();
  const simulatedBusy = ['10:00', '14:30', '16:00'];

  const canConfirm = nome.trim() && telefone.trim();

  const handleConfirm = () => {
    if (canConfirm) setConfirmed(true);
  };

  return (
    <div className="bk">
      <header className="bk-header">
        <div className="bk-header__inner">
          <div className="bk-header__brand">
            <div className="bk-header__logo">✂</div>
            <div>
              <h1 className="bk-header__title">Barbearia Central</h1>
              <p className="bk-header__sub">Porto · Seg-Sáb 09:00-18:00</p>
            </div>
          </div>
          <span className="bk-header__powered">
            powered by <Link to="/">AutoFlow</Link>
          </span>
        </div>
      </header>

      <main className="bk-main">
        <AnimatePresence mode="wait">
          {confirmed ? (
            <motion.div
              key="done"
              className="bk-done"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="bk-done__icon">✓</div>
              <h2 className="bk-done__title">Marcação confirmada!</h2>
              <div className="bk-done__details">
                <div className="bk-done__row">
                  <span className="bk-done__label">Serviço</span>
                  <span>{servico?.nome}</span>
                </div>
                <div className="bk-done__row">
                  <span className="bk-done__label">Data</span>
                  <span>{new Date(data).toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                </div>
                <div className="bk-done__row">
                  <span className="bk-done__label">Hora</span>
                  <span>{hora}</span>
                </div>
                <div className="bk-done__row">
                  <span className="bk-done__label">Duração</span>
                  <span>{servico?.duracao} min</span>
                </div>
              </div>
              <p className="bk-done__note">
                Receberá um lembrete por WhatsApp 24h antes. Até lá!
              </p>
              <button className="af-btn af-btn--primary" onClick={() => { setConfirmed(false); setStep(0); setServico(null); setHora(null); setNome(''); setTelefone(''); }}>
                Nova marcação
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              className="bk-flow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="bk-progress">
                {['Serviço', 'Data & Hora', 'Dados'].map((s, i) => (
                  <div key={s} className={`bk-progress__step${step >= i ? ' bk-progress__step--active' : ''}${step > i ? ' bk-progress__step--done' : ''}`}>
                    <div className="bk-progress__num">{step > i ? '✓' : i + 1}</div>
                    <span className="bk-progress__label">{s}</span>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="s0" className="bk-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                    <h2 className="bk-step__title">Escolha o serviço</h2>
                    <div className="bk-services">
                      {servicosDemo.map(s => (
                        <button
                          key={s.id}
                          className={`bk-service${servico?.id === s.id ? ' bk-service--selected' : ''}`}
                          onClick={() => { setServico(s); setStep(1); }}
                        >
                          <div className="bk-service__info">
                            <div className="bk-service__name">{s.nome}</div>
                            <div className="bk-service__meta">{s.duracao} min</div>
                          </div>
                          <div className="bk-service__price">€{s.preco}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div key="s1" className="bk-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                    <h2 className="bk-step__title">Escolha a data e hora</h2>
                    <div className="bk-days">
                      {days.map(d => (
                        <button
                          key={d.value}
                          className={`bk-day${data === d.value ? ' bk-day--selected' : ''}`}
                          onClick={() => setData(d.value)}
                        >
                          <span className="bk-day__weekday">{d.weekday}</span>
                          <span className="bk-day__num">{d.day}</span>
                        </button>
                      ))}
                    </div>
                    <div className="bk-times">
                      {horariosDisponiveis.map(h => {
                        const busy = simulatedBusy.includes(h);
                        return (
                          <button
                            key={h}
                            className={`bk-time${hora === h ? ' bk-time--selected' : ''}${busy ? ' bk-time--busy' : ''}`}
                            disabled={busy}
                            onClick={() => setHora(h)}
                          >
                            {h}
                          </button>
                        );
                      })}
                    </div>
                    <div className="bk-step__actions">
                      <button className="af-btn af-btn--ghost" onClick={() => setStep(0)}>← Voltar</button>
                      <button className="af-btn af-btn--primary" disabled={!hora} onClick={() => setStep(2)}>Continuar →</button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="s2" className="bk-step" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                    <h2 className="bk-step__title">Os seus dados</h2>
                    <div className="bk-summary">
                      <span>{servico?.nome}</span>
                      <span>·</span>
                      <span>{new Date(data).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' })}</span>
                      <span>·</span>
                      <span>{hora}</span>
                    </div>
                    <div className="bk-fields">
                      <div className="bk-field">
                        <label>Nome</label>
                        <input type="text" placeholder="João Silva" value={nome} onChange={e => setNome(e.target.value)} />
                      </div>
                      <div className="bk-field">
                        <label>Telefone (WhatsApp)</label>
                        <input type="tel" placeholder="+351 912 345 678" value={telefone} onChange={e => setTelefone(e.target.value)} />
                      </div>
                    </div>
                    <div className="bk-step__actions">
                      <button className="af-btn af-btn--ghost" onClick={() => setStep(1)}>← Voltar</button>
                      <button className="af-btn af-btn--primary af-btn--lg" disabled={!canConfirm} onClick={handleConfirm}>
                        Confirmar marcação ✓
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bk-footer">
        <span>Marcações powered by <Link to="/">AutoFlow</Link></span>
      </footer>
    </div>
  );
}
