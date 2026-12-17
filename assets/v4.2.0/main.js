'use strict';
(() => {
  const $ = (id) => document.getElementById(id);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const localeTags = { en: 'en', de: 'de', fr: 'fr', it: 'it', es: 'es', pt: 'pt-PT', ptbr: 'pt-BR' };
  const preference = 'konturfix-language';
  const query = new URL(location.href);
  function recognize(code) {
    const key = String(code || '')
      .toLowerCase()
      .replace(/[_-]/g, '');
    if (Object.hasOwn(locales, key)) return key;
    return Object.hasOwn(locales, key.slice(0, 2)) ? key.slice(0, 2) : null;
  }
  let saved;
  try {
    saved = localStorage.getItem(preference);
  } catch {}
  let labels;
  function translate(code, remember = false) {
    labels = locales[code];
    document.documentElement.lang = localeTags[code];
    document.title = 'LaserCut KonturFix V4.2.0 — ' + labels.site;
    $('language').value = code;
    $('locale').textContent = code === 'ptbr' ? 'PT-BR' : code.toUpperCase();
    $('motion').title = labels[$('motion').dataset.label];
    all('[data-text]').forEach((el) => (el.textContent = labels[el.dataset.text]));
    all('[data-label]').forEach((el) => el.setAttribute('aria-label', labels[el.dataset.label]));
    all('[data-alt]').forEach((el) => (el.alt = labels[el.dataset.alt]));
    all('[data-guide]').forEach((el) => (el.href = 'help/' + code + '/index.html' + el.dataset.guide));
    if (remember) {
      try {
        localStorage.setItem(preference, code);
      } catch {}
      const url = new URL(location.href);
      url.searchParams.set('lang', code);
      try {
        history.replaceState(null, '', url);
      } catch {}
    }
  }
  translate(
    recognize(query.searchParams.get('lang')) || recognize(saved) || recognize(navigator.language) || 'en',
  );
  $('language').addEventListener('change', (e) => translate(e.target.value, true));
  const menu = $('toggle');
  function nav(open) {
    menu.setAttribute('aria-expanded', String(open));
    $('nav').classList.toggle('open', open);
  }
  menu.addEventListener('click', () => nav(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) nav(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('nav').classList.contains('open')) {
      nav(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', (e) => {
    if (!e.target.closest('.mast')) nav(false);
  });
  matchMedia('(min-width:921px)').addEventListener('change', () => nav(false));

  // A native range handles touch and keyboard input. Map its full travel onto the visible artwork.
  const split = $('split'),
    hero = $('comparison'),
    adjust = $('motion');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduce.matches;
  let used = false,
    visible = true,
    start,
    previous = 0,
    frame = 0;
  const mobile = matchMedia('(max-width:720px)');
  function reveal(value) {
    const left = mobile.matches ? 17 : 16;
    hero.style.setProperty('--split', left + (value * (90 - left)) / 100 + '%');
  }
  mobile.addEventListener('change', () => reveal(Number(split.value)));
  function manual() {
    used = true;
    reveal(Number(split.value));
  }
  ['input', 'pointerdown', 'keydown', 'focus'].forEach((event) => split.addEventListener(event, manual));
  reveal(Number(split.value));

  // Small, short-lived streaks originate at the nozzle. The drawing stops while the hero is off screen.
  const canvas = $('sparks'),
    ctx = canvas.getContext('2d');
  const streaks = [];
  function emit() {
    const angle = (Math.random() - 0.55) * 1.21;
    const speed = 0.3 + Math.random() * 0.65;
    return {
      x: 131,
      y: 290,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      age: 0,
      life: 190 + Math.random() * 450,
      width: 0.6 + Math.random() * 1.9,
    };
  }
  function paint(time) {
    frame = 0;
    if (paused || document.hidden || !visible) return;
    frame = requestAnimationFrame(paint);
    const dt = Math.min(60, time - previous);
    if (dt < 30) return;
    previous = time;
    if (!used) {
      start ??= time;
      const t = Math.min(1, (time - start) / 1700);
      reveal(0.5 * (1 + Math.cos(Math.PI * t)) * -28 + Number(split.value));
      if (t === 1) used = true;
    }
    if (!ctx) return;
    ctx.clearRect(0, 0, 590, 580);
    ctx.globalCompositeOperation = 'lighter';
    for (let n = Math.random() < 0.33 ? 4 : 1; n > 0; n--) streaks.push(emit());
    for (let j = streaks.length - 1; j >= 0; j--) {
      const s = streaks[j];
      s.age += dt;
      if (s.age >= s.life) {
        streaks.splice(j, 1);
        continue;
      }
      const fade = 1 - s.age / s.life;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 0.0002 * dt;
      ctx.strokeStyle = 'rgba(255,' + Math.round(68 + 142 * fade) + ',45,' + fade + ')';
      ctx.lineWidth = s.width;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * fade * 48, s.y - s.vy * fade * 48);
      ctx.stroke();
    }
  }
  function run() {
    cancelAnimationFrame(frame);
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(paint);
  }
  function setMotion(stop) {
    $('replay').disabled = stop;
    paused = stop;
    document.documentElement.classList.toggle('paused', stop);
    adjust.dataset.label = stop ? 'resume' : 'motion';
    adjust.setAttribute('aria-label', labels[adjust.dataset.label]);
    adjust.title = labels[adjust.dataset.label];
    if (stop) {
      manual();
      ctx?.clearRect(0, 0, 590, 580);
    }
    run();
  }
  adjust.addEventListener('click', () => setMotion(!paused));
  reduce.addEventListener('change', (e) => setMotion(e.matches));
  document.addEventListener('visibilitychange', run);
  setMotion(paused);
  const chapters = all('[data-chapter]');
  function replay() {
    if (reduce.matches || paused) return;
    all('.demos figure:not([hidden]) .part, .demos figure:not([hidden]) .draw').forEach((shape) =>
      shape.getAnimations().forEach((a) => {
        a.cancel();
        a.play();
      }),
    );
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      run();
    }).observe(hero);
    const firstView = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          replay();
          firstView.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    firstView.observe(document.querySelector('.demos'));
  }
  $('replay').addEventListener('click', replay);
  chapters.forEach((el) => {
    el.querySelector('summary').addEventListener('click', (e) => {
      if (el.open) {
        e.preventDefault();
        replay();
      }
    });
    el.addEventListener('toggle', () => {
      if (!el.open) return;
      chapters.forEach((other) => {
        if (other !== el) other.open = false;
      });
      all('[data-art]').forEach((item) => (item.hidden = item.dataset.art !== el.dataset.chapter));
    });
  });

  // Only contact the video host after the visitor chooses a video.
  const modal = $('video');
  all('[data-youtube]').forEach((link) =>
    link.addEventListener('click', (ev) => {
      if (ev.button !== 0 || ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || !modal.showModal) return;
      ev.preventDefault();
      const label = link.dataset.lesson || link.querySelector('[data-text]').textContent;
      $('playing').textContent = 'LaserCut KonturFix · ' + label;
      const movie = document.createElement('iframe');
      movie.title = $('playing').textContent;
      movie.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      movie.referrerPolicy = 'strict-origin-when-cross-origin';
      movie.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.youtube + '?autoplay=1&rel=0';
      $('direct').href = link.href;
      $('player').replaceChildren(movie);
      modal.showModal();
    }),
  );
  $('close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
  modal.addEventListener('close', () => $('player').replaceChildren());

  let timeout;
  $('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('sum').textContent);
      const text = $('copy').querySelector('span');
      text.textContent = labels.copied;
      clearTimeout(timeout);
      timeout = setTimeout(() => (text.textContent = labels.copy), 1900);
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('sum'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  });
})();
