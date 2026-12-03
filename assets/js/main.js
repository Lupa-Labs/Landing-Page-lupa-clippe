/* Lupa Clipping · landing page */
(() => {
  'use strict';

  /* ── Contato: preencha aqui. Vazio = o campo segue como placeholder na página. ── */
  const CONTACT = {
    whatsapp: '5511984582120',   // só dígitos com DDI
    email: '',      // ex.: 'contato@lupaclipping.com.br'
    phone: '',      // ex.: '(11) 0000-0000'
    address: '',    // ex.: 'Rua Exemplo, 123 · São Paulo, SP'
    hours: ''       // ex.: '9h às 18h'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const ease = (x) => 1 - Math.pow(1 - x, 3);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ───────── som (opcional, desligado por padrão) ───────── */
  let soundOn = false, actx = null;
  const audio = () => {
    if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; actx = new AC(); }
    return actx;
  };
  const sfx = (kind) => {
    if (!soundOn) return;
    const ctx = audio(); if (!ctx) return;
    const t = ctx.currentTime, len = kind === 'stamp' ? 0.12 : 0.32;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass';
    f.frequency.setValueAtTime(kind === 'stamp' ? 600 : 2400, t);
    if (kind !== 'stamp') f.frequency.exponentialRampToValueAtTime(900, t + len);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(kind === 'stamp' ? 0.5 : 0.09, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(f); f.connect(g); g.connect(ctx.destination); src.start(t);
    if (kind === 'stamp') {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.18);
      og.gain.setValueAtTime(0.6, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(og); og.connect(ctx.destination); o.start(t); o.stop(t + 0.25);
    }
  };
  const soundBtn = $('#sound');
  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn) { const c = audio(); if (c && c.state === 'suspended') c.resume(); }
    soundBtn.setAttribute('aria-pressed', String(soundOn));
    $('.sound-l', soundBtn).textContent = soundOn ? 'Som ligado' : 'Som';
    sfx('slide');
  });

  /* ───────── menu (telas estreitas) ───────── */
  const menuBtn = $('#menu-btn'), menu = $('#menu');
  const closeMenu = () => { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('a', menu).forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); menuBtn.focus(); } });

  /* ───────── hero: parede de gavetas ───────── */
  const kinds = ['Online', 'Revista', 'Jornal', 'TV', 'Redes sociais'];
  const N = 30;
  const drawerHTML = (label) =>
    '<div class="drawer"><div class="drawer-in"></div><div class="face"><span class="holder"><span class="tag lbl">' +
    label + '</span></span><span class="pull"></span></div></div>';
  const wallHTML = Array.from({ length: N }, (_, i) => drawerHTML(kinds[i % kinds.length])).join('');
  const wall = $('#wall'), wallLens = $('#wall-lens');
  wall.innerHTML = wallHTML; wallLens.innerHTML = wallHTML;
  const dA = $$('.drawer', wall), dB = $$('.drawer', wallLens);
  let openSet = [3, 14, 22], hoverIdx = -1, p = 0;
  const paintDrawers = () => {
    for (let i = 0; i < N; i++) {
      const on = (p <= 0.02 && openSet.indexOf(i) >= 0) || hoverIdx === i;
      dA[i].classList.toggle('open', on); dB[i].classList.toggle('open', on);
    }
  };
  dA.forEach((d, i) => d.addEventListener('mouseenter', () => {
    if (hoverIdx !== i) { hoverIdx = i; paintDrawers(); sfx('slide'); }
  }));
  wall.addEventListener('mouseleave', () => { hoverIdx = -1; paintDrawers(); });
  paintDrawers();
  setInterval(() => {
    if (p > 0.02 || reduce.matches || document.hidden) return;
    const pick = [];
    while (pick.length < 3) { const r = Math.floor(Math.random() * N); if (pick.indexOf(r) < 0) pick.push(r); }
    openSet = pick; paintDrawers();
  }, 1700);

  /* ───────── hero: rolagem que abre o arquivo ───────── */
  const scene = $('.scene'), hero = $('.hero');
  const video = $('#hero-video'), wallbox = $('#wallbox'), cardwrap = $('#cardwrap');
  const shade = $('#shade'), scrub = $('#scrub'), hint = $('#hint');
  const caps = $$('.cap', $('#caps')).map((el) => ({ el, from: +el.dataset.from, to: +el.dataset.to }));
  let hasVideo = false, target = 0, cur = 0, loop = 0, raf = 0;
  // até onde a rolagem leva o vídeo (data-end, em segundos); o resto do arquivo não é usado
  const heroEnd = () => Math.max(0, Math.min(+video.dataset.end || Infinity, video.duration - 0.04));

  const pump = () => {
    loop = 0;
    if (!hasVideo || !isFinite(video.duration) || video.duration <= 0) return;
    const goal = target * heroEnd();
    cur += (goal - cur) * 0.22;
    if (Math.abs(goal - cur) < 0.004) cur = goal;
    try { if (Math.abs(video.currentTime - cur) > 0.001) video.currentTime = cur; } catch (e) {}
    if (cur !== goal) loop = requestAnimationFrame(pump);
  };

  const render = () => {
    const k = clamp01((p - 0.03) / 0.11);
    const wk = clamp01((p - 0.015) / 0.12);
    // sem vídeo, a parede fica ao fundo (esmaecida) em vez de revelar um fundo vazio
    const wallFloor = hasVideo ? 0 : 0.42;
    const wOp = 1 - wk * (1 - wallFloor);
    wallbox.style.opacity = wOp.toFixed(3);
    wallbox.style.transform = 'scale(' + (1 + (hasVideo ? 0.5 : 0.18) * ease(wk)).toFixed(4) + ')';
    wallbox.style.pointerEvents = wk > 0.4 ? 'none' : 'auto';
    cardwrap.style.opacity = (1 - k).toFixed(3);
    cardwrap.style.transform = 'translateY(' + (-60 * ease(k)).toFixed(1) + 'px)';
    cardwrap.style.filter = k > 0 ? 'blur(' + (6 * k).toFixed(2) + 'px)' : '';
    cardwrap.style.visibility = k >= 1 ? 'hidden' : '';
    cardwrap.style.pointerEvents = k > 0.6 ? 'none' : '';
    shade.style.opacity = (1 - 0.75 * k).toFixed(3);
    scrub.style.height = (p * 100).toFixed(2) + '%';
    hint.style.opacity = p > 0.03 ? 0 : 1;
    if (hasVideo) video.style.transform = 'scale(' + (1.03 + 0.09 * ease(p)).toFixed(4) + ')';
    caps.forEach((c) => {
      const on = p >= c.from && p < c.to;
      c.el.classList.toggle('on', on);
      c.el.classList.toggle('past', p >= c.to);
      c.el.setAttribute('aria-hidden', String(!on));
    });
  };

  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const r = scene.getBoundingClientRect();
      const navH = parseFloat(getComputedStyle(hero).top) || 72;
      const total = r.height - hero.offsetHeight;
      const np = total > 1 ? clamp01((navH - r.top) / total) : 0;
      target = np;
      if (hasVideo && !loop) loop = requestAnimationFrame(pump);
      const wasTop = p <= 0.02;
      if (Math.abs(np - p) > 0.001 || np === 0 || np === 1) {
        p = np; render();
        if (wasTop !== (p <= 0.02)) paintDrawers();
      }
    });
  };

  const enableVideo = () => {
    if (hasVideo) return;
    hasVideo = true;
    hero.parentElement.classList.add('has-video');
    cur = target * heroEnd();
    try { video.currentTime = cur; } catch (e) {}
    const pl = video.play && video.play();
    if (pl && pl.then) pl.then(() => { video.pause(); try { video.currentTime = cur; } catch (e) {} }).catch(() => {});
    render();
  };
  video.addEventListener('loadedmetadata', enableVideo);
  if (video.readyState >= 1) enableVideo();
  // sem arquivo de vídeo: segue só com a parede
  $('source', video).addEventListener('error', () => { hasVideo = false; render(); });

  document.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  render(); onScroll();

  /* ───────── cobertura: letreiros ───────── */
  const outlets = [['Vogue Brasil', 'Revista · Online'], ['FFW', 'Online'], ['Marie Claire', 'Revista · Online'], ['Elle', 'Revista · Online'], ['Casa e Jardim', 'Revista'], ['Terra', 'Online'], ['Exame', 'Revista · Online'], ['Veja', 'Revista · Online']];
  const chips = ['Online', 'Revistas', 'Jornais', 'TV', 'Redes sociais', 'Moda', 'Luxo', 'Lifestyle', 'Negócios', 'Abrangência nacional', 'Concorrentes'];
  const plate = (o, dup) => '<div class="plate"' + (dup ? ' data-dup' : '') + '><span class="serif">' + o[0] + '</span><span class="lbl">' + o[1] + '</span></div>';
  const chip = (c, dup) => '<div class="chip"' + (dup ? ' data-dup' : '') + '><svg width="18" height="18" aria-hidden="true"><use href="#i-lens"/></svg><span>' + c + '</span></div>';
  $('#outlets').innerHTML = outlets.map((o) => plate(o)).join('') + outlets.map((o) => plate(o, 1)).join('');
  $('#chips').innerHTML = chips.map((c) => chip(c)).join('') + chips.map((c) => chip(c, 1)).join('');

  /* ───────── sobre: vídeo em loop, só quando visível ───────── */
  const aboutFig = $('#about-video'), aboutVid = $('video', aboutFig);
  $('source', aboutVid).addEventListener('error', () => aboutFig.classList.remove('has-video'));
  aboutVid.addEventListener('loadeddata', () => aboutFig.classList.add('has-video'));
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        if (aboutVid.preload === 'none') { aboutVid.preload = 'auto'; aboutVid.load(); }
        if (!reduce.matches) aboutVid.play().catch(() => {});
      } else aboutVid.pause();
    }), { rootMargin: '200px' }).observe(aboutFig);
  }

  /* ───────── sobre: o lápis escreve no caderno ───────── */
  const note = $('#note');
  if (note) {
    const sheet = note.parentElement;
    const pencil = $('#pencil'), hl = $('#note-hl'), check = $('#note-check');
    const texts = $$('.note-line', note);
    const rects = texts.map((t) => $('rect', $(t.getAttribute('clip-path').slice(4, -1))));
    let visible = false, wake = null;
    const frame = () => new Promise((r) => requestAnimationFrame(r));
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const untilVisible = () => visible && !document.hidden ? Promise.resolve() : new Promise((r) => { wake = r; });
    const setPencil = (x, y, lift) => pencil.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + (y - lift).toFixed(1) + ') rotate(' + (-58 - lift * 1.4).toFixed(1) + ')');
    let px = 56, py = 250;
    const tween = async (ms, fn) => {
      const t0 = performance.now();
      for (;;) {
        await untilVisible();
        const k = Math.min(1, (performance.now() - t0) / ms);
        fn(k);
        if (k >= 1) return;
        await frame();
      }
    };
    const moveTo = (x, y, ms) => {
      const sx = px, sy = py;
      return tween(ms, (k) => {
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        px = sx + (x - sx) * e; py = sy + (y - sy) * e;
        setPencil(px, py, Math.sin(Math.PI * k) * 10);
      });
    };
    const write = (i) => {
      const t = texts[i], r = rects[i];
      const x0 = +t.getAttribute('x'), base = +t.getAttribute('y');
      const w = t.getComputedTextLength() + 4;
      return tween(Math.max(600, w * 9), (k) => {
        const x = w * k;
        r.setAttribute('width', (x + 16).toFixed(1));
        px = x0 + x; py = base - 4 + Math.sin(x * 0.42) * 3.2 + Math.sin(x * 0.13) * 1.5;
        setPencil(px, py, 0);
      });
    };
    const finishedState = () => {
      rects.forEach((r) => r.setAttribute('width', '260'));
      const w = texts[2].getSubStringLength(0, 9);
      hl.setAttribute('width', (w + 6).toFixed(1));
      const cx = 56 + texts[4].getComputedTextLength() + 12;
      check.setAttribute('d', 'M' + cx + ' 240 l6 7 l12 -16');
      check.style.strokeDasharray = check.style.strokeDashoffset = '';
      px = 150; py = 330; setPencil(px, py, 6);
    };
    const reset = () => {
      rects.forEach((r) => r.setAttribute('width', '0'));
      hl.setAttribute('width', '0');
      check.setAttribute('d', 'M0 0');
    };
    const run = async () => {
      for (;;) {
        await untilVisible();
        // a capa da revista abre e o caderno aparece por baixo
        reset(); sheet.classList.remove('wipe');
        px = 200; py = 330; setPencil(px, py, 8);
        await sleep(1400); await untilVisible();
        sheet.classList.add('open'); sfx('slide');
        await sleep(1250); await untilVisible();
        sheet.classList.add('writing');
        await moveTo(56, 106, 700);
        for (let i = 0; i < texts.length; i++) {
          if (i > 0) await moveTo(+texts[i].getAttribute('x'), +texts[i].getAttribute('y') - 4, i === 3 ? 520 : 380);
          await write(i);
          if (i === 2) {
            // marca-texto sobre a menção
            const w = texts[2].getSubStringLength(0, 9) + 6;
            await moveTo(54, 162, 420);
            await tween(520, (k) => { hl.setAttribute('width', (w * k).toFixed(1)); px = 54 + w * k; setPencil(px, 162, 0); });
          }
        }
        // visto de conferido
        const cx = px + 12;
        check.setAttribute('d', 'M' + cx + ' 240 l6 7 l12 -16');
        const len = check.getTotalLength();
        check.style.strokeDasharray = len; check.style.strokeDashoffset = len;
        await moveTo(cx, 240, 260);
        await tween(380, (k) => {
          check.style.strokeDashoffset = (len * (1 - k)).toFixed(1);
          const pt = check.getPointAtLength(len * k); px = pt.x; py = pt.y; setPencil(px, py, 0);
        });
        await moveTo(150, 330, 600);
        await sleep(4200); await untilVisible();
        // a capa fecha sobre a anotação e o ciclo recomeça
        sheet.classList.remove('writing');
        sheet.classList.remove('open');
        await sleep(1600);
        sheet.classList.add('wipe');
        await sleep(300);
      }
    };
    const start = () => {
      if (reduce.matches) { sheet.classList.add('open', 'writing'); finishedState(); return; }
      run();
    };
    (document.fonts && document.fonts.load ? document.fonts.load('600 25px Caveat').catch(() => {}) : Promise.resolve()).then(start);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => es.forEach((e) => {
        visible = e.isIntersecting;
        if (visible && wake) { const w = wake; wake = null; w(); }
      })).observe(sheet);
    } else visible = true;
    document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && wake) { const w = wake; wake = null; w(); } });
  }

  /* ───────── revelações ao rolar ───────── */
  const rvTargets = $$('[data-rv], [data-rv-list]');
  if ('IntersectionObserver' in window && rvTargets.length) {
    $$('[data-rv-list]').forEach((list) => Array.from(list.children).forEach((c, i) => c.style.setProperty('--i', Math.min(i, 8))));
    document.documentElement.classList.add('rv');
    // observa o pai: um elemento recortado por clip-path tem área visível zero e nunca "entra"
    const byParent = new Map();
    rvTargets.forEach((el) => {
      const host = el.parentElement;
      if (!byParent.has(host)) byParent.set(host, []);
      byParent.get(host).push(el);
    });
    const rvIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      byParent.get(e.target).forEach((el) => el.classList.add('in'));
      rvIO.unobserve(e.target);
    }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    byParent.forEach((_, host) => rvIO.observe(host));
  }

  /* ───────── volume: um ano de recortes ───────── */
  const mdata = [['out', 'Outubro 2025', 15.0], ['nov', 'Novembro 2025', 13.9], ['dez', 'Dezembro 2025', 11.2], ['jan', 'Janeiro 2026', 10.8], ['fev', 'Fevereiro 2026', 10.7], ['mar', 'Março 2026', 13.9], ['abr', 'Abril 2026', 15.1], ['mai', 'Maio 2026', 14.3], ['jun', 'Junho 2026', 14.0], ['jul', 'Julho 2026', 11.4], ['ago', 'Agosto 2026', 11.8], ['set', 'Setembro 2026', 13.2]];
  const YMAX = 16, AVG = mdata.reduce((s, m) => s + m[2], 0) / mdata.length;
  const pct = (v) => (v / YMAX * 100).toFixed(2) + '%';
  const n1 = (v) => v.toFixed(1).replace('.', ',');
  const fmt = (v) => '≈ ' + n1(v) + ' mil';
  const peaks = { 0: 'Pico', 6: 'Pico' };
  const stacks = $('#stacks'), monthsRow = $('#months');
  // escala: linhas finas em 0, 5, 10 e 15 mil
  $('#grid').innerHTML = [0, 5, 10, 15].map((v) => '<i' + (v === 0 ? ' class="base"' : '') + ' style="bottom:' + pct(v) + '"><span>' + (v ? v + ' mil' : '0') + '</span></i>').join('');
  $('#avg').style.bottom = pct(AVG);
  // vale de verão: dez–fev
  const valley = $('#valley');
  valley.style.left = (2 / 12 * 100 + 1.5) + '%';
  valley.style.width = (3 / 12 * 100 - 3) + '%';
  valley.style.bottom = 'calc(' + pct(11.2) + ' + 30px)';
  stacks.innerHTML = mdata.map((m, i) => {
    const h = pct(m[2]);
    return '<button type="button" class="stack" aria-pressed="false" tabindex="' + (i === 6 ? 0 : -1) + '" aria-label="' + m[1] + ': ' + fmt(m[2]) + ' recortes">' +
      '<span class="pile" style="height:' + h + ';transition-delay:' + (i * 45) + 'ms, 0ms"></span>' +
      '<span class="val" style="bottom:' + h + '" aria-hidden="true">' + n1(m[2]) + ' mil</span>' +
      (peaks[i] ? '<span class="note-pk" style="bottom:' + h + '" aria-hidden="true">' + peaks[i] + '</span>' : '') +
      '</button>';
  }).join('');
  monthsRow.innerHTML = mdata.map((m) => '<span>' + m[0] + '</span>').join('');
  $('#vol-table tbody').innerHTML = mdata.map((m) => '<tr><td>' + m[1] + '</td><td>' + fmt(m[2]) + '</td></tr>').join('');
  const stackEls = $$('.stack', stacks), monthEls = $$('span', monthsRow);
  let month = -1;
  const pickMonth = (i, focus) => {
    if (month !== i) {
      month = i;
      stackEls.forEach((b, j) => { const on = j === i; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.tabIndex = on ? 0 : -1; });
      monthEls.forEach((s, j) => s.classList.toggle('on', j === i));
      const v = mdata[i][2], d = Math.round((v - AVG) / AVG * 100);
      $('#m-name').textContent = mdata[i][1];
      $('#m-val').textContent = fmt(v);
      const del = $('#m-delta');
      del.textContent = d === 0 ? 'na média' : d > 0 ? '+' + d + '% sobre a média' : '−' + Math.abs(d) + '% abaixo da média';
      del.classList.toggle('up', d > 0);
    }
    if (focus) stackEls[i].focus();
  };
  stackEls.forEach((b, i) => {
    ['mouseenter', 'focus', 'click'].forEach((ev) => b.addEventListener(ev, () => pickMonth(i)));
    b.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'ArrowRight') { e.preventDefault(); pickMonth(Math.min(11, i + 1), true); }
      else if (k === 'ArrowLeft') { e.preventDefault(); pickMonth(Math.max(0, i - 1), true); }
      else if (k === 'Home') { e.preventDefault(); pickMonth(0, true); }
      else if (k === 'End') { e.preventDefault(); pickMonth(11, true); }
    });
  });
  pickMonth(6);
  // as colunas crescem com a rolagem até o tamanho real (com o gráfico no centro da tela)
  const vol = $('.vol'), plot = $('#plot'), piles = $$('.pile', stacks);
  let gCur = 0, gTarget = 0, gLoop = 0;
  const paintGrowth = () => {
    piles.forEach((p, i) => {
      const k = clamp01(gCur * 1.35 - i * 0.03);
      p.style.transform = 'scaleY(' + ease(k).toFixed(4) + ')';
    });
    vol.classList.toggle('grown', gCur > 0.92);
  };
  const growLoop = () => {
    gLoop = 0;
    gCur += (gTarget - gCur) * 0.18;
    if (Math.abs(gTarget - gCur) < 0.002) gCur = gTarget;
    paintGrowth();
    if (gCur !== gTarget) gLoop = requestAnimationFrame(growLoop);
  };
  const onGrowScroll = () => {
    const r = plot.getBoundingClientRect(), vh = window.innerHeight;
    // 0 quando o topo do gráfico entra por baixo; 1 quando o centro do gráfico chega a 55% da tela
    gTarget = clamp01((vh - r.top) / (vh - vh * 0.55 + r.height / 2));
    if (!gLoop) gLoop = requestAnimationFrame(growLoop);
  };
  if (reduce.matches) { gCur = gTarget = 1; paintGrowth(); }
  else {
    piles.forEach((p) => { p.style.transition = 'background .25s'; });
    document.addEventListener('scroll', onGrowScroll, { passive: true });
    window.addEventListener('resize', onGrowScroll);
    onGrowScroll();
  }

  // mantém a aba ativa visível em faixas roláveis (celular), sem mexer na rolagem da página
  const keepInStrip = (el) => {
    const strip = el.parentElement;
    if (strip.scrollWidth <= strip.clientWidth) return;
    const l = el.offsetLeft - strip.offsetLeft, r = l + el.offsetWidth;
    if (l < strip.scrollLeft) strip.scrollTo({ left: l - 16, behavior: reduce.matches ? 'auto' : 'smooth' });
    else if (r > strip.scrollLeft + strip.clientWidth - 40) strip.scrollTo({ left: r - strip.clientWidth + 56, behavior: reduce.matches ? 'auto' : 'smooth' });
  };

  /* ───────── processo: quatro etapas ───────── */
  const stepBtns = $$('#steps [role="tab"]'), slides = $$('#track .slide');
  const track = $('#track'), prog = $('#prog');
  let step = 0, stepTimer = 0, procVisible = false, userPaused = false;
  const setStep = (i, focus) => {
    step = (i + 4) % 4;
    stepBtns.forEach((b, j) => {
      const on = j === step;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    slides.forEach((s, j) => { s.hidden = j !== step; });
    syncSlideVideos();
    track.style.transform = 'translateX(' + (-100 * step) + '%)';
    keepInStrip(stepBtns[step]);
    if (focus) stepBtns[step].focus();
    restartProg();
  };
  const syncSlideVideos = () => slides.forEach((s, j) => {
    const v = $('video', s);
    if (!v) return;
    if (j === step && procVisible) {
      if (v.preload === 'none') { v.preload = 'auto'; v.load(); }
      if (!reduce.matches) v.play().catch(() => {});
    } else v.pause();
  });
  const restartProg = () => {
    prog.classList.remove('run'); void prog.offsetWidth;
    clearTimeout(stepTimer);
    if (!procVisible || userPaused || reduce.matches) return;
    prog.classList.add('run');
    stepTimer = setTimeout(() => setStep(step + 1), 6000);
  };
  stepBtns.forEach((b, i) => {
    b.addEventListener('click', () => { userPaused = true; setStep(i); });
    b.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); userPaused = true; setStep(step + 1, true); }
      else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); userPaused = true; setStep(step - 1, true); }
      else if (k === 'Home') { e.preventDefault(); userPaused = true; setStep(0, true); }
      else if (k === 'End') { e.preventDefault(); userPaused = true; setStep(3, true); }
    });
  });
  $('.proc-grid').addEventListener('focusin', () => { userPaused = true; restartProg(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => { procVisible = e.isIntersecting; syncSlideVideos(); restartProg(); }), { threshold: 0.4 }).observe($('.proc-grid'));
  }

  /* ───────── mídias: abas ───────── */
  const media = {
    online: { title: 'Sites e portais', text: 'Portais de notícia, sites de moda, lifestyle e negócios, lidos todos os dias úteis. A matéria é capturada inteira, com a marca destacada.', items: ['Captura com link e data de publicação', 'Marca destacada na página', 'Anúncios removidos da captura'] },
    revista: { title: 'Revistas', text: 'As edições impressas e digitais das revistas que pautam moda e comportamento no país, recortadas página por página.', items: ['Seção e página de cada matéria', 'Centimetragem e valoração em R$', 'Edições impressas e digitais'] },
    jornal: { title: 'Jornais', text: 'Cadernos de cultura, economia e estilo dos jornais, com a matéria recortada e classificada.', items: ['Caderno, página e data', 'Centimetragem e valoração em R$', 'Classificação por tema'] },
    tv: { title: 'TV', text: 'Menções em programas de televisão registradas com emissora, programa e data.', items: ['Emissora e programa', 'Data da exibição', 'Registro no mesmo arquivo dos impressos'] },
    social: { title: 'Redes sociais', text: 'Publicações em perfis e redes que citam a sua marca, capturadas como aparecem na tela: Instagram, TikTok, Facebook, X e Threads.', items: ['Perfil e rede', 'Captura da publicação', 'Data e link'] }
  };
  const tabs = $$('#tabs [role="tab"]'), panel = $('#media-panel');
  const pickTab = (i, focus) => {
    const t = tabs[i], m = media[t.dataset.k];
    tabs.forEach((b, j) => { const on = j === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', t.id);
    $('#media-title').textContent = m.title;
    $('#media-text').textContent = m.text;
    $('#media-items').innerHTML = m.items.map((it) => '<li><svg width="16" height="16" aria-hidden="true"><use href="#i-check"/></svg>' + it + '</li>').join('');
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
    keepInStrip(t);
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { pickTab(i); sfx('slide'); });
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      if (e.key === 'ArrowRight') { e.preventDefault(); pickTab((i + 1) % n, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); pickTab((i - 1 + n) % n, true); }
      else if (e.key === 'Home') { e.preventDefault(); pickTab(0, true); }
      else if (e.key === 'End') { e.preventDefault(); pickTab(n - 1, true); }
    });
  });

  /* ───────── perguntas ───────── */
  const qs = $$('#faqs .q');
  qs.forEach((q) => {
    const b = $('button', q), a = $('.a', q);
    b.addEventListener('click', () => {
      const open = !q.classList.contains('open');
      qs.forEach((o) => { o.classList.remove('open'); $('button', o).setAttribute('aria-expanded', 'false'); $('.a', o).hidden = true; });
      if (open) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); a.hidden = false; }
    });
  });

  /* ───────── contato: dados + ficha ───────── */
  const digits = (s) => String(s || '').replace(/\D/g, '');
  const fmtWa = (d) => d.length >= 12 ? '(' + d.slice(2, 4) + ') ' + d.slice(4, d.length - 4) + '-' + d.slice(-4) : d;
  const setFact = (key, html) => { const el = $('[data-fact="' + key + '"]'); if (el) el.innerHTML = html; };
  if (CONTACT.email) setFact('email', '<a href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a>');
  if (CONTACT.phone) setFact('phone', '<a href="tel:+55' + digits(CONTACT.phone) + '">' + CONTACT.phone + '</a>');
  if (CONTACT.whatsapp) setFact('whatsapp', '<a href="https://wa.me/' + digits(CONTACT.whatsapp) + '" rel="noopener" target="_blank">' + fmtWa(digits(CONTACT.whatsapp)) + '</a>');
  if (CONTACT.address) setFact('address', CONTACT.address);
  if (CONTACT.hours) setFact('hours', 'Segunda a sexta, ' + CONTACT.hours);

  const form = $('#form'), ok = $('#ok'), received = $('#received');
  const fields = { nome: $('#c-nome'), email: $('#c-mail') };
  const setErr = (input, msg) => {
    const e = $('#' + input.getAttribute('aria-describedby'));
    e.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  Object.values(fields).forEach((inp) => inp.addEventListener('input', () => { if (inp.getAttribute('aria-invalid') === 'true') setErr(inp, ''); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(form).entries());
    let bad = null;
    if (!String(v.nome || '').trim()) { setErr(fields.nome, 'Escreva o seu nome para a gente saber com quem falar.'); bad = bad || fields.nome; } else setErr(fields.nome, '');
    const mail = String(v.email || '').trim();
    if (!mail) { setErr(fields.email, 'Precisamos de um e-mail para mandar a proposta.'); bad = bad || fields.email; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { setErr(fields.email, 'Esse e-mail parece incompleto. Confira o @ e o domínio.'); bad = bad || fields.email; }
    else setErr(fields.email, '');
    if (bad) { bad.focus(); return; }

    const lines = [
      'Ficha de solicitação · Lupa Digital Clipping',
      'Nome: ' + v.nome,
      v.empresa ? 'Empresa: ' + v.empresa : '',
      'E-mail: ' + v.email,
      v.telefone ? 'Telefone: ' + v.telefone : '',
      v.marcas ? 'Marcas a monitorar: ' + v.marcas : '',
      v.mensagem ? 'Mensagem: ' + v.mensagem : ''
    ].filter(Boolean).join('\n');

    let url = '';
    if (v.via === 'whatsapp' && CONTACT.whatsapp) url = 'https://wa.me/' + digits(CONTACT.whatsapp) + '?text=' + encodeURIComponent(lines);
    else if (v.via === 'email' && CONTACT.email) url = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Pedido de proposta · ' + (v.empresa || v.nome)) + '&body=' + encodeURIComponent(lines);
    else if (CONTACT.whatsapp) url = 'https://wa.me/' + digits(CONTACT.whatsapp) + '?text=' + encodeURIComponent(lines);
    else if (CONTACT.email) url = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Pedido de proposta') + '&body=' + encodeURIComponent(lines);

    ok.hidden = false;
    if (!url) {
      ok.textContent = 'O canal de envio ainda não está configurado nesta página. Copie a sua ficha e fale com a Lupa pelos contatos ao lado.';
      return;
    }
    received.hidden = false;
    $('#ficha').textContent = 'Nº 155.241';
    sfx('stamp');
    const via = url.startsWith('mailto:') ? 'e-mail' : 'WhatsApp';
    ok.innerHTML = 'Ficha pronta. Abrimos o ' + via + ' com a mensagem preenchida; é só enviar. Se nada abriu, <a href="' + url.replace(/"/g, '&quot;') + '"' + (via === 'WhatsApp' ? ' target="_blank" rel="noopener"' : '') + '>toque aqui</a>.';
    if (via === 'WhatsApp') window.open(url, '_blank', 'noopener'); else window.location.href = url;
  });
})();

/* ficha no sistema: altura visível da coluna de páginas, para a rolagem parar na última página */
(() => {
  const thumb = document.querySelector('.win-thumb'), pages = thumb && thumb.querySelector('.pages');
  if (!pages) return;
  const set = () => pages.style.setProperty('--thumb-h', thumb.clientHeight + 'px');
  set();
  if ('ResizeObserver' in window) new ResizeObserver(set).observe(thumb); else window.addEventListener('resize', set);
})();

/* cobertura: a lupa segue o cursor sobre a foto; sem cursor, passeia sozinha */
(() => {
  const box = document.getElementById('press'), lens = document.getElementById('press-lens');
  if (!box || !lens) return;
  const img = box.querySelector('img');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  lens.style.backgroundImage = 'url("' + img.currentSrc + '")';
  img.addEventListener('load', () => { lens.style.backgroundImage = 'url("' + img.currentSrc + '")'; });
  let hovering = false, visible = false, raf = 0, t0 = 0;
  const place = (x, y) => {
    const w = box.clientWidth, h = box.clientHeight, z = parseFloat(getComputedStyle(lens).getPropertyValue('--z')) || 1.7;
    const r = lens.offsetWidth / 2;
    lens.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    lens.style.backgroundSize = (w * z) + 'px ' + (h * z) + 'px';
    lens.style.backgroundPosition = (r - x * z).toFixed(1) + 'px ' + (r - y * z).toFixed(1) + 'px';
  };
  // passeio automático pelas manchetes (proporções da foto)
  const path = [[0.30, 0.17], [0.62, 0.20], [0.48, 0.56], [0.86, 0.50], [0.20, 0.62], [0.30, 0.17]];
  const tour = (now) => {
    raf = 0;
    if (hovering || !visible) return;
    if (!t0) t0 = now;
    const seg = 2600, k = ((now - t0) % (seg * (path.length - 1))) / seg, i = Math.floor(k), f = k - i;
    const e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
    const a = path[i], b = path[i + 1];
    place((a[0] + (b[0] - a[0]) * e) * box.clientWidth, (a[1] + (b[1] - a[1]) * e) * box.clientHeight);
    raf = requestAnimationFrame(tour);
  };
  const startTour = () => {
    if (reduce.matches) { lens.classList.add('on'); place(0.48 * box.clientWidth, 0.56 * box.clientHeight); return; }
    lens.classList.add('on');
    if (!raf) raf = requestAnimationFrame(tour);
  };
  box.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    hovering = true; lens.classList.add('on');
    const r = box.getBoundingClientRect();
    place(e.clientX - r.left, e.clientY - r.top);
  });
  box.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'mouse') return; hovering = false; t0 = 0; startTour(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; if (visible) startTour(); })).observe(box);
  } else { visible = true; startTour(); }
})();

/* logo 3D: inclina seguindo o mouse; parado, balança devagar */
(() => {
  const box = document.getElementById('logo3d'), inner = document.getElementById('l3-in');
  if (!box || !inner || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const foot = box.closest('footer') || box;
  let idle = 0;
  foot.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = box.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
    const y = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
    box.classList.add('tilt');
    inner.style.setProperty('--ry', (Math.max(-1, Math.min(1, x)) * 28).toFixed(2) + 'deg');
    inner.style.setProperty('--rx', (Math.max(-1, Math.min(1, -y)) * 18 + 6).toFixed(2) + 'deg');
    clearTimeout(idle);
    idle = setTimeout(() => box.classList.remove('tilt'), 2200);
  });
})();

/* fundo de mesa: colagem de primeiras páginas e revistas pelas bordas de cada seção, em camadas que se movem com a rolagem */
(() => {
  const COVERS = ['a-tribuna', 'o-tempo', 'estado-de-minas', 'o-povo', 'a-tarde', 'diario-dos-campos', 'diario-de-noticias', 'expresso', 'diario-do-minho', 'sol', 'jornal-do-algarve', 'o-mirante', 'correio-do-minho', 'acoriano-oriental', 'aurora-do-lima', 'mp', 'diario-dos-acores', 'campeao', 'novo-jornal', 'o-setubalense'];
  window.LUPA_COVERS = COVERS;
  const mags = [['Abril', 'Moda'], ['Inverno', 'Estilo'], ['Maio', 'Negócios'], ['Especial', 'Luxo'], ['Março', 'Beleza'], ['Edição 214', 'Casa']];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // gerador determinístico: a colagem é sempre igual entre visitas
  const rng = (seed) => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  let coverIdx = 0;
  const layers = [];
  document.querySelectorAll('[data-desk]').forEach((sec, si) => {
    const r = rng(si * 977 + 13);
    const desk = document.createElement('div');
    desk.className = 'bgdesk ' + sec.dataset.desk;
    desk.setAttribute('aria-hidden', 'true');
    desk.style.setProperty('--veil', getComputedStyle(sec).backgroundColor);
    const n = 10;
    for (let k = 0; k < n; k++) {
      const side = k % 2 === 0 ? 'left' : 'right';
      const isMag = k % 3 === 2;
      const el = document.createElement('div');
      if (isMag) {
        const m = mags[(si * 3 + k) % mags.length];
        el.className = 'bgp bg-mag';
        el.innerHTML = '<b>' + m[0] + '</b><strong>' + m[1] + '</strong><i></i><u></u>';
      } else {
        el.className = 'bgp bg-cover';
        el.innerHTML = '<img src="assets/img/capas/' + COVERS[coverIdx++ % COVERS.length] + '.jpg" alt="" loading="lazy" decoding="async">';
      }
      const w = Math.round(190 + r() * 150);
      el.style.width = w + 'px';
      el.style[side] = (-9 + r() * 22).toFixed(1) + '%';
      el.style.top = (-12 + (k / n) * 100 + r() * 8).toFixed(1) + '%';
      el.style.rotate = (-16 + r() * 32).toFixed(1) + 'deg';
      el.style.zIndex = String(Math.floor(r() * 5));
      el.dataset.depth = (0.04 + r() * 0.12).toFixed(3);
      desk.appendChild(el);
    }
    sec.prepend(desk);
    layers.push({ sec, items: Array.from(desk.children) });
  });
  if (reduce) return;
  // profundidade: cada papel desliza num ritmo próprio enquanto a seção passa pela tela
  let raf = 0;
  const paint = () => {
    raf = 0;
    const vh = window.innerHeight;
    layers.forEach(({ sec, items }) => {
      const b = sec.getBoundingClientRect();
      if (b.bottom < -200 || b.top > vh + 200) return;
      const mid = (b.top + b.height / 2) - vh / 2;
      items.forEach((el) => { el.style.translate = '0 ' + (mid * -el.dataset.depth).toFixed(1) + 'px'; });
    });
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(paint); };
  document.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', req);
  paint();
})();

/* mural de capas: parede inclinada que rola; de tempos em tempos uma capa "é encontrada" */
(() => {
  const grid = document.getElementById('mural');
  if (!grid) return;
  const C = window.LUPA_COVERS || [];
  const cols = 8, reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (let c = 0; c < cols; c++) {
    const col = document.createElement('div');
    col.className = 'mcol' + (c % 2 ? ' up' : '');
    col.style.setProperty('--dur', (38 + (c * 7) % 23) + 's');
    const list = C.slice(c * 3 % C.length).concat(C.slice(0, c * 3 % C.length)).slice(0, 7);
    const html = list.map((n) => '<figure class="mcard"><img src="assets/img/capas/' + n + '.jpg" alt="" loading="lazy" decoding="async"></figure>').join('');
    col.innerHTML = '<div class="mtrack">' + html + html + '</div>';
    grid.appendChild(col);
  }
  if (reduce) return;
  const sec = grid.closest('.mural');
  let visible = false;
  new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; sec.classList.toggle('run', visible); })).observe(sec);
  const cards = Array.from(grid.querySelectorAll('.mcard'));
  setInterval(() => {
    if (!visible || document.hidden) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const pool = cards.filter((el) => {
      const b = el.getBoundingClientRect();
      return b.left > vw * 0.08 && b.right < vw * 0.92 && b.top > 0 && b.bottom < vh && !(b.left > vw * 0.25 && b.right < vw * 0.75);
    });
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return;
    pick.classList.add('found');
    setTimeout(() => pick.classList.remove('found'), 2200);
  }, 1300);
})();

/* hero: uma caneta escreve o título e o texto da ficha, linha por linha */
(() => {
  const card = document.querySelector('.icard'), pen = document.getElementById('hero-pen');
  if (!card || !pen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = [card.querySelector('.h1'), card.querySelector('.lead')].filter(Boolean);
  card.classList.add('pen');
  targets.forEach((t) => { t.style.clipPath = 'inset(0 100% 100% 0)'; });
  const frame = () => new Promise((r) => requestAnimationFrame(r));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // linhas reais do texto (uma caixa por linha), relativas ao próprio elemento
  const linesOf = (el) => {
    const range = document.createRange(); range.selectNodeContents(el);
    const base = el.getBoundingClientRect(), rows = [];
    Array.from(range.getClientRects()).forEach((r) => {
      if (r.width < 2) return;
      const top = r.top - base.top, bottom = r.bottom - base.top;
      const row = rows.find((x) => Math.abs(x.top - top) < r.height * 0.5);
      if (row) { row.left = Math.min(row.left, r.left - base.left); row.right = Math.max(row.right, r.right - base.left); row.bottom = Math.max(row.bottom, bottom); }
      else rows.push({ top, bottom, left: r.left - base.left, right: r.right - base.left });
    });
    return rows.sort((a, b) => a.top - b.top);
  };
  let px = 0, py = 0;
  const place = (x, y, lift) => {
    px = x; py = y;
    pen.style.transform = 'translate(' + (x - 6).toFixed(1) + 'px,' + (y - 16 - lift).toFixed(1) + 'px) rotate(' + (-52 - lift * 0.8).toFixed(1) + 'deg)';
  };
  const tween = async (ms, fn) => {
    const t0 = performance.now();
    for (;;) { const k = Math.min(1, (performance.now() - t0) / ms); fn(k); if (k >= 1) return; await frame(); }
  };
  const moveTo = (x, y, ms) => { const sx = px, sy = py; return tween(ms, (k) => { const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; place(sx + (x - sx) * e, sy + (y - sy) * e, Math.sin(Math.PI * k) * 14); }); };
  const clipFor = (el, rows, i, x) => {
    const w = el.offsetWidth, h = el.offsetHeight, r = rows[i];
    const lb = rows[i + 1] ? Math.min(r.bottom + 6, rows[i + 1].top + 2) : r.bottom + 6;
    // linhas anteriores inteiras + a linha atual até a ponta da caneta
    el.style.clipPath = 'polygon(0 0,' + w + 'px 0,' + w + 'px ' + r.top + 'px,' + x + 'px ' + r.top + 'px,' + x + 'px ' + lb + 'px,0 ' + lb + 'px)';
    if (i === rows.length - 1 && x >= r.right) el.style.clipPath = 'none';
    void h;
  };
  const run = async () => {
    await sleep(1150);
    const cb = card.getBoundingClientRect();
    const h1b = targets[0].getBoundingClientRect();
    place(h1b.right - cb.left + 40, h1b.top - cb.top - 30, 12);
    card.classList.add('writing');
    for (const el of targets) {
      const rows = linesOf(el), eb = el.getBoundingClientRect();
      const ox = eb.left - cb.left, oy = eb.top - cb.top;
      const speed = el.classList.contains('h1') ? 1.25 : 0.42; // ms por px
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i], base = oy + r.bottom - (r.bottom - r.top) * 0.28;
        await moveTo(ox + r.left, base, i === 0 && el === targets[0] ? 420 : 300);
        await tween(Math.max(260, (r.right - r.left) * speed), (k) => {
          const x = r.left + (r.right - r.left) * k;
          clipFor(el, rows, i, x);
          place(ox + x, base + Math.sin(x * 0.09) * 2.2, 0);
        });
      }
      el.style.clipPath = 'none';
    }
    await moveTo(px + 60, py + 40, 500);
    card.classList.remove('writing');
    card.classList.add('written');
  };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(run);
})();

/* redes: cada plataforma mostra seus próprios posts; troca com recolher + distribuir em leque */
(() => {
  const stage = document.querySelector('.soc-stage'), nets = document.querySelector('.soc-nets');
  if (!stage || !nets) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const M = (t) => t.replace(/\[(.+?)\]/g, '<mark>$1</mark>');
  const scene = (k) => ({
    bottle: '<div class="ph sc sc-bottle" role="img" aria-label="Frasco Sua Marca"><span class="sc-sun"></span><span class="bt"><span class="bt-pump"></span><span class="bt-neck"></span><span class="bt-body"><span class="lab"><b>SUA</b><b>MARCA</b><i>creme para cachos</i></span></span></span><span class="sc-leaf l1"></span><span class="sc-leaf l2"></span></div>',
    unbox: '<div class="ph sc sc-unbox" role="img" aria-label="Caixa Sua Marca sendo aberta"><span class="bx"><span class="bx-lid"></span><span class="bx-front"><b>SUA MARCA</b><i>edição limitada</i></span><span class="bx-item"></span></span><span class="sc-over">Testando a<br>novidade</span><span class="sc-stars"></span></div>',
    serum: '<div class="ph sc sc-serum" role="img" aria-label="Sérum e caixa Sua Marca"><span class="sr-box"><b>SUA<br>MARCA</b><i>vitamina C</i></span><span class="srm"><span class="sr-bulb"></span><span class="sr-cap"></span><span class="sr-glass"><span class="sr-lab">SUA MARCA</span></span></span><span class="sc-over sc-low">VAMOS FAZER <em>SKINCARE</em></span></div>',
    bag: '<div class="ph sc sc-bag" role="img" aria-label="Sacola de compras Sua Marca"><span class="bg-h"></span><span class="bg-b"><b>SUA MARCA</b><i>São Paulo</i></span><span class="bg-tissue"></span></div>'
  })[k];
  const acts = (a, b, c) => '<div class="acts" aria-hidden="true"><span class="ic-like">' + a + '</span><span class="ic-com">' + b + '</span><span class="sv ic-share">' + (c || '') + '</span></div>';
  const head = (av, who, meta, net) => '<header><span class="av">' + av + '</span><span class="who"><b>' + who + '</b><i>' + meta + '</i></span><span class="net lbl">' + net + '</span></header>';
  const T = {
    ig: (p) => head(p.av, p.who, 'Instagram · ' + p.t, p.net || 'Instagram') + scene(p.sc) + acts(p.l, p.c) + '<p class="cap">' + M(p.txt) + '</p>',
    tt: (p) => '<div class="tt-v">' + scene(p.sc) + '<div class="tt-rail" aria-hidden="true"><span class="av">' + p.av + '</span><span class="ic-like">' + p.l + '</span><span class="ic-com">' + p.c + '</span><span class="ic-share">' + p.s + '</span></div><div class="tt-cap"><b>' + p.who + '</b><p>' + M(p.txt) + '</p><i>♪ som original · ' + p.who + '</i></div></div>',
    yt: (p) => '<div class="yt-th">' + scene(p.sc) + '<span class="yt-play" aria-hidden="true"></span><span class="yt-dur">' + p.d + '</span><span class="yt-bar"><i style="width:' + p.pr + '%"></i></span></div><div class="yt-meta"><span class="av">' + p.av + '</span><span><b>' + M(p.txt) + '</b><i>' + p.who + ' · ' + p.v + ' visualizações · ' + p.t + '</i></span></div>',
    tx: (p) => head(p.av, p.who, p.meta, p.net) + '<p class="fb-txt">' + M(p.txt) + '</p>' + (p.sc ? '<div class="tx-media">' + scene(p.sc) + '</div>' : '') + (p.link ? '<div class="fb-link"><span class="fl-img"></span><span class="fl-t"><i>' + p.link[0] + '</i><b>' + M(p.link[1]) + '</b></span></div>' : '') + acts(p.l, p.c, p.s)
  };
  const D = {
    instagram: ['Instagram', 'ig', [
      { av: 'S', who: '@perfil.criadora', t: '1 d', sc: 'bottle', l: 4, c: 2, txt: 'Conhecer nosso cabelo é essencial para poder cuidar dele. Obrigada, [@suamarca]!' },
      { av: 'L', who: '@lu.rotina', t: '3 h', sc: 'serum', l: 212, c: 18, txt: 'Minha dupla da manhã chegou: [Sua Marca] + protetor. Pele outra.' },
      { av: 'B', who: '@bia.compras', t: '6 h', sc: 'bag', l: 87, c: 9, txt: 'Fui na loja nova da [Sua Marca] nos Jardins e não resisti 🛍', net: 'Stories' },
      { av: 'R', who: '@rafa.testa', t: '2 d', sc: 'unbox', l: 1240, c: 96, txt: 'Unboxing da edição limitada [#suamarca]. Vale cada centavo?', net: 'Reels' }]],
    tiktok: ['TikTok', 'tt', [
      { av: 'D', who: '@perfil.cachos', sc: 'unbox', l: '33,1 mil', c: 412, s: '2.080', txt: 'Testando a novidade da [#suamarca] sem roteiro 👀 #fitagem' },
      { av: 'K', who: '@ka.beleza', sc: 'serum', l: '8.420', c: 233, s: 610, txt: 'POV: você descobre o sérum da [Sua Marca] #skincare' },
      { av: 'J', who: '@ju.achados', sc: 'bag', l: '120 mil', c: '1.9 mil', s: '14 mil', txt: 'Achadinhos da semana: tudo da [@suamarca] 🔥' },
      { av: 'P', who: '@pri.cabelo', sc: 'bottle', l: '5.230', c: 188, s: 402, txt: 'Antes e depois em 7 dias com [Sua Marca] #cachos' }]],
    facebook: ['Facebook', 'tx', [
      { av: 'M', who: 'Marina C.', meta: 'Facebook · 2 h · Público', net: 'Facebook', l: 128, c: '41 comentários', s: '17 compartilhamentos', txt: 'Passei a semana testando a nova linha da [Sua Marca] e preciso contar: o resultado apareceu já no terceiro dia. Alguém mais usando?', link: ['terra.com.br', 'Os lançamentos de beleza mais comentados do mês'] },
      { av: 'G', who: 'Grupo Beleza Real SP', meta: 'Grupo · 5 h', net: 'Grupo', l: 342, c: '96 comentários', s: '', txt: 'Enquete da semana: qual produto da [Sua Marca] vocês mais usam? Comenta aqui 👇', sc: 'bottle' },
      { av: 'C', who: 'Carla Mendes', meta: 'Facebook · 1 d · Avaliação', net: 'Avaliação', l: 54, c: '8 comentários', s: '', txt: '★★★★★ Atendimento impecável na loja da [Sua Marca]. Recomendo muito!' },
      { av: 'N', who: 'Notícias da Moda', meta: 'Página · 3 h', net: 'Página', l: '2,4 mil', c: '310 comentários', s: '540 compartilhamentos', txt: '[Sua Marca] anuncia coleção de inverno com estreia na semana de moda.', link: ['revista.com.br', 'Coleção de inverno chega às lojas em maio'] }]],
    x: ['X', 'tx', [
      { av: 'T', who: '@thi_comenta', meta: 'X · 14 min', net: 'Post', l: '1.204', c: 88, s: 312, txt: 'a campanha nova da [Sua Marca] tá em todo lugar e sinceramente? merecido' },
      { av: 'V', who: '@vale_economia', meta: 'X · 2 h', net: 'Post', l: 640, c: 45, s: 190, txt: '[Sua Marca] amplia presença no varejo e abre 12 lojas no semestre. Fio 🧵', link: ['exame.com', 'Varejo de beleza cresce no semestre'] },
      { av: 'L', who: '@lari_reclama', meta: 'X · 5 h', net: 'Post', l: 98, c: 31, s: 12, txt: 'alguém mais esperando o restock da [@suamarca]? esgotou em 1 dia' },
      { av: 'F', who: '@fashion_br', meta: 'X · 1 d', net: 'Post', l: '3.880', c: 201, s: '1.022', txt: 'Desfile da [Sua Marca] fechou a temporada. As fotos 👇', sc: 'bag' }]],
    youtube: ['YouTube', 'yt', [
      { av: 'R', who: 'Resenha Sincera', sc: 'serum', d: '12:48', pr: 62, v: '84 mil', t: 'há 3 dias', txt: 'Testei o sérum da [Sua Marca] por 30 dias' },
      { av: 'U', who: 'Unbox Brasil', sc: 'unbox', d: '8:05', pr: 30, v: '210 mil', t: 'há 1 semana', txt: 'UNBOXING: edição limitada [Sua Marca] vale a pena?' },
      { av: 'C', who: 'Cachos & Cia', sc: 'bottle', d: '15:21', pr: 80, v: '39 mil', t: 'há 2 dias', txt: 'Finalização completa com [Sua Marca], passo a passo' },
      { av: 'M', who: 'Moda em Pauta', sc: 'bag', d: '22:10', pr: 18, v: '12 mil', t: 'há 5 h', txt: 'Tudo que comprei na loja nova da [Sua Marca]' }]],
    threads: ['Threads', 'tx', [
      { av: 'A', who: 'ana.escreve', meta: 'Threads · 40 min', net: 'Threads', l: 312, c: 27, s: 9, txt: 'opinião impopular: o creme da [Sua Marca] é o melhor custo-benefício do mercado' },
      { av: 'B', who: 'bru.design', meta: 'Threads · 3 h', net: 'Threads', l: 88, c: 12, s: 4, txt: 'a embalagem nova da [Sua Marca] é uma aula de design', sc: 'serum' },
      { av: 'E', who: 'edu.marketing', meta: 'Threads · 6 h', net: 'Threads', l: 156, c: 31, s: 11, txt: 'estudo de caso rápido: como a [Sua Marca] virou assunto essa semana' },
      { av: 'I', who: 'isa.diario', meta: 'Threads · 1 d', net: 'Threads', l: 43, c: 6, s: 1, txt: 'comprei, testei, aprovei. [Sua Marca] ✔︎' }]],
    linkedin: ['LinkedIn', 'tx', [
      { av: 'P', who: 'Paula Rezende', meta: 'Diretora de Marketing · 1 d', net: 'LinkedIn', l: 486, c: '52 comentários', s: '18 compartilhamentos', txt: 'Orgulho do time: a campanha da [Sua Marca] gerou mais de 1.200 menções espontâneas na imprensa este mês.', link: ['valor.globo.com', 'Marcas de beleza apostam em lojas-conceito'] },
      { av: 'H', who: 'Henrique Lopes', meta: 'Head de Varejo · 3 d', net: 'LinkedIn', l: 220, c: '19 comentários', s: '', txt: 'Abrimos a 40ª loja da [Sua Marca]. Obrigado a cada parceiro.', sc: 'bag' },
      { av: 'R', who: 'RH · Sua Marca', meta: 'Página · 2 d', net: 'Vaga', l: 130, c: '24 comentários', s: '', txt: '[Sua Marca] está contratando: analista de comunicação em São Paulo.' },
      { av: 'T', who: 'Tatiane Prado', meta: 'Consultora de PR · 5 h', net: 'LinkedIn', l: 98, c: '11 comentários', s: '', txt: 'Bom exemplo de gestão de crise: a resposta da [Sua Marca] foi rápida e transparente.' }]]
  };
  // abas
  const chips = Array.from(nets.querySelectorAll('li'));
  const keyOf = (li) => li.textContent.trim().toLowerCase().replace(/\s+/g, '');
  chips.forEach((li) => {
    const k = keyOf(li);
    if (!D[k]) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'net-tab'; b.dataset.net = k; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = li.innerHTML; li.innerHTML = ''; li.appendChild(b);
  });
  const status = document.createElement('p'); status.className = 'sr'; status.setAttribute('aria-live', 'polite'); stage.after(status);
  const render = (k) => {
    const [name, tpl, posts] = D[k];
    return posts.map((p, i) => '<article class="post slot' + (i + 1) + ' k-' + tpl + ' n-' + k + '" style="--k:' + i + '">' + T[tpl](p) + '</article>').join('');
  };
  // palco acompanha a altura do leque (no celular é carrossel e não precisa)
  const fit = () => {
    if (window.innerWidth <= 980) { stage.style.height = ''; return; }
    let mx = 0;
    stage.querySelectorAll('.post').forEach((el) => { mx = Math.max(mx, el.offsetTop + el.offsetHeight); });
    stage.style.height = (mx + 60) + 'px';
  };
  window.addEventListener('resize', fit);
  stage.addEventListener('load', fit, true);
  let cur = null, busy = false;
  const show = (k, first) => {
    if (k === cur || busy) return;
    nets.querySelectorAll('.net-tab').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.net === k)));
    status.textContent = 'Mostrando menções no ' + D[k][0];
    const put = () => {
      stage.innerHTML = render(k);
      stage.dataset.net = k;
      if (!first) stage.querySelectorAll('.post').forEach((el) => el.classList.add('deal-in'));
      cur = k; busy = false;
      fit();
    };
    if (first || reduce) { put(); return; }
    busy = true;
    stage.classList.remove('scan'); void stage.offsetWidth; stage.classList.add('scan');
    stage.querySelectorAll('.post').forEach((el) => el.classList.add('deal-out'));
    setTimeout(put, 520);
  };
  nets.addEventListener('click', (e) => { const b = e.target.closest('.net-tab'); if (b) show(b.dataset.net); });
  show('instagram', true);
})();
