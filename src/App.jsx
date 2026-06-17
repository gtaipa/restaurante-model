import { useEffect } from 'react';

const tickerItems = [
  'Produto Sazonal',
  'Pequenos Produtores',
  'Cozinha de Autor',
  'Porto, Portugal',
  "41°08'N 8°36'W",
  'Sem Compromissos',
];

const menuColumns = [
  {
    groups: [
      {
        title: 'Entrada',
        items: [
          {
            name: 'Ameijoa, algas e lima',
            description: 'Ameijoa do Douro, caldo de algas da costa minhota, espuma de lima e sal de Aveiro',
            price: '18',
          },
          {
            name: 'Sardinha fumada, tomate de julho',
            description: 'Sardinha atlântica fumada em bordo, tomate da estufa, folha de azedo e flor de sal',
            price: '16',
          },
          {
            name: 'Pão do dia e manteiga de miso',
            description: 'Pão de massa-mãe de farinha de milho, manteiga de ervas fermentada',
            price: '6',
          },
        ],
      },
      {
        title: 'Peixe',
        items: [
          {
            name: 'Linguado do Atlântico',
            description: 'Linguado de linha, beurre blanc de vinho verde, alcaparras, amêndoa torrada',
            price: '34',
          },
          {
            name: 'Polvo, batata-doce assada',
            description: 'Polvo de Peniche confitado, batata-doce do Minho em duas texturas, vinagrete de azeite DOP',
            price: '28',
          },
          {
            name: 'Sapateira, morango de Matosinhos',
            description: 'Sapateira desfiada, crème fraîche, morango de estufa, óleo de endro',
            price: '32',
          },
        ],
      },
    ],
  },
  {
    groups: [
      {
        title: 'Carne',
        items: [
          {
            name: 'Vitela de leite, ervilhas de julho',
            description: 'Vitela minhota, jus de tutano, ervilhas de vagem, broto de ervilheira, limão confit',
            price: '38',
          },
          {
            name: 'Presa de porco preto, cebola braseada',
            description: 'Presa alentejana, cebola caramelizada lentamente, mostarda de sidra, redução de bagaço',
            price: '36',
          },
        ],
      },
      {
        title: 'Vegetariano',
        items: [
          {
            name: 'Beterraba, queijo de Azeitão',
            description: 'Beterraba assada em sal, creme de queijo de Azeitão, nozes tostadas, mel de urze',
            price: '22',
          },
        ],
      },
      {
        title: 'Sobremesa',
        items: [
          {
            name: 'Nata, caramelo de flor de sal',
            description: 'Creme de nata lento, caramelo de flor de sal de Aveiro, caviar de baunilha de Madagáscar',
            price: '12',
          },
          {
            name: 'Pêssego, queijo fresco, tomilho',
            description: 'Pêssego do Douro grelhado, queijo fresco de ovelha, sorbet de tomilho, crumble de amêndoa',
            price: '14',
          },
        ],
      },
    ],
  },
];

const galleries = [
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=85&auto=format&fit=crop',
    alt: 'Mesa de jantar',
    className: 'g-main',
  },
  {
    src: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=700&q=85&auto=format&fit=crop',
    alt: 'Prato de chef',
    className: 'g-s1',
  },
  {
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=85&auto=format&fit=crop',
    alt: 'Interior do restaurante',
    className: 'g-s2',
  },
];

function App() {
  useEffect(() => {
    const nav = document.getElementById('nav');
    const cur = document.getElementById('cur');
    const curR = document.getElementById('curR');

    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle('scrolled', window.scrollY > 80);
    };

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let animationFrame = 0;

    const onMouseMove = (event) => {
      mx = event.clientX;
      my = event.clientY;
      if (cur) {
        cur.style.left = `${mx}px`;
        cur.style.top = `${my}px`;
      }
    };

    const animateCursor = () => {
      rx += (mx - rx) * 0.11;
      ry += (my - ry) * 0.11;

      if (curR) {
        curR.style.left = `${rx}px`;
        curR.style.top = `${ry}px`;
      }

      animationFrame = window.requestAnimationFrame(animateCursor);
    };

    const interactiveElements = document.querySelectorAll('a, button, .menu-item');
    const onEnter = () => {
      if (!cur || !curR) return;
      cur.style.width = '14px';
      cur.style.height = '14px';
      cur.style.background = 'var(--clay)';
      curR.style.width = '48px';
      curR.style.height = '48px';
      curR.style.opacity = '.25';
    };
    const onLeave = () => {
      if (!cur || !curR) return;
      cur.style.width = '8px';
      cur.style.height = '8px';
      cur.style.background = 'var(--night)';
      curR.style.width = '32px';
      curR.style.height = '32px';
      curR.style.opacity = '.5';
    };

    const revEls = document.querySelectorAll('.rev');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in');
        });
      },
      { threshold: 0.08 },
    );

    revEls.forEach((el) => observer.observe(el));
    document.querySelectorAll('.hero .rev, .hero-content .rev').forEach((el, index) => {
      window.setTimeout(() => el.classList.add('in'), 100 + index * 100);
    });

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll);
    interactiveElements.forEach((element) => {
      element.addEventListener('mouseenter', onEnter);
      element.addEventListener('mouseleave', onLeave);
    });

    onScroll();
    animationFrame = window.requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      interactiveElements.forEach((element) => {
        element.removeEventListener('mouseenter', onEnter);
        element.removeEventListener('mouseleave', onLeave);
      });
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <div className="cur" id="cur" />
      <div className="curR" id="curR" />

      <nav id="nav">
        <a className="nav-logo" href="#inicio">
          Tasca Atlântica
        </a>
        <ul className="nav-links">
          <li>
            <a href="#sobre">A Casa</a>
          </li>
          <li>
            <a href="#menu">Menu</a>
          </li>
          <li>
            <a href="#reservas">Reservas</a>
          </li>
        </ul>
        <a className="nav-cta" href="#reservas">
          Reservar mesa
        </a>
      </nav>

      <section className="hero" id="inicio">
        <img
          className="hero-img"
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1800&q=90&auto=format&fit=crop"
          alt="Tasca Atlântica — cozinha de autor no Porto"
        />
        <div className="hero-overlay" />

        <div className="hero-content">
          <div className="hero-left">
            <p className="hero-eyebrow rev">Porto · Cozinha de autor</p>
            <h1 className="hero-h1 rev d1">
              O mar.
              <br />
              A terra.
              <br />
              <em>A mesa.</em>
            </h1>
            <p className="hero-sub rev d2">
              Uma cozinha que parte do Atlântico e chega ao prato — com o rigor de quem respeita o
              produto e a liberdade de quem conhece o sabor.
            </p>
            <div className="hero-actions rev d3">
              <a href="#reservas" className="btn-light">
                Reservar &nbsp;→
              </a>
              <a href="#menu" className="btn-ghost-light">
                Ver menu
              </a>
            </div>
          </div>
          <div className="hero-coords" aria-hidden="true">
            41°N
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {Array.from({ length: 2 }).flatMap((_, loopIndex) =>
            tickerItems.map((item) => (
              <span key={`${loopIndex}-${item}`} className="ticker-group">
                <span className="ticker-item">{item}</span>
                <span className="ticker-dot">✦</span>
              </span>
            )),
          )}
        </div>
      </div>

      <section className="about" id="sobre">
        <div className="about-left">
          <span className="sec-label rev">A casa</span>
          <h2 className="about-h2 rev d1">
            Cozinha honesta.
            <br />
            Ingredientes
            <br />
            <em>verdadeiros.</em>
          </h2>
          <p className="about-body rev d2">
            Nascemos de uma obsessão com o produto. Cada prato começa numa conversa com o pescador de
            Matosinhos, o agricultor de Barcelos, o produtor de azeite do Douro. A cozinha decide o menu —
            não o contrário.
          </p>
          <blockquote className="about-quote rev d3">
            “O melhor tempero é saber quando não temperar.”
          </blockquote>
        </div>
        <div className="about-right">
          <img
            className="about-img"
            src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=900&q=85&auto=format&fit=crop"
            alt="Chef na cozinha"
          />
          <div className="about-tag rev">Chef André Moreira · desde 2019</div>
        </div>
      </section>

      <div className="philosophy">
        <div className="phil-inner">
          <div className="phil-label rev">Filosofia</div>
          <p className="phil-text rev d1">
            “Trabalhamos com o que existe — não com o que seria conveniente. O menu muda porque o
            Atlântico muda, porque as estações mudam, porque nós mudamos.”
          </p>
        </div>
      </div>

      <section className="menu" id="menu">
        <div className="menu-head">
          <div>
            <h2 className="menu-h2 rev">
              Menu
              <br />
              <em>de Verão.</em>
            </h2>
          </div>
          <div className="menu-note rev d1">
            <div className="menu-season">Junho — Agosto 2026</div>
            Carta à descrição do chef, sujeita à disponibilidade de produto. Carta completa disponível na
            sala.
          </div>
        </div>

        <div className="menu-cols">
          {menuColumns.map((column, columnIndex) => (
            <div className="menu-col" key={`column-${columnIndex}`}>
              {column.groups.map((group, groupIndex) => (
                <div key={group.title}>
                  <div className="menu-col-title rev" style={groupIndex > 0 ? { marginTop: '36px' } : undefined}>
                    {group.title}
                  </div>
                  {group.items.map((item) => (
                    <div className="menu-item rev" key={item.name}>
                      <div className="menu-item-left">
                        <div className="menu-item-name">{item.name}</div>
                        <div className="menu-item-desc">{item.description}</div>
                      </div>
                      <div className="menu-item-price">{item.price}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="menu-tasting">
          <div className="tasting-info rev">
            <div className="tasting-title">Menu de Degustação</div>
            <p className="tasting-desc">
              Sete momentos escolhidos pelo chef, em função do melhor que chegou naquela manhã.
              Harmonização de vinhos verdes e durienses disponível. Reserva antecipada recomendada.
            </p>
          </div>
          <div className="tasting-price-block rev d1">
            <div className="tasting-price">
              <small className="currency">€</small>95
            </div>
            <div className="tasting-label">por pessoa · harmonização +45</div>
          </div>
        </div>
      </section>

      <section className="gallery">
        <div className="gallery-label rev">Imagens</div>
        <div className="gallery-grid">
          {galleries.map((image, index) => (
            <div className={`g-img ${image.className} ${index === 0 ? 'rev' : 'rev d' + index}`} key={image.alt}>
              <img src={image.src} alt={image.alt} />
            </div>
          ))}
        </div>
      </section>

      <section className="reservas" id="reservas">
        <div className="res-inner">
          <h2 className="res-h2 rev">
            Reservar
            <br />
            <em>mesa.</em>
          </h2>
          <p className="res-sub rev d1">
            Aceitamos reservas com até 30 dias de antecedência. Para grupos acima de 8 pessoas,
            contacte-nos diretamente.
          </p>

          <div className="res-form rev d2">
            <div className="field">
              <label htmlFor="nome">Nome</label>
              <input id="nome" type="text" placeholder="João Silva" />
            </div>
            <div className="field">
              <label htmlFor="contacto">Telefone ou Email</label>
              <input id="contacto" type="text" placeholder="+351 912 345 678" />
            </div>
            <div className="field">
              <label htmlFor="data">Data</label>
              <input id="data" type="date" />
            </div>
            <div className="field">
              <label htmlFor="hora">Hora</label>
              <select id="hora" defaultValue="19:00">
                <option>19:00</option>
                <option>19:30</option>
                <option>20:00</option>
                <option>20:30</option>
                <option>21:00</option>
                <option>21:30</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="pessoas">Pessoas</label>
              <select id="pessoas" defaultValue="2 pessoas">
                <option>1 pessoa</option>
                <option>2 pessoas</option>
                <option>3 pessoas</option>
                <option>4 pessoas</option>
                <option>5 pessoas</option>
                <option>6 pessoas</option>
                <option>7 pessoas</option>
                <option>8 pessoas</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="nota">Nota</label>
              <input id="nota" type="text" placeholder="Alergias, ocasião especial…" />
            </div>
            <div className="res-submit-row">
              <p className="res-note">
                Receberá confirmação por mensagem. Pedimos gentilmente aviso mínimo de 24 horas em caso
                de cancelamento.
              </p>
              <button className="btn-verde" type="button">
                Confirmar reserva &nbsp;→
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="horarios">
        <div className="hora-cell rev">
          <div className="hora-label">Almoço</div>
          <div className="hora-val">12:30 — 14:30</div>
          <div className="hora-note">
            Terça a Sexta
            <br />
            Menu executivo disponível
          </div>
        </div>
        <div className="hora-cell rev d1">
          <div className="hora-label">Jantar</div>
          <div className="hora-val">19:00 — 22:30</div>
          <div className="hora-note">
            Terça a Sábado
            <br />
            Última reserva às 21:30
          </div>
        </div>
        <div className="hora-cell rev d2">
          <div className="hora-label">Morada</div>
          <div className="hora-val hora-val-address">
            Rua Fernandes
            <br />
            Tomás 211, Porto
          </div>
          <div className="hora-note">
            +351 22 000 1234
            <br />
            geral@tascatlantica.pt
          </div>
        </div>
      </div>

      <footer>
        <div className="foot-top">
          <div>
            <div className="foot-brand">Tasca Atlântica</div>
            <p className="foot-addr">
              Rua Fernandes Tomás 211
              <br />
              4000-219 Porto, Portugal
              <br />
              <br />
              +351 22 000 1234
              <br />
              geral@tascatlantica.pt
            </p>
          </div>
          <div>
            <div className="foot-col-title">Menu</div>
            <ul className="foot-links">
              <li>
                <a href="#sobre">A Casa</a>
              </li>
              <li>
                <a href="#menu">Menu de Verão</a>
              </li>
              <li>
                <a href="#menu">Degustação</a>
              </li>
              <li>
                <a href="#reservas">Reservas</a>
              </li>
            </ul>
          </div>
          <div>
            <div className="foot-col-title">Encontre-nos</div>
            <ul className="foot-links">
              <li>
                <a href="#">Instagram</a>
              </li>
              <li>
                <a href="#">Facebook</a>
              </li>
              <li>
                <a href="#">Privacidade</a>
              </li>
              <li>
                <a href="#">Termos</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bot">
          <span className="foot-copy">© 2026 Tasca Atlântica. Porto, Portugal. Todos os direitos reservados.</span>
          <span className="foot-coords">41°08'N · 8°36'W</span>
        </div>
      </footer>
    </>
  );
}

export default App;
