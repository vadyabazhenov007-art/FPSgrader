(() => {
  'use strict';

  const BENCHMARKS = {
    rust: {
      game: 'Rust',
      preset: 'Пресет: Средняя · 1080p',
      hw: 'AMD Radeon RX 5700 XT · Ryzen 5 5600 · 16 ГБ ОЗУ',
      maxScale: 165,
      metrics: {
        avg: { before: 132, after: 144, gain: '+9% FPS' },
        low1: { before: 118, after: 135, gain: '+14% 1% Low' },
        low01: { before: 104, after: 126, gain: '+21% 0.1% Low' }
      }
    },
    cs2: {
      game: 'Counter-Strike 2',
      preset: 'Пресет: Максимальная плавность · 1080p',
      hw: 'NVIDIA RTX 3060 · Core i5-12400F · 16 ГБ DDR4',
      maxScale: 340,
      metrics: {
        avg: { before: 248, after: 294, gain: '+19% FPS' },
        low1: { before: 164, after: 228, gain: '+39% 1% Low' },
        low01: { before: 129, after: 196, gain: '+52% 0.1% Low' }
      }
    },
    dota2: {
      game: 'Dota 2',
      preset: 'Пресет: Средняя + dota2-minify · 1080p',
      hw: 'NVIDIA GTX 1660 Super · Ryzen 5 3600 · 16 ГБ ОЗУ',
      maxScale: 220,
      metrics: {
        avg: { before: 146, after: 178, gain: '+22% FPS' },
        low1: { before: 98, after: 138, gain: '+41% 1% Low' },
        low01: { before: 76, after: 119, gain: '+57% 0.1% Low' }
      }
    }
  };

  function initMobileMenu() {
    const toggleBtn = document.querySelector('[data-mobile-toggle]');
    const navList = document.querySelector('[data-nav-links]');
    if (!toggleBtn || !navList) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navList.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initShowcaseTabs() {
    const buttons = document.querySelectorAll('[data-tab-target]');
    const panels = document.querySelectorAll('[data-tab-panel]');
    if (!buttons.length || !panels.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        panels.forEach((panel) => {
          const match = panel.getAttribute('data-tab-panel') === target;
          panel.classList.toggle('is-active', match);
        });
      });
    });
  }

  function renderBenchmark(key) {
    const data = BENCHMARKS[key];
    if (!data) return;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    const setWidth = (id, pct) => {
      const el = document.getElementById(id);
      if (el) el.style.width = `${Math.min(100, Math.max(8, pct))}%`;
    };

    setText('kpi-avg-after', data.metrics.avg.after);
    setText('kpi-avg-before', data.metrics.avg.before);
    setText('kpi-avg-gain', data.metrics.avg.gain);

    setText('kpi-low1-after', data.metrics.low1.after);
    setText('kpi-low1-before', data.metrics.low1.before);
    setText('kpi-low1-gain', data.metrics.low1.gain);

    setText('kpi-low01-after', data.metrics.low01.after);
    setText('kpi-low01-before', data.metrics.low01.before);
    setText('kpi-low01-gain', data.metrics.low01.gain);

    setText('bar-avg-nums', `До: ${data.metrics.avg.before} → После: ${data.metrics.avg.after} FPS`);
    setText('bar-low1-nums', `До: ${data.metrics.low1.before} → После: ${data.metrics.low1.after} FPS`);
    setText('bar-low01-nums', `До: ${data.metrics.low01.before} → После: ${data.metrics.low01.after} FPS`);

    setWidth('bar-avg-before', (data.metrics.avg.before / data.maxScale) * 100);
    setWidth('bar-avg-after', (data.metrics.avg.after / data.maxScale) * 100);

    setWidth('bar-low1-before', (data.metrics.low1.before / data.maxScale) * 100);
    setWidth('bar-low1-after', (data.metrics.low1.after / data.maxScale) * 100);

    setWidth('bar-low01-before', (data.metrics.low01.before / data.maxScale) * 100);
    setWidth('bar-low01-after', (data.metrics.low01.after / data.maxScale) * 100);

    setText('bench-preset', data.preset);
    setText('bench-hw', data.hw);
  }

  function initBenchmarkSwitcher() {
    const buttons = document.querySelectorAll('[data-bench-game]');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-bench-game');
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderBenchmark(key);
      });
    });
  }

  function initBentoGlow() {
    const cards = document.querySelectorAll('.bento-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initShowcaseTabs();
    initBenchmarkSwitcher();
    initBentoGlow();
    initScrollReveal();
  });
})();
