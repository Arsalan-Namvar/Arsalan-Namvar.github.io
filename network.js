(() => {
  'use strict';
  const surface = document.getElementById('network');
  const world = document.getElementById('world');
  const canvas = document.getElementById('connections');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 700px)');
  const motion = document.getElementById('motion');
  const data = [
    ['me', 'Arsalan Namvar', 'AI engineer · Physicist · Storyteller', 0, 0, 'identity', [
      'I build agent systems at Rastaar. Before that, I studied the physics of complex systems at the University of Padua.',
      'Networks run through my work: agents that collaborate, patterns shared by brains and the cosmic web, and the people and places of Aternalex.'
    ]],
    ['engineering', 'Engineering', 'Agents that can finish what they start', -620, -280, 'branch', [
      'At Rastaar, I work on orchestration, streaming, durable execution, and human review. Since February 2026.',
      'Most of my work happens where a convincing demo becomes a dependable system: cancellation, retries, model failures, budgets, and state that survives interruptions.'
    ]],
    ['physics', 'Physics', 'Structure across very different scales', 600, -330, 'branch', [
      'M.Sc. in Physics of Complex Systems, University of Padua, 2022–2025. My research compares networks extracted from cosmological simulations and brain imagery.',
      'Earlier: B.Sc. in Physics at Shiraz University, 2017–2021, followed by a first master’s year there before transferring to Padua.'
    ]],
    ['stories', 'Stories', 'Worlds made with other people', -590, 420, 'branch story', [
      'I’ve been a professional Game Master and storyteller since 2019. A long campaign depends on other people’s choices, resolving conflicts, and keeping a shared world coherent.',
      'Aternalex is the world I keep returning to.'
    ]],
    ['software', 'Personal software', 'Tools I want to use myself', 630, 400, 'branch', [
      'A Linux desktop, a native cloud-storage client, and a different way to see a knowledge graph. Small frustrations tend to become personal software projects.'
    ]],
    ['gomaan', 'Gomaan', 'A runtime for collaborative screenwriting', -1120, -450, '', [
      'Lead contributor and maintainer of the FastAPI execution service behind a LangGraph / DeepAgents screenplay workflow. Specialist agents share an execution graph with human-review gates and streamed results.',
      'My work includes cancellation-safe streams, transactional model turns, durable execution identity, cost accounting, structured outputs, and provider error handling.'
    ]],
    ['decomaan', 'Decomaan', 'Film pre-production, with the director in control', -1030, -40, '', [
      'I designed the backend foundation for AI-assisted film pre-production: resumable agent runs, signed approval gates, budget controls, and concurrent asset generation.',
      'Director review is part of execution itself. The runtime includes idempotent retries, durable artifacts, Redis leases, circuit breakers, trajectory logging, and generation-provider failover.'
    ]],
    ['music', 'Music assistant', 'From a rough idea to prompts and lyrics', -590, -700, '', [
      'I developed an asynchronous Telegram assistant for shaping musical ideas into production-ready prompts and lyrics.',
      'Isolated conversations, durable PostgreSQL checkpoints, concurrent requests, retries, and timeouts sit behind the LangChain / LangGraph workflow.'
    ]],
    ['mavara', 'Mavara', 'Card draws become narratives', -140, -610, '', [
      'An AI-assisted tarot project with structured draws and narrative workflows. Its backend separates card selection, execution, and committed reading results.',
      'A companion Next.js developer console inspects agent requests, run status, and structured responses without exposing backend credentials to the browser.'
    ]],
    ['cosmic', 'Cosmic web & brain', 'Different systems, shared topology', 1130, -480, '', [
      'For my comparative network research at Padua, I extracted topologies from ΛCDM simulations and brain / cerebellum imagery.',
      'I compared shortest paths, diameter, modularity, and spectral entropy: a common language for structure and connectivity across very different physical systems.'
    ]],
    ['quantum', 'Learning quantum mechanics', 'Neural networks meet potential wells', 610, -760, '', [
      'In 2021, I trained a convolutional neural network on synthetic two-dimensional potential wells to predict electron ground-state energies.'
    ]],
    ['social', 'Social dynamics', 'How opinions move through networks', 1120, -30, '', [
      'Agent-based models of social discourse, studied in 2020: polarization and cognitive-bias propagation on random and scale-free networks.'
    ]],
    ['protein', 'Protein configurations', 'A stochastic search for structure', 110, -940, '', [
      'In 2021, I explored hydrophobic / polar polymer folding with self-avoiding walks and minimum-energy searches.'
    ]],
    ['aternalex', 'Aternalex', 'An atlas that keeps becoming a story', -1060, 540, 'story', [
      'My own fantasy setting. Its atlas connects cities, nations, beliefs, and characters; the Opalescent Game is one of its stories.',
      'It is built for play: a world that has to stay coherent while the people inside it make unexpected choices.'
    ]],
    ['syncjetty', 'SyncJetty', 'Google Drive, native to my desktop', 1130, 290, '', [
      'A native Google Drive client for Arch Linux, written in Rust. Streamed files through FUSE, offline caching, and keyboard-first controls.'
    ], ['https://github.com/Arsalan-Namvar/syncjetty', 'Explore the source ↗']],
    ['eclipse', 'Eclipse', 'A desktop organised around my habits', 1030, 700, '', [
      'My personal Linux desktop, derived from Impasto and built with Hyprland and Quickshell. Configured around the way I actually work.'
    ], ['https://github.com/Arsalan-Namvar/eclipse', 'Explore the source ↗']],
    ['weighted', 'Weighted Graph', 'Connections have different strengths', 460, 840, '', [
      'An Obsidian plugin that gives frequently linked notes stronger visual connections. TypeScript, weighted edges, and incremental indexing.'
    ], ['https://github.com/Arsalan-Namvar/weighted-graph-plugin', 'Explore the source ↗']],
    ['contact', 'Let’s talk', 'AI systems, research, or a good campaign', -120, 650, 'branch', [
      'Based in Tehran. You can reach me by email, or find my public work on GitHub.'
    ], ['mailto:arsalan.na.bs@gmail.com', 'arsalan.na.bs@gmail.com ↗']]
  ];
  const links = [
    ['me', 'engineering'], ['me', 'physics'], ['me', 'stories'], ['me', 'software'], ['me', 'contact'],
    ['engineering', 'gomaan'], ['engineering', 'decomaan'], ['engineering', 'music'], ['engineering', 'mavara'],
    ['physics', 'cosmic'], ['physics', 'quantum'], ['physics', 'social'], ['physics', 'protein'],
    ['stories', 'aternalex'], ['software', 'syncjetty'], ['software', 'eclipse'], ['software', 'weighted'],
    ['stories', 'gomaan'], ['physics', 'weighted'], ['music', 'stories'], ['social', 'stories']
  ];
  const nodes = data.map(([id, title, subtitle, x, y, kind, paragraphs, external]) => ({
    id, title, subtitle, x, y, homeX: x, homeY: y, vx: 0, vy: 0, kind, paragraphs, external, width: 0, height: 0
  }));
  const byId = new Map(nodes.map(node => [node.id, node]));
  const edges = links.map(([a, b]) => ({ a: byId.get(a), b: byId.get(b), length: Math.hypot(byId.get(a).x - byId.get(b).x, byId.get(a).y - byId.get(b).y) }));
  const camera = { x: 0, y: 0, scale: 1, tx: 0, ty: 0, ts: 1 };
  let width = innerWidth, height = innerHeight;
  let active = byId.get('me'), hover = null, paused = reduced.matches;
  let cameraNode = active;
  let frame = null, last = 0, time = 0, autoCamera = true, suppressed = false;
  const pointers = new Map();
  let gesture = null;
  let opening = !reduced.matches && (!location.hash || location.hash === '#me');
  let openingStart = null;
  let openingElapsed = 0;
  const arrival = (delay, duration) => {
    if (!opening) return 1;
    const t = Math.max(0, Math.min(1, (openingElapsed - delay) / duration));
    return t * t * (3 - 2 * t);
  };
  function finishOpening() {
    if (!opening) return;
    opening = false;
    surface.classList.remove('opening');
    surface.style.removeProperty('--introduction');
    for (const node of nodes) node.element.style.removeProperty('--arrival');
    wake();
  }
  document.addEventListener('pointerdown', finishOpening, { capture: true });
  document.addEventListener('keydown', finishOpening, { capture: true });
  document.addEventListener('wheel', finishOpening, { capture: true, passive: true });
  document.addEventListener('focusin', finishOpening);
  const depthPointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const depthLayers = [.28, .55].map((depth, layer) => {
    const points = Array.from({ length: 60 }, (_, i) => ({
      x: (i % 10 - 4.5) * 410 + Math.sin(i * 127.1 + layer * 31) * 150,
      y: (Math.floor(i / 10) - 2.5) * 410 + Math.cos(i * 79.7 + layer * 17) * 150
    }));
    const segments = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y) < 510) segments.push([points[i], points[j]]);
      }
    }
    return { depth, points, segments };
  });

  function neighbours(node) {
    return edges.filter(e => e.a === node || e.b === node).map(e => e.a === node ? e.b : e.a);
  }
  function measure(node) {
    node.width = node.element.offsetWidth;
    node.height = node.element.offsetHeight;
  }
  function mark() {
    const related = new Set(neighbours(hover || active));
    world.classList.toggle('has-focus', active.element.classList.contains('open'));
    for (const node of nodes) node.element.classList.toggle('related', related.has(node));
    for (const link of document.querySelectorAll('nav a')) {
      if (link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function focusCamera(node) {
    cameraNode = node;
    camera.ts = Math.min(node.id === 'me' ? .82 : 1, (width - (mobile.matches ? 50 : 160)) / node.width, (height - 240) / node.height);
    camera.ts = Math.max(.2, camera.ts);
    camera.tx = -node.x;
    camera.ty = -node.y;
    autoCamera = true;
  }
  function openNode(node, moveFocus = false) {
    active = node;
    for (const other of nodes) {
      const open = other === node;
      other.element.classList.toggle('open', open);
      other.button.setAttribute('aria-expanded', String(open));
      other.content.hidden = !open;
      measure(other);
    }
    focusCamera(node);
    mark();
    document.getElementById('announcement').textContent = `${node.title} opened. ${neighbours(node).map(n => n.title).join(', ')} connected.`;
    if (moveFocus) node.button.focus({ preventScroll: true });
    wake();
  }
  for (const node of nodes) {
    const article = document.createElement('article');
    article.className = `node ${node.kind}`;
    article.id = node.id;
    article.dataset.node = node.id;
    const button = document.createElement('button');
    button.className = 'node-heading';
    button.type = 'button';
    button.setAttribute('aria-controls', `${node.id}-content`);
    const title = document.createElement(node.id === 'me' ? 'h1' : 'span');
    title.className = 'node-title';
    title.textContent = node.title;
    const subtitle = document.createElement('span');
    subtitle.className = 'node-subtitle';
    subtitle.textContent = node.subtitle;
    button.append(title, subtitle);
    const content = document.createElement('div');
    content.id = `${node.id}-content`;
    content.className = 'node-content';
    for (const text of node.paragraphs) {
      const p = document.createElement('p');
      p.textContent = text;
      content.append(p);
    }
    const outbound = node.id === 'contact' ? [node.external, ['https://github.com/Arsalan-Namvar', 'GitHub ↗'], ['https://www.linkedin.com/in/arsalannamvar/', 'LinkedIn ↗'], ['Arsalan_Namvar_CV_2026.pdf', 'Read my CV ↗']] : node.external ? [node.external] : [];
    for (const [url, label] of outbound) {
      const p = document.createElement('p'), a = document.createElement('a');
      a.href = url;
      a.textContent = label;
      p.append(a);
      content.append(p);
    }
    const related = document.createElement('div');
    related.className = 'connections';
    for (const next of neighbours(node)) {
      const a = document.createElement('a');
      a.href = `#${next.id}`;
      a.textContent = `${next.title} ↗`;
      related.append(a);
    }
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'close-node';
    close.textContent = 'Return to the whole network ↗';
    close.addEventListener('click', overview);
    content.append(related, close);
    article.append(button, content);
    world.append(article);
    Object.assign(node, { element: article, button, content });
    button.addEventListener('click', event => {
      if (suppressed) { event.preventDefault(); return; }
      if (active === node && node.element.classList.contains('open')) overview();
      else navigate(node.id);
    });
    button.addEventListener('pointerenter', () => { hover = node; mark(); wake(); });
    button.addEventListener('pointerleave', () => { hover = null; mark(); wake(); });
    button.addEventListener('focus', () => {
      if (gesture) return;
      if (node !== active || !autoCamera) { focusCamera(node); wake(); }
    });
    button.addEventListener('keydown', event => {
      const direction = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[event.key];
      if (!direction) return;
      event.preventDefault();
      let best = null, score = Infinity;
      for (const other of nodes) {
        if (other === node) continue;
        const dx = other.x - node.x, dy = other.y - node.y;
        const forward = dx * direction[0] + dy * direction[1];
        if (forward <= 0) continue;
        const value = Math.hypot(dx, dy) + Math.abs(dx * direction[1] - dy * direction[0]) * 2;
        if (value < score) { score = value; best = other; }
      }
      best?.button.focus({ preventScroll: true });
    });
  }
  function navigate(id, moveFocus = false) {
    if (!byId.has(id)) return;
    if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
    openNode(byId.get(id), moveFocus);
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !byId.has(link.hash.slice(1))) return;
    event.preventDefault();
    navigate(link.hash.slice(1), true);
  });
  function overview() {
    for (const node of nodes) {
      node.element.classList.remove('open');
      node.content.hidden = true;
      node.button.setAttribute('aria-expanded', 'false');
      measure(node);
    }
    mark();
    const left = Math.min(...nodes.map(n => n.x - n.width / 2)) - 80;
    const right = Math.max(...nodes.map(n => n.x + n.width / 2)) + 80;
    const top = Math.min(...nodes.map(n => n.y - n.height / 2)) - 60;
    const bottom = Math.max(...nodes.map(n => n.y + n.height / 2)) + 60;
    camera.ts = Math.min((width - 70) / (right - left), (height - 230) / (bottom - top), 1);
    camera.tx = -(left + right) / 2;
    camera.ty = -(top + bottom) / 2;
    autoCamera = false;
    document.getElementById('overview').focus({ preventScroll: true });
    wake();
  }
  function resize() {
    width = innerWidth; height = innerHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = width * ratio; canvas.height = height * ratio;
    canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    for (const node of nodes) measure(node);
    if (autoCamera) focusCamera(active); else overview();
    wake();
  }
  function zoom(factor, x = width / 2, y = height / 2) {
    const next = Math.max(.16, Math.min(1.65, camera.ts * factor));
    const px = x - width / 2, py = y - height / 2;
    camera.tx += px / next - px / camera.ts;
    camera.ty += py / next - py / camera.ts;
    camera.ts = next;
    autoCamera = false;
    wake();
  }
  surface.addEventListener('wheel', event => {
    event.preventDefault();
    zoom(Math.exp(-Math.max(-100, Math.min(100, event.deltaY)) * .002), event.clientX, event.clientY);
  }, { passive: false });
  function beginGesture() {
    const points = [...pointers.values()];
    if (points.length === 2) {
      gesture = { type: 'pinch', distance: Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y), x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 };
    }
  }
  surface.addEventListener('pointerdown', event => {
    if (event.button !== 0 || event.target.closest('a, .close-node')) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 2) { beginGesture(); return; }
    const article = event.target.closest('.node');
    const node = article ? byId.get(article.id) : null;
    gesture = { type: node ? 'node' : 'pan', node, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, moved: false };
    suppressed = false;
  });
  surface.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && !paused && !reduced.matches) {
      depthPointer.tx = (event.clientX / width - .5) * 24;
      depthPointer.ty = (event.clientY / height - .5) * 24;
      wake();
    }
    if (!pointers.has(event.pointerId) || !gesture) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (gesture.type === 'pinch') {
      const points = [...pointers.values()];
      if (points.length !== 2) return;
      const distance = Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
      const x = (points[0].x + points[1].x) / 2, y = (points[0].y + points[1].y) / 2;
      if (gesture.distance > 0) zoom(distance / gesture.distance, x, y);
      camera.tx += (x - gesture.x) / camera.ts;
      camera.ty += (y - gesture.y) / camera.ts;
      Object.assign(gesture, { distance, x, y });
      suppressed = true;
    } else {
      if (!gesture.moved && Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) < 6) return;
      gesture.moved = true;
      suppressed = true;
      surface.setPointerCapture(event.pointerId);
      const dx = (event.clientX - gesture.x) / camera.scale, dy = (event.clientY - gesture.y) / camera.scale;
      if (gesture.node) {
        gesture.node.x += dx; gesture.node.y += dy;
        gesture.node.vx = 0; gesture.node.vy = 0;
        gesture.node.element.classList.add('moving');
      } else { camera.tx += dx; camera.ty += dy; }
      gesture.x = event.clientX; gesture.y = event.clientY;
    }
    autoCamera = false;
    surface.classList.add('dragging');
    wake();
  });
  surface.addEventListener('pointerleave', () => { depthPointer.tx = 0; depthPointer.ty = 0; wake(); });
  function endPointer(event) {
    pointers.delete(event.pointerId);
    if (gesture?.node) gesture.node.element.classList.remove('moving');
    if (surface.hasPointerCapture(event.pointerId)) surface.releasePointerCapture(event.pointerId);
    gesture = null;
    surface.classList.remove('dragging');
    if (pointers.size) { pointers.clear(); }
    setTimeout(() => { suppressed = false; }, 0);
    wake();
  }
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);
  function updateMotion() {
    if (paused || reduced.matches) finishOpening();
    if (paused || reduced.matches) depthPointer.tx = depthPointer.ty = 0;
    motion.disabled = reduced.matches;
    motion.textContent = reduced.matches ? 'Still' : paused ? 'Play' : 'Pause';
    motion.setAttribute('aria-pressed', String(paused));
    motion.setAttribute('aria-label', paused ? 'Resume network motion' : 'Pause network motion');
    wake();
  }
  motion.addEventListener('click', () => { paused = !paused; updateMotion(); });
  reduced.addEventListener('change', () => { paused = reduced.matches; updateMotion(); });
  document.getElementById('overview').addEventListener('click', overview);
  document.getElementById('zoom-in').addEventListener('click', () => zoom(1.25));
  document.getElementById('zoom-out').addEventListener('click', () => zoom(.8));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { overview(); }
    if (event.key === 'Home' && !event.target.closest('a')) { event.preventDefault(); navigate('me', true); }
  });
  window.addEventListener('popstate', () => openNode(byId.get(location.hash.slice(1)) || byId.get('me')));
  window.addEventListener('hashchange', () => openNode(byId.get(location.hash.slice(1)) || byId.get('me')));
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && frame !== null) { cancelAnimationFrame(frame); frame = null; }
    else wake();
  });

  function physics(dt) {
    let moving = false;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (gesture?.node === a) continue;
      const drift = paused || reduced.matches ? 0 : 13;
      let fx = (a.homeX + Math.sin(time * .24 + i * 1.8) * drift - a.x) * .0014;
      let fy = (a.homeY + Math.cos(time * .2 + i * 1.4) * drift - a.y) * .0014;
      for (const edge of edges) {
        const b = edge.a === a ? edge.b : edge.b === a ? edge.a : null;
        if (!b) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const distance = Math.hypot(dx, dy) || 1;
        const pull = (distance - edge.length) * .0007 / distance;
        fx += dx * pull;
        fy += dy * pull;
      }
      for (const b of nodes) {
        if (a === b) continue;
        const dx = a.x - b.x, dy = a.y - b.y;
        const overlapX = (a.width + b.width) / 2 + 95 - Math.abs(dx);
        const overlapY = (a.height + b.height) / 2 + 85 - Math.abs(dy);
        if (overlapX > 0 && overlapY > 0) {
          if (overlapX < overlapY) fx += Math.sign(dx || 1) * overlapX * .012;
          else fy += Math.sign(dy || 1) * overlapY * .012;
        }
      }
      a.vx = (a.vx + fx * dt) * Math.pow(.79, dt);
      a.vy = (a.vy + fy * dt) * Math.pow(.79, dt);
      if (Math.abs(a.vx) + Math.abs(a.vy) > .015) moving = true;
      a.x += a.vx * dt; a.y += a.vy * dt;
    }
    return moving;
  }
  function render(now) {
    if (opening) {
      if (openingStart === null) openingStart = now;
      openingElapsed = now - openingStart;
      if (openingElapsed >= 1900) finishOpening();
      else {
        surface.style.setProperty('--introduction', arrival(200, 650));
        for (const [index, node] of nodes.entries()) {
          const delay = node.id === 'me' ? 0 : node.kind.includes('branch') ? 350 + index * 55 : 1000 + index * 15;
          node.element.style.setProperty('--arrival', node.id === 'me' ? 1 : arrival(delay, 450));
        }
      }
    }
    const pointerEase = reduced.matches ? 1 : .1;
    depthPointer.x += (depthPointer.tx - depthPointer.x) * pointerEase;
    depthPointer.y += (depthPointer.ty - depthPointer.y) * pointerEase;
    frame = null;
    const dt = last ? Math.min((now - last) / 16.667, 2) : 1;
    last = now;
    time += dt / 60;
    const moving = physics(dt);
    if (autoCamera && !gesture) { camera.tx = -cameraNode.x; camera.ty = -cameraNode.y; }
    const ease = reduced.matches ? 1 : 1 - Math.pow(.83, dt);
    camera.x += (camera.tx - camera.x) * ease;
    camera.y += (camera.ty - camera.y) * ease;
    camera.scale += (camera.ts - camera.scale) * ease;
    const cameraMoving = Math.abs(camera.tx - camera.x) + Math.abs(camera.ty - camera.y) + Math.abs(camera.ts - camera.scale) * 100 > .05;
    const s = camera.scale;
    world.style.transform = `translate(${width / 2 + camera.x * s}px, ${height / 2 + camera.y * s}px) scale(${s})`;
    for (const node of nodes) node.element.style.transform = `translate(${node.x - node.width / 2}px, ${node.y - node.height / 2}px)`;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    for (const node of nodes) {
      const left = width / 2 + (camera.x + node.x - node.width / 2 - 10) * s;
      const top = height / 2 + (camera.y + node.y - node.height / 2 - 8) * s;
      const right = left + (node.width + 20) * s;
      const bottom = top + (node.height + 16) * s;
      ctx.moveTo(left, top);
      ctx.lineTo(left, bottom);
      ctx.lineTo(right, bottom);
      ctx.lineTo(right, top);
      ctx.closePath();
    }
    ctx.clip();
    for (const layer of depthLayers) {
      const scale = 1 + (s - 1) * layer.depth;
      ctx.save();
      ctx.translate(width / 2 + camera.x * s * layer.depth + depthPointer.x * (1 - layer.depth), height / 2 + camera.y * s * layer.depth + depthPointer.y * (1 - layer.depth));
      ctx.scale(scale, scale);
      ctx.globalAlpha = arrival(600, 1100);
      ctx.strokeStyle = layer.depth < .5 ? '#82958213' : '#82958220';
      ctx.lineWidth = .65 / scale;
      ctx.beginPath();
      for (const [a, b] of layer.segments) { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); }
      ctx.stroke();
      ctx.fillStyle = layer.depth < .5 ? '#a0b29c30' : '#a0b29c45';
      for (const point of layer.points) { ctx.beginPath(); ctx.arc(point.x, point.y, 1.3 / scale, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    ctx.save();
    ctx.translate(width / 2 + camera.x * s, height / 2 + camera.y * s);
    ctx.scale(s, s);
    const highlighted = hover || active;
    for (const [index, edge] of edges.entries()) {
      const { a, b } = edge;
      const dx = b.x - a.x, dy = b.y - a.y;
      const connected = a === highlighted || b === highlighted;
      ctx.lineWidth = (connected ? 1.2 : .65) / s;
      ctx.strokeStyle = connected ? '#c1a188aa' : '#71827244';
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      const progress = arrival(a.id === 'me' ? 100 + index * 65 : 850 + index * 12, 650);
      const u = 1 - progress;
      const c1x = a.x + dx * .45 - dy * .08, c1y = a.y + dy * .25;
      const c2x = b.x - dx * .4 - dy * .08, c2y = b.y - dy * .2;
      const endX = u * u * u * a.x + 3 * u * u * progress * c1x + 3 * u * progress * progress * c2x + progress * progress * progress * b.x;
      const endY = u * u * u * a.y + 3 * u * u * progress * c1y + 3 * u * progress * progress * c2y + progress * progress * progress * b.y;
      ctx.bezierCurveTo(a.x + (c1x - a.x) * progress, a.y + (c1y - a.y) * progress, u * u * a.x + 2 * u * progress * c1x + progress * progress * c2x, u * u * a.y + 2 * u * progress * c1y + progress * progress * c2y, endX, endY);
      ctx.stroke();
      if (!opening && !paused && !reduced.matches && connected) {
        const t = (time * .07 + index * .17) % 1, u = 1 - t;
        const x = u * u * u * a.x + 3 * u * u * t * (a.x + dx * .45 - dy * .08) + 3 * u * t * t * (b.x - dx * .4 - dy * .08) + t * t * t * b.x;
        const y = u * u * u * a.y + 3 * u * u * t * (a.y + dy * .25) + 3 * u * t * t * (b.y - dy * .2) + t * t * t * b.y;
        ctx.fillStyle = '#d7b79c';
        ctx.beginPath(); ctx.arc(x, y, 1.8 / s, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
    ctx.restore();
    const depthMoving = Math.abs(depthPointer.tx - depthPointer.x) + Math.abs(depthPointer.ty - depthPointer.y) > .05;
    if (opening || (!paused && !reduced.matches) || moving || cameraMoving || depthMoving || gesture) wake();
  }
  function wake() {
    if (frame === null && !document.hidden) frame = requestAnimationFrame(render);
  }
  openNode(byId.get(location.hash.slice(1)) || active);
  resize();
  camera.x = camera.tx; camera.y = camera.ty; camera.scale = camera.ts;
  if (opening) {
    surface.classList.add('opening');
    surface.style.setProperty('--introduction', 0);
    for (const node of nodes) node.element.style.setProperty('--arrival', node.id === 'me' ? 1 : 0);
  }
  updateMotion();
})();
