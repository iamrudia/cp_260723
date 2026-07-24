/* ============================================================
   COPILOT STUDIO 2026 — Interactivity
   ============================================================ */

(function () {
  'use strict';

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open') ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.innerWidth <= 720) links.classList.remove('open');
      });
    });
  }

  // Poll radio behavior
  const radioLines = document.querySelectorAll('.radio-line');
  radioLines.forEach(function (line) {
    line.addEventListener('click', function () {
      radioLines.forEach(function (l) {
        const dot = l.querySelector('.radio-dot');
        if (dot) {
          dot.style.background = '#ffffff';
          dot.style.boxShadow = 'inset 1px 1px 0 rgba(0,0,0,0.15)';
        }
      });
      const dot = line.querySelector('.radio-dot');
      if (dot) {
        dot.style.background = '#f68d1f';
        dot.style.boxShadow = 'inset 0 0 0 3px #ffffff, inset 1px 1px 0 rgba(0,0,0,0.15)';
      }
    });
  });

  // Poll submit feedback
  const submitBtn = document.querySelector('.button-submit');
  if (submitBtn) {
    submitBtn.addEventListener('click', function () {
      const selected = document.querySelector('.radio-dot[style*="rgb(246, 141, 31)"]');
      if (selected) {
        submitBtn.textContent = 'THANK YOU!';
        submitBtn.style.background = '#e60012';
        setTimeout(function () {
          submitBtn.textContent = 'SUBMIT';
          submitBtn.style.background = '';
        }, 2000);
      } else {
        submitBtn.textContent = 'SELECT ONE';
        setTimeout(function () { submitBtn.textContent = 'SUBMIT'; }, 1500);
      }
    });
  }

  // Beveled press effect on tiles
  document.querySelectorAll('.featured-tile, .license-card').forEach(function (el) {
    el.addEventListener('mousedown', function () { el.style.transform = 'translate(1px, 1px)'; });
    el.addEventListener('mouseup',   function () { el.style.transform = ''; });
    el.addEventListener('mouseleave',function () { el.style.transform = ''; });
  });

  // Search placeholder cycler
  const searchField = document.querySelector('.search-field');
  if (searchField) {
    const prompts = [
      'Search topics...',
      'Try "generative orchestration"',
      'Try "Copilot Credits"',
      'Try "VS Code extension"',
      'Try "autonomous agents"'
    ];
    let i = 0;
    setInterval(function () {
      if (document.activeElement !== searchField) {
        i = (i + 1) % prompts.length;
        searchField.placeholder = prompts[i];
      }
    }, 3500);
  }

  console.log('%c COPILOT STUDIO 2026 %c BOOT OK ',
    'background:#21242e;color:#ecab37;font-weight:bold;padding:2px 6px;',
    'background:#f68d1f;color:#ffffff;font-weight:bold;padding:2px 6px;');
})();
