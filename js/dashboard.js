// ============================================================
// Dashboard – Tasca Premium
// Renders dynamic data from window.DEMO_DATA per active theme
// ============================================================
(function () {
  'use strict';

  var Dashboard = {
    currentTheme: 'tasca',
    chartInstance: null,
    _chatTimers: [],          // track chat‑message timeouts so we can cancel them
    _clockInterval: null,

    // ----------------------------------------------------------
    // Bootstrap
    // ----------------------------------------------------------
    init: function () {
      this.currentTheme = window.currentTheme || 'tasca';
      this.render(this.currentTheme);
      this.startClock();
    },

    // ----------------------------------------------------------
    // Full render pass
    // ----------------------------------------------------------
    render: function (themeName) {
      this.currentTheme = themeName || this.currentTheme;

      if (!window.DEMO_DATA || !window.DEMO_DATA[this.currentTheme]) {
        console.warn('[Dashboard] No data found for theme "' + this.currentTheme + '"');
        return;
      }

      var data = window.DEMO_DATA[this.currentTheme];

      this.renderStats(data.stats);
      this.renderTables(data.tables);
      this.renderArrivals(data.reservations);
      this.renderWhatsApp(data.whatsappChats);
      this.renderChart(data.weeklyOccupancy);
      this.renderClients(data.clients);
    },

    // ----------------------------------------------------------
    // Stats – animated count‑up
    // ----------------------------------------------------------
    renderStats: function (stats) {
      if (!stats) return;

      var statElements = [
        { id: 'stat-reservas', value: stats.reservasHoje, suffix: '' },
        { id: 'stat-pessoas', value: stats.pessoasHoje, suffix: '' },
        { id: 'stat-ocupacao', value: stats.ocupacao, suffix: '%' },
        { id: 'stat-receita', value: stats.receitaEstimada, prefix: '€' }
      ];

      statElements.forEach(function (cfg) {
        var el = document.getElementById(cfg.id);
        if (!el) return;

        var duration = 1500;
        var startTime = Date.now();
        var startVal = 0;
        var endVal = cfg.value;
        var suffix = cfg.suffix || '';
        var prefix = cfg.prefix || '';

        function tick() {
          var elapsed = Date.now() - startTime;
          var progress = Math.min(elapsed / duration, 1);
          // Cubic ease-out
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = Math.round(startVal + (endVal - startVal) * eased);
          el.textContent = prefix + current.toLocaleString('pt-PT') + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }

        tick();
      });
    },

    // ----------------------------------------------------------
    // Table grid
    // ----------------------------------------------------------
    renderTables: function (tables) {
      var container = document.getElementById('tables-grid');
      if (!container || !tables) return;
      container.innerHTML = '';

      var self = this;

      tables.forEach(function (table) {
        var statusClass =
          table.status === 'occupied' ? 'occupied' :
          table.status === 'reserved' ? 'reserved' : 'free';

        var statusLabel =
          table.status === 'occupied' ? 'Ocupada' :
          table.status === 'reserved' ? (table.time || 'Reservada') : 'Livre';

        var statusColor =
          table.status === 'occupied' ? 'var(--color-alert)' :
          table.status === 'reserved' ? 'var(--color-secondary)' : 'var(--color-success)';

        var card = document.createElement('div');
        card.className = 'mesa-card ' + statusClass;

        // Build inner HTML
        var dotHTML = '';
        if (table.status === 'occupied') dotHTML = '<span class="pulse-dot"></span>';
        else if (table.status === 'free') dotHTML = '<span class="pulse-dot available"></span>';

        var detailLine = '';
        if (table.status === 'free') {
          detailLine = 'Cap: ' + table.capacity + ' pax';
        } else {
          detailLine = (table.client || '') + (table.guests ? ' (' + table.guests + ' pax)' : '');
        }

        var vipHTML = table.vip
          ? '<span style="font-size:0.65rem;color:var(--color-secondary);font-weight:700;margin-top:2px;">★ VIP</span>'
          : '';

        card.innerHTML =
          '<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">' +
            dotHTML +
            '<span style="font-weight:700;font-size:1.1rem;color:' + statusColor + '">Mesa ' + table.id + '</span>' +
          '</div>' +
          '<span style="font-size:0.75rem;background:' + statusColor + ';color:#fff;padding:2px 10px;border-radius:999px;font-weight:600;">' + statusLabel + '</span>' +
          '<span style="font-size:0.75rem;color:#6b7280;margin-top:6px;">' + detailLine + '</span>' +
          vipHTML;

        card.addEventListener('click', function () {
          self.showTableDetail(table);
        });

        container.appendChild(card);
      });
    },

    // ----------------------------------------------------------
    // Table detail modal
    // ----------------------------------------------------------
    showTableDetail: function (table) {
      var modal = document.getElementById('table-detail-modal');
      var content = document.getElementById('table-detail-content');
      if (!modal || !content) return;

      var statusText =
        table.status === 'occupied' ? 'Ocupada' :
        table.status === 'reserved' ? 'Reservada' : 'Livre';

      var rows = [
        '<div><strong>Estado:</strong> ' + statusText + '</div>',
        '<div><strong>Capacidade:</strong> ' + table.capacity + ' pessoas</div>'
      ];
      if (table.client) rows.push('<div><strong>Cliente:</strong> ' + table.client + '</div>');
      if (table.guests) rows.push('<div><strong>Pessoas:</strong> ' + table.guests + '</div>');
      if (table.time)   rows.push('<div><strong>Hora:</strong> ' + table.time + '</div>');
      if (table.order)  rows.push('<div><strong>Pedido:</strong> ' + table.order + '</div>');
      if (table.phone)  rows.push('<div><strong>Telefone:</strong> ' + table.phone + '</div>');
      if (table.vip)    rows.push('<div><strong>VIP:</strong> ★ Cliente frequente (' + (table.visits || 0) + ' visitas)</div>');

      // Action buttons depending on status
      var actions = [];
      if (table.status === 'free') {
        actions.push(
          '<button onclick="Dashboard.changeTableStatus(' + table.id + ',\'reserved\')" ' +
          'style="background:var(--color-secondary);color:#fff;padding:8px 16px;border-radius:8px;border:none;cursor:pointer;font-weight:600;">Reservar</button>'
        );
      }
      if (table.status === 'occupied') {
        actions.push(
          '<button onclick="Dashboard.changeTableStatus(' + table.id + ',\'free\')" ' +
          'style="background:var(--color-success);color:#fff;padding:8px 16px;border-radius:8px;border:none;cursor:pointer;font-weight:600;">Libertar Mesa</button>'
        );
      }
      if (table.status === 'reserved') {
        actions.push(
          '<button onclick="Dashboard.changeTableStatus(' + table.id + ',\'occupied\')" ' +
          'style="background:var(--color-alert);color:#fff;padding:8px 16px;border-radius:8px;border:none;cursor:pointer;font-weight:600;">Check-in</button>'
        );
      }

      content.innerHTML =
        '<h3 style="font-size:1.3rem;font-weight:700;margin-bottom:16px;">Mesa ' + table.id + '</h3>' +
        '<div style="display:grid;gap:12px;">' + rows.join('') + '</div>' +
        '<div style="margin-top:20px;display:flex;gap:8px;">' + actions.join('') + '</div>';

      modal.classList.remove('hidden');
      modal.classList.add('visible');
    },

    changeTableStatus: function (tableId, newStatus) {
      var data = window.DEMO_DATA && window.DEMO_DATA[this.currentTheme];
      if (!data || !data.tables) return;

      var table = data.tables.find(function (t) { return t.id === tableId; });
      if (table) {
        table.status = newStatus;
        if (newStatus === 'free') {
          table.client = null;
          table.guests = null;
          table.order = null;
        }

        this.renderTables(data.tables);

        // Recalculate occupancy stat
        var occupied = data.tables.filter(function (t) { return t.status !== 'free'; }).length;
        var total = data.tables.length;
        var updatedStats = Object.assign({}, data.stats, {
          ocupacao: total > 0 ? Math.round((occupied / total) * 100) : 0
        });
        this.renderStats(updatedStats);
      }

      // Close modal
      var modal = document.getElementById('table-detail-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('visible');
      }
    },

    // ----------------------------------------------------------
    // Upcoming arrivals
    // ----------------------------------------------------------
    renderArrivals: function (reservations) {
      var container = document.getElementById('arrivals-list');
      if (!container || !reservations) return;

      // Show only non‑completed, max 6
      var upcoming = reservations
        .filter(function (r) { return r.status !== 'completed'; })
        .slice(0, 6);

      container.innerHTML = '';

      upcoming.forEach(function (res) {
        var item = document.createElement('div');
        item.className = 'arrival-item';

        var vipBadge = res.vip
          ? '<span style="color:var(--color-secondary);margin-left:4px;font-size:0.75rem;">★ VIP</span>'
          : '';

        item.innerHTML =
          '<div class="arrival-dot"></div>' +
          '<span class="arrival-time">' + res.time + '</span>' +
          '<div style="flex:1;">' +
            '<p style="font-weight:600;font-size:0.9rem;color:var(--color-primary);">' +
              res.client + vipBadge +
            '</p>' +
            '<p style="font-size:0.8rem;color:#6b7280;">Mesa ' + res.table + ' • ' + res.guests + ' pessoas</p>' +
          '</div>';

        container.appendChild(item);
      });
    },

    // ----------------------------------------------------------
    // WhatsApp panel
    // ----------------------------------------------------------
    renderWhatsApp: function (chats) {
      var container = document.getElementById('whatsapp-messages');
      if (!container || !chats) return;
      container.innerHTML = '';

      // Cancel any pending chat timers from a previous render
      this._cancelChatTimers();

      var tabsContainer = document.getElementById('whatsapp-tabs');
      var self = this;

      if (tabsContainer) {
        tabsContainer.innerHTML = '';

        chats.forEach(function (chat, i) {
          var tab = document.createElement('button');
          tab.className = 'chat-tab' + (i === 0 ? ' active' : '');
          tab.textContent = chat.clientName;

          tab.addEventListener('click', function () {
            document.querySelectorAll('.chat-tab').forEach(function (t) {
              t.classList.remove('active');
            });
            tab.classList.add('active');
            self._cancelChatTimers();
            self.renderChatMessages(chat.messages);
          });

          tabsContainer.appendChild(tab);
        });
      }

      if (chats.length > 0) {
        this.renderChatMessages(chats[0].messages);
      }
    },

    /** Cancel any running chat animation timers */
    _cancelChatTimers: function () {
      this._chatTimers.forEach(function (id) { clearTimeout(id); });
      this._chatTimers = [];
    },

    /**
     * Render chat messages one by one with a fade‑in effect.
     * Bot / outgoing messages show a "typing…" indicator before appearing.
     */
    renderChatMessages: function (messages) {
      var container = document.getElementById('whatsapp-messages');
      if (!container || !messages) return;
      container.innerHTML = '';

      this._cancelChatTimers();

      var self = this;
      var cumulativeDelay = 0;
      var baseDelay = 600;        // ms between messages
      var typingDuration = 900;   // how long the typing indicator is shown

      messages.forEach(function (msg, i) {
        var isBot = msg.from !== 'client';  // outgoing = restaurant / bot

        // For bot messages we add extra delay for the typing indicator
        var preDelay = isBot ? typingDuration : 0;
        var msgDelay = cumulativeDelay;

        // --- Show typing indicator before bot messages ---
        if (isBot) {
          (function (delay) {
            var timerId = setTimeout(function () {
              // Insert typing indicator
              var typing = document.createElement('div');
              typing.className = 'chat-bubble outgoing typing-indicator';
              typing.innerHTML =
                '<span class="dot"></span>' +
                '<span class="dot"></span>' +
                '<span class="dot"></span>';
              typing.style.opacity = '0';
              typing.style.transform = 'translateY(10px)';
              container.appendChild(typing);
              container.scrollTop = container.scrollHeight;

              requestAnimationFrame(function () {
                typing.style.transition = 'all 0.25s ease';
                typing.style.opacity = '1';
                typing.style.transform = 'translateY(0)';
              });

              // Remove indicator after typingDuration
              var removeId = setTimeout(function () {
                if (typing.parentNode) typing.parentNode.removeChild(typing);
              }, typingDuration);
              self._chatTimers.push(removeId);
            }, delay);
            self._chatTimers.push(timerId);
          })(msgDelay);
        }

        // --- Show the actual message bubble ---
        (function (delay) {
          var timerId = setTimeout(function () {
            var bubble = document.createElement('div');
            bubble.className = 'chat-bubble ' + (msg.from === 'client' ? 'incoming' : 'outgoing');
            bubble.innerHTML =
              '<p>' + msg.text + '</p>' +
              '<span class="time">' + msg.time + '</span>';
            bubble.style.opacity = '0';
            bubble.style.transform = 'translateY(10px)';
            container.appendChild(bubble);

            requestAnimationFrame(function () {
              bubble.style.transition = 'all 0.3s ease';
              bubble.style.opacity = '1';
              bubble.style.transform = 'translateY(0)';
            });

            container.scrollTop = container.scrollHeight;
          }, delay + preDelay);
          self._chatTimers.push(timerId);
        })(msgDelay);

        cumulativeDelay += baseDelay + preDelay;
      });
    },

    // ----------------------------------------------------------
    // Occupancy chart (Chart.js)
    // ----------------------------------------------------------
    renderChart: function (weeklyData) {
      var canvas = document.getElementById('occupancy-chart');
      if (!canvas || typeof Chart === 'undefined' || !weeklyData) return;

      // Destroy previous instance
      if (this.chartInstance) {
        this.chartInstance.destroy();
        this.chartInstance = null;
      }

      var ctx = canvas.getContext('2d');
      var themeColors = (window.THEMES && window.THEMES[this.currentTheme] && window.THEMES[this.currentTheme].colors) || {};
      var primaryColor = themeColors.primary || '#1f2937';
      var secondaryColor = themeColors.secondary || '#f59e0b';

      this.chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
          datasets: [{
            label: 'Ocupação %',
            data: weeklyData,
            backgroundColor: weeklyData.map(function (_v, i) {
              // Highlight Saturday (index 5) with primary colour
              return i === 5 ? primaryColor : secondaryColor + 'CC';
            }),
            borderRadius: 8,
            borderSkipped: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: primaryColor,
              titleFont: { family: 'Poppins' },
              bodyFont: { family: 'Poppins' },
              callbacks: {
                label: function (context) {
                  return context.parsed.y + '% ocupação';
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              grid: { color: 'rgba(0,0,0,0.05)' },
              ticks: {
                callback: function (v) { return v + '%'; },
                font: { family: 'Poppins', size: 11 }
              }
            },
            x: {
              grid: { display: false },
              ticks: {
                font: { family: 'Poppins', size: 12, weight: '600' }
              }
            }
          },
          animation: {
            duration: 1200,
            easing: 'easeOutQuart'
          }
        }
      });
    },

    // ----------------------------------------------------------
    // Clients table
    // ----------------------------------------------------------
    renderClients: function (clients) {
      var tbody = document.getElementById('clients-tbody');
      if (!tbody || !clients) return;
      tbody.innerHTML = '';

      clients.forEach(function (client) {
        var tr = document.createElement('tr');

        var vipBadge = client.vip ? '<span class="badge-vip">★ VIP</span>' : '';
        var initial = client.name ? client.name.charAt(0) : '?';

        tr.innerHTML =
          '<td>' +
            '<div style="display:flex;align-items:center;gap:10px;">' +
              '<div style="width:36px;height:36px;border-radius:50%;background:var(--color-secondary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;">' +
                initial +
              '</div>' +
              '<div>' +
                '<p style="font-weight:600;font-size:0.9rem;">' + client.name + '</p>' +
                vipBadge +
              '</div>' +
            '</div>' +
          '</td>' +
          '<td>' + client.visits + '</td>' +
          '<td>' + client.lastVisit + '</td>' +
          '<td>€' + client.avgSpend + '</td>' +
          '<td>' + client.favorite + '</td>';

        tbody.appendChild(tr);
      });
    },

    // ----------------------------------------------------------
    // Live clock
    // ----------------------------------------------------------
    startClock: function () {
      // Clear any previous interval
      if (this._clockInterval) clearInterval(this._clockInterval);

      var clockEl = document.getElementById('dashboard-clock');
      if (!clockEl) return;

      function update() {
        var now = new Date();
        clockEl.textContent = now.toLocaleTimeString('pt-PT', {
          hour: '2-digit',
          minute: '2-digit'
        });
      }

      update();
      this._clockInterval = setInterval(update, 30000);
    }
  };

  window.Dashboard = Dashboard;
})();
