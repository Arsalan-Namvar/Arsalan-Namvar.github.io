(() => {
  'use strict';

  const root = document.querySelector('.network');
  const stage = root.querySelector('.network-stage');
  const nodeLayer = root.querySelector('.network-nodes');
  const edgeLayer = root.querySelector('.network-edges');
  const motionButton = document.getElementById('motion-toggle');
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const compactLayout = matchMedia('(max-width: 700px)');
  const nodes = [
    { id: 'me', label: 'Arsalan', title: 'Arsalan Namvar', description: 'AI engineer, physics graduate, and Game Master. This is a map of my work and interests, not a diagram of a single project.', target: '#work', action: 'Explore my work', group: 'me', desktop: [49, 48], mobile: [50, 42] },
    { id: 'agents', label: 'Agent systems', description: 'At Rastaar I work on the parts that keep agents running: orchestration, streaming, durable execution, cost controls, and human review.', target: '#work', action: 'Read about my engineering work', group: 'agents', desktop: [29, 28], mobile: [50, 24] },
    { id: 'physics', label: 'Physics', description: 'I studied the physics of complex systems at the University of Padua. Network structure connects much of my earlier research, from brains to social dynamics.', target: '#research', action: 'Explore my research', group: 'physics', desktop: [70, 24], mobile: [84, 25] },
    { id: 'stories', label: 'Storytelling', description: 'I have worked as a professional Game Master and storyteller since 2019. Long campaigns are collaborative: people make choices, and the world has to respond.', target: '#aternalex', action: 'Meet Aternalex', group: 'stories', desktop: [28, 73], mobile: [16, 43] },
    { id: 'tools', label: 'Personal software', description: 'The other side of my programming: building the desktop, storage tools, and knowledge tools I want to use myself.', target: '#personal', action: 'Explore my personal projects', group: 'tools', desktop: [69, 68], mobile: [50, 76] },
    { id: 'gomaan', label: 'Gomaan', title: 'Gomaan Engine', description: 'Lead contributor and maintainer of the FastAPI execution service behind a multi-agent screenplay workflow. My work covers orchestration, persistence, streaming contracts, and runtime safeguards.', target: '#work', project: 0, action: 'Open Gomaan project notes', group: 'agents', desktop: [12, 10], mobile: [16, 7] },
    { id: 'decomaan', label: 'Decomaan', description: 'The backend and agent-runtime foundation for film pre-production: resumable runs, director approval gates, concurrent asset generation, and provider failover.', target: '#work', project: 1, action: 'Open Decomaan project notes', group: 'agents', desktop: [10, 32], mobile: [50, 7] },
    { id: 'music', label: 'Music assistant', description: 'An asynchronous Telegram assistant that develops rough musical ideas into prompts and lyrics, with isolated conversations and durable checkpoints.', target: '#work', project: 2, action: 'Open music assistant notes', group: 'agents', desktop: [12, 53], mobile: [84, 7] },
    { id: 'mavara', label: 'Mavara', description: 'AI-assisted tarot interpretation with structured draws, narrative workflows, and a developer console for inspecting agent execution.', target: '#work', project: 3, action: 'Open Mavara project notes', group: 'agents', desktop: [34, 8], mobile: [16, 24] },
    { id: 'cosmic', label: 'Cosmic web & brain', description: 'At Padua I compared network topologies extracted from cosmological simulations and brain imagery: shortest paths, diameter, modularity, and spectral entropy.', target: '#research', action: 'Read about the research', group: 'physics', desktop: [87, 10], mobile: [84, 53] },
    { id: 'aternalex', label: 'Aternalex', description: 'My fantasy setting, built through an atlas of cities, nations, beliefs, and people. The Opalescent Game is one of its stories.', target: '#aternalex', action: 'Read about Aternalex', group: 'stories', desktop: [12, 88], mobile: [16, 62] },
    { id: 'syncjetty', label: 'SyncJetty', description: 'A native Google Drive client for Arch Linux, written in Rust. Streamed files through FUSE, offline caching, and keyboard-first controls.', target: '#syncjetty', action: 'Read about SyncJetty', group: 'tools', desktop: [88, 47], mobile: [84, 63] },
    { id: 'eclipse', label: 'Eclipse', description: 'My personal Linux desktop, derived from Impasto and built with Hyprland and Quickshell. Configured around my everyday workflows.', target: '#eclipse', action: 'Read about Eclipse', group: 'tools', desktop: [88, 71], mobile: [84, 91] },
    { id: 'weighted', label: 'Weighted Graph', description: 'An Obsidian plugin that visualizes how often notes connect. Weighted edges and incremental indexing make the graph more informative.', target: '#weighted-graph', action: 'Read about Weighted Graph', group: 'tools', desktop: [73, 91], mobile: [16, 91] }
  ];
  const relationships = [
    ['me', 'agents'], ['me', 'physics'], ['me', 'stories'], ['me', 'tools'],
    ['agents', 'gomaan'], ['agents', 'decomaan'], ['agents', 'music'], ['agents', 'mavara'],
    ['physics', 'cosmic'], ['stories', 'aternalex'], ['tools', 'syncjetty'], ['tools', 'eclipse'], ['tools', 'weighted'],
    ['gomaan', 'stories'], ['physics', 'weighted'], ['stories', 'music']
  ];
  const byId = new Map(nodes.map(node => [node.id, node]));
  let selected = 'me';
  let preview = null;
  let paused = motionPreference.matches;
  let inView = false;
  let frame = null;
  let lastTime = 0;
  let elapsed = 0;
  let width = 0;
  let height = 0;
  let drag = null;
  let suppressClick = null;

  const edges = relationships.map(([source, target]) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.classList.toggle('cross-link', byId.get(source).group !== byId.get(target).group && source !== 'me');
    edgeLayer.append(line);
    return { source: byId.get(source), target: byId.get(target), line };
  });

  function highlight() {
    const active = preview || selected;
    const neighbours = new Set([active]);
    for (const edge of edges) {
      const connected = edge.source.id === active || edge.target.id === active;
      edge.line.classList.toggle('is-connected', connected);
      if (connected) {
        neighbours.add(edge.source.id);
        neighbours.add(edge.target.id);
      }
    }
    for (const node of nodes) {
      node.button.classList.toggle('is-selected', node.id === selected);
      node.button.classList.toggle('is-related', neighbours.has(node.id));
      node.button.setAttribute('aria-pressed', String(node.id === selected));
    }
  }

  function selectNode(node) {
    selected = node.id;
    preview = null;
    document.getElementById('node-title').textContent = node.title || node.label;
    document.getElementById('node-description').textContent = node.description;
    const link = document.getElementById('node-link');
    link.href = node.target;
    link.textContent = `${node.action} ↗`;
    highlight();
  }

  function render() {
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const moving = !paused && !motionPreference.matches && node.id !== 'me' && drag?.node !== node;
      const offsetX = moving ? Math.sin(elapsed * .45 + i * 1.7) * 4 : 0;
      const offsetY = moving ? Math.cos(elapsed * .35 + i * 1.3) * 5 : 0;
      node.x = Math.min(width - node.halfWidth, Math.max(node.halfWidth, node.baseX + offsetX));
      node.y = Math.min(height - 35, Math.max(35, node.baseY + offsetY));
      node.button.style.transform = `translate(${node.x}px, ${node.y}px) translate(-50%, -50%)`;
    }
    for (const edge of edges) {
      edge.line.setAttribute('x1', edge.source.x);
      edge.line.setAttribute('y1', edge.source.y);
      edge.line.setAttribute('x2', edge.target.x);
      edge.line.setAttribute('y2', edge.target.y);
    }
  }

  function layout() {
    const bounds = stage.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    edgeLayer.setAttribute('viewBox', `0 0 ${width} ${height}`);
    for (const node of nodes) {
      const position = compactLayout.matches ? node.mobile : node.desktop;
      node.baseX = width * position[0] / 100;
      node.baseY = height * position[1] / 100;
      node.halfWidth = node.button.offsetWidth / 2 + 3;
    }
    render();
  }

  function tick(time) {
    elapsed += lastTime ? Math.min((time - lastTime) / 1000, .05) : 0;
    lastTime = time;
    render();
    frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastTime = 0;
    motionButton.disabled = motionPreference.matches;
    motionButton.textContent = motionPreference.matches ? 'Reduced motion' : paused ? 'Resume motion' : 'Pause motion';
    motionButton.setAttribute('aria-pressed', String(paused || motionPreference.matches));
    root.dataset.motion = paused || motionPreference.matches ? 'paused' : 'running';
    if (!paused && !motionPreference.matches && inView && !document.hidden) frame = requestAnimationFrame(tick);
  }

  for (const node of nodes) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `network-node node-${node.group}`;
    button.dataset.node = node.id;
    button.textContent = node.label;
    button.setAttribute('aria-label', `Explore ${node.title || node.label}`);
    button.setAttribute('aria-controls', 'node-title node-description node-link');
    node.button = button;
    nodeLayer.append(button);

    button.addEventListener('pointerenter', () => { preview = node.id; highlight(); });
    button.addEventListener('pointerleave', () => { preview = null; highlight(); });
    button.addEventListener('click', event => {
      if (suppressClick === node.id) {
        suppressClick = null;
        event.preventDefault();
        return;
      }
      selectNode(node);
    });
    button.addEventListener('keydown', event => {
      const direction = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (direction) {
        event.preventDefault();
        const index = nodes.indexOf(node);
        nodes[(index + direction + nodes.length) % nodes.length].button.focus();
      } else if (event.key === 'Escape') {
        selectNode(nodes[0]);
        nodes[0].button.focus();
      }
    });
    button.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClick = null;
      drag = { node, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, baseX: node.x, baseY: node.y, moved: false };
      button.setPointerCapture(event.pointerId);
      button.classList.add('is-dragging');
    });
    button.addEventListener('pointermove', event => {
      if (!drag || drag.node !== node || drag.pointerId !== event.pointerId) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 6) return;
      drag.moved = true;
      node.baseX = Math.min(width - node.halfWidth, Math.max(node.halfWidth, drag.baseX + dx));
      node.baseY = Math.min(height - 35, Math.max(35, drag.baseY + dy));
      render();
    });
    const endDrag = event => {
      if (!drag || drag.node !== node || drag.pointerId !== event.pointerId) return;
      if (drag.moved) suppressClick = node.id;
      drag = null;
      button.classList.remove('is-dragging');
      if (button.hasPointerCapture(event.pointerId)) button.releasePointerCapture(event.pointerId);
    };
    button.addEventListener('pointerup', endDrag);
    button.addEventListener('pointercancel', endDrag);
    button.addEventListener('lostpointercapture', endDrag);
  }

  document.getElementById('node-link').addEventListener('click', event => {
    const node = byId.get(selected);
    if (node.project !== undefined) {
      event.preventDefault();
      const project = document.querySelectorAll('.project')[node.project];
      project.open = true;
      project.scrollIntoView({ behavior: motionPreference.matches ? 'instant' : 'smooth', block: 'start' });
      project.querySelector('summary').focus({ preventScroll: true });
    }
  });
  motionButton.addEventListener('click', () => { paused = !paused; updateMotion(); });
  document.getElementById('network-reset').addEventListener('click', () => {
    elapsed = 0;
    selectNode(nodes[0]);
    layout();
  });
  motionPreference.addEventListener('change', () => { paused = motionPreference.matches; updateMotion(); render(); });
  document.addEventListener('visibilitychange', updateMotion);
  new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    updateMotion();
  }).observe(stage);
  root.hidden = false;
  new ResizeObserver(layout).observe(stage);
  selectNode(nodes[0]);
  layout();
  updateMotion();
})();
