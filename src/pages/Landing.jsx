import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { features, steps, plans, testimonials } from '../data';

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`af-nav${scrolled ? ' af-nav--scrolled' : ''}`}>
      <div className="af-nav__inner">
        <a href="#" className="af-nav__logo">
          <span className="af-nav__logo-icon">⚡</span> AutoFlow
        </a>
        <div className="af-nav__links">
          <a href="#funciona">Como funciona</a>
          <a href="#features">Funcionalidades</a>
          <a href="#precos">Preços</a>
        </div>
        <div className="af-nav__actions">
          <Link to="/demo" className="af-btn af-btn--sm af-btn--outline">Ver Demo</Link>
          <a href="#precos" className="af-btn af-btn--sm af-btn--primary">Começar</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="af-hero">
      <div className="af-hero__bg" />
      <div className="af-hero__content">
        <motion.div
          className="af-hero__badge"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          ✦ Para negócios locais em Portugal
        </motion.div>
        <motion.h1
          className="af-hero__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          O seu negócio no
          <br />
          <span className="af-hero__accent">piloto automático.</span>
        </motion.h1>
        <motion.p
          className="af-hero__sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Chatbot WhatsApp + marcações online + dashboard.
          <br />
          Tudo o que precisa para deixar de responder às mesmas mensagens todos os dias.
        </motion.p>
        <motion.div
          className="af-hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <Link to="/demo" className="af-btn af-btn--primary af-btn--lg">
            Ver Demo →
          </Link>
          <Link to="/marcar" className="af-btn af-btn--ghost af-btn--lg">
            Página de marcações
          </Link>
        </motion.div>
        <motion.div
          className="af-hero__proof"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          <div className="af-hero__avatars">
            <span className="af-avatar" style={{ background: '#6366f1' }}>R</span>
            <span className="af-avatar" style={{ background: '#10b981' }}>A</span>
            <span className="af-avatar" style={{ background: '#f59e0b' }}>T</span>
          </div>
          <span className="af-hero__proof-text">Usado por negócios no Porto e Gaia</span>
        </motion.div>
      </div>

      <motion.div
        className="af-hero__preview"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6 }}
      >
        <div className="af-mock-dash">
          <div className="af-mock-dash__header">
            <span className="af-mock-dash__dot af-mock-dash__dot--r" />
            <span className="af-mock-dash__dot af-mock-dash__dot--y" />
            <span className="af-mock-dash__dot af-mock-dash__dot--g" />
            <span className="af-mock-dash__title">AutoFlow Dashboard</span>
          </div>
          <div className="af-mock-dash__body">
            <div className="af-mock-dash__stats">
              <div className="af-mock-stat">
                <div className="af-mock-stat__num">14</div>
                <div className="af-mock-stat__label">Marcações hoje</div>
              </div>
              <div className="af-mock-stat">
                <div className="af-mock-stat__num">94%</div>
                <div className="af-mock-stat__label">Taxa presença</div>
              </div>
              <div className="af-mock-stat">
                <div className="af-mock-stat__num">186</div>
                <div className="af-mock-stat__label">Clientes</div>
              </div>
            </div>
            <div className="af-mock-dash__rows">
              <div className="af-mock-row">
                <span className="af-mock-row__status af-mock-row__status--done" />
                <span>João M. — Corte + Barba</span>
                <span className="af-mock-row__time">09:30</span>
              </div>
              <div className="af-mock-row af-mock-row--active">
                <span className="af-mock-row__status af-mock-row__status--now" />
                <span>Ana R. — Coloração</span>
                <span className="af-mock-row__time">10:00</span>
              </div>
              <div className="af-mock-row">
                <span className="af-mock-row__status af-mock-row__status--next" />
                <span>Pedro S. — Corte</span>
                <span className="af-mock-row__time">11:30</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="af-section" id="funciona">
      <div className="af-container">
        <FadeIn>
          <div className="af-section__header">
            <span className="af-label">Como funciona</span>
            <h2 className="af-h2">Três passos. Zero complicações.</h2>
          </div>
        </FadeIn>
        <div className="af-steps">
          {steps.map((step, i) => (
            <FadeIn key={step.num} delay={i * 0.12} className="af-step">
              <div className="af-step__num">{step.num}</div>
              <h3 className="af-step__title">{step.title}</h3>
              <p className="af-step__desc">{step.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="af-section af-section--alt" id="features">
      <div className="af-container">
        <FadeIn>
          <div className="af-section__header">
            <span className="af-label">Funcionalidades</span>
            <h2 className="af-h2">Tudo o que o seu negócio precisa.</h2>
          </div>
        </FadeIn>
        <div className="af-features">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.08} className="af-feature">
              <div className="af-feature__icon">{f.icon}</div>
              <h3 className="af-feature__title">{f.title}</h3>
              <p className="af-feature__desc">{f.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChatDemo() {
  return (
    <section className="af-section">
      <div className="af-container">
        <div className="af-chat-demo">
          <FadeIn className="af-chat-demo__text">
            <span className="af-label">WhatsApp Bot</span>
            <h2 className="af-h2">Veja o bot em acção.</h2>
            <p className="af-p">
              O cliente envia uma mensagem, o bot responde em segundos — verifica horários,
              confirma a marcação e regista tudo no dashboard. Sem intervenção sua.
            </p>
            <Link to="/demo" className="af-btn af-btn--primary" style={{ marginTop: 24 }}>
              Ver dashboard completo →
            </Link>
          </FadeIn>
          <FadeIn delay={0.2} className="af-chat-demo__phone">
            <div className="af-phone">
              <div className="af-phone__header">
                <div className="af-phone__avatar">⚡</div>
                <div>
                  <div className="af-phone__name">Barbearia Central</div>
                  <div className="af-phone__status">online</div>
                </div>
              </div>
              <div className="af-phone__msgs">
                <div className="af-msg af-msg--in">Olá, quero marcar um corte para amanhã</div>
                <div className="af-msg af-msg--out">
                  Olá! Claro. Amanhã temos disponível às 10:00, 11:30 e 15:00. Qual prefere?
                </div>
                <div className="af-msg af-msg--in">11:30</div>
                <div className="af-msg af-msg--out">
                  Perfeito! Marcação confirmada para amanhã às 11:30 — Corte Masculino.
                  Receberá lembrete 24h antes. ✓
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="af-section af-section--alt" id="precos">
      <div className="af-container">
        <FadeIn>
          <div className="af-section__header">
            <span className="af-label">Preços</span>
            <h2 className="af-h2">Simples e transparente.</h2>
            <p className="af-p" style={{ marginTop: 8 }}>
              Setup incluído. Sem contratos de fidelização. Cancele quando quiser.
            </p>
          </div>
        </FadeIn>
        <div className="af-pricing">
          {plans.map((plan, i) => (
            <FadeIn key={plan.name} delay={i * 0.12} className={`af-plan${plan.highlighted ? ' af-plan--pop' : ''}`}>
              {plan.badge && <div className="af-plan__badge">{plan.badge}</div>}
              <h3 className="af-plan__name">{plan.name}</h3>
              <p className="af-plan__desc">{plan.desc}</p>
              <div className="af-plan__price">
                <span className="af-plan__currency">€</span>
                <span className="af-plan__amount">{plan.price}</span>
                <span className="af-plan__period">{plan.period}</span>
              </div>
              <ul className="af-plan__features">
                {plan.features.map(f => (
                  <li key={f}><span className="af-plan__check">✓</span> {f}</li>
                ))}
              </ul>
              <a href="#contacto" className={`af-btn af-btn--lg ${plan.highlighted ? 'af-btn--primary' : 'af-btn--outline'}`}>
                {plan.cta}
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="af-section">
      <div className="af-container">
        <FadeIn>
          <div className="af-section__header">
            <span className="af-label">Testemunhos</span>
            <h2 className="af-h2">O que dizem os nossos clientes.</h2>
          </div>
        </FadeIn>
        <div className="af-testimonials">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1} className="af-testimonial">
              <p className="af-testimonial__text">"{t.text}"</p>
              <div className="af-testimonial__author">
                <span className="af-avatar af-avatar--sm">{t.avatar}</span>
                <div>
                  <div className="af-testimonial__name">{t.name}</div>
                  <div className="af-testimonial__role">{t.role}</div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="af-cta" id="contacto">
      <div className="af-container">
        <FadeIn>
          <h2 className="af-cta__title">Pronto para automatizar o seu negócio?</h2>
          <p className="af-cta__sub">
            Configuramos tudo em 48 horas. Primeiro mês com garantia de satisfação.
          </p>
          <div className="af-cta__actions">
            <a href="https://wa.me/351222001234" className="af-btn af-btn--white af-btn--lg">
              Falar no WhatsApp →
            </a>
            <Link to="/demo" className="af-btn af-btn--ghost-w af-btn--lg">
              Ver demo primeiro
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="af-footer">
      <div className="af-container">
        <div className="af-footer__grid">
          <div>
            <div className="af-footer__brand">⚡ AutoFlow</div>
            <p className="af-footer__desc">
              Automações para negócios locais.
              <br />Porto, Portugal.
            </p>
          </div>
          <div>
            <div className="af-footer__col-title">Produto</div>
            <a href="#funciona">Como funciona</a>
            <a href="#features">Funcionalidades</a>
            <a href="#precos">Preços</a>
            <Link to="/demo">Demo</Link>
          </div>
          <div>
            <div className="af-footer__col-title">Contacto</div>
            <a href="https://wa.me/351222001234">WhatsApp</a>
            <a href="#">Instagram</a>
            <a href="mailto:geral@autoflow.pt">geral@autoflow.pt</a>
          </div>
        </div>
        <div className="af-footer__bottom">
          <span>© 2026 AutoFlow. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="af-landing">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <ChatDemo />
      <Pricing />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
