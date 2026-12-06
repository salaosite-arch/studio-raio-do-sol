/* ============================================================================
   STUDIO RAIO DO SOL — EDIÇÃO ESPECIAL DE NATAL 2026 (100% GRÁFICO)
   • Neve suave e luzinhas sempre ativos (sem botão de desativar).
   • Desliga automaticamente em 01/01/2027 às 00:00 (horário local).
   ============================================================================ */
(function initStudioRaioDoSolChristmas2026() {
  'use strict';

  // Data de encerramento automático: 1º de Janeiro de 2027 às 00:00:00
  const CHRISTMAS_END = new Date(2027, 0, 1, 0, 0, 0);
  if (new Date() >= CHRISTMAS_END) {
    return;
  }

  // Ativa escopo CSS imediatamente
  document.documentElement.classList.add('xmas-2026-active');

  const SANTA_HAT_SVG = `
    <svg class="xmas-santa-hat" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M10 42 C14 18, 36 10, 52 24 C44 26, 40 34, 42 42 Z" fill="#DC2626" stroke="#991B1B" stroke-width="2"/>
      <rect x="6" y="38" width="40" height="10" rx="5" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
      <circle cx="53" cy="24" r="6" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="1.5"/>
    </svg>
  `;

  function mountLightsWire() {
    if (document.getElementById('xmasLightsWire')) return;
    const wire = document.createElement('div');
    wire.id = 'xmasLightsWire';
    wire.setAttribute('aria-hidden', 'true');

    const bulbCount = window.innerWidth < 768 ? 12 : 24;
    const colors = ['gold', 'red', 'green', 'warm'];
    let html = '';
    for (let i = 0; i < bulbCount; i++) {
      html += `<span class="xmas-bulb xmas-bulb--${colors[i % colors.length]}"></span>`;
    }
    wire.innerHTML = html;
    document.body.appendChild(wire);
  }

  function mountSnowCanvas() {
    if (document.getElementById('xmasSnowCanvas')) return;
    const canvas = document.createElement('canvas');
    canvas.id = 'xmasSnowCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let flakes = [];
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = window.innerWidth < 768 ? 22 : 42;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.6 + 1.3,
        vy: Math.random() * 0.72 + 0.32,
        vx: (Math.random() - 0.5) * 0.4,
        o: Math.random() * 0.42 + 0.32,
        gold: Math.random() < 0.35
      }));
    }

    function draw() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isDark = document.documentElement.classList.contains('dark-mode') || document.body.classList.contains('dark-mode');
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          if (f.gold) {
            ctx.fillStyle = `rgba(201, 168, 76, ${f.o})`;
          } else if (isDark) {
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.85, f.o + 0.15)})`;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, f.o + 0.25)})`;
            ctx.strokeStyle = `rgba(148, 163, 184, ${f.o * 0.45})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
          ctx.fill();

          f.y += f.vy;
          f.x += f.vx + Math.sin(f.y * 0.012) * 0.22;
          if (f.y > canvas.height + 6) {
            f.y = -6;
            f.x = Math.random() * canvas.width;
          }
          if (f.x > canvas.width + 6) f.x = -6;
          if (f.x < -6) f.x = canvas.width + 6;
        }
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();
  }

  function decorateElements() {
    // 1. Gorro de Papai Noel nos logos
    document.querySelectorAll('.sidebar-logo-container, .logo-wrapper, .preloader-logo-wrap').forEach(el => {
      if (!el.querySelector('.xmas-santa-hat')) {
        el.insertAdjacentHTML('beforeend', SANTA_HAT_SVG);
      }
    });

    // 2. Selo "Boas Festas" abaixo do nome na sidebar
    const sidebarLogo = document.querySelector('.sidebar-logo');
    if (sidebarLogo && !sidebarLogo.querySelector('.xmas-sidebar-pill')) {
      const pill = document.createElement('span');
      pill.className = 'xmas-sidebar-pill';
      pill.textContent = '🎄 Boas Festas';
      sidebarLogo.appendChild(pill);
    }

    // 3. Mensagem festiva discreta ao final da sidebar
    const sidebar = document.getElementById('sidebar');
    if (sidebar && !sidebar.querySelector('.xmas-sidebar-footer-note')) {
      const note = document.createElement('div');
      note.className = 'xmas-sidebar-footer-note';
      note.innerHTML = '🎅 Feliz Natal, Equipe!<br><span style="font-size:10px;opacity:0.85;font-weight:500;">Studio Raio do Sol • 2026</span>';
      sidebar.appendChild(note);
    }

    // 4. Saudação natalina na tela de login
    const greetingPill = document.getElementById('authGreetingPill');
    if (greetingPill && !greetingPill.dataset.xmasApplied) {
      greetingPill.dataset.xmasApplied = 'true';
      greetingPill.textContent = '🎅 Feliz Natal! Bem-vindo(a) de volta';
    }

    // 5. Toque natalino discreto no botão de Novo Agendamento
    const newApptBtn = document.getElementById('novoAgendamentoBtn');
    if (newApptBtn && !newApptBtn.dataset.xmasApplied) {
      newApptBtn.dataset.xmasApplied = 'true';
      newApptBtn.textContent = '🎄 + Novo Agendamento';
    }
  }

  function boot() {
    mountLightsWire();
    mountSnowCanvas();
    decorateElements();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
