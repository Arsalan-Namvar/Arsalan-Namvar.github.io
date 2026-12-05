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
    ['me', 'Arsalan Namvar', 'AI engineer · Physics graduate · Storyteller', 0, 0, 'identity', [
      'I’m an AI engineer at Rastaar, working on multi-agent systems and backend services. I studied Physics of Complex Systems at the master’s level at the University of Padua.',
      'My research focused on network analysis. Outside engineering, I run tabletop role-playing campaigns and develop Aternalex, my fantasy setting.'
    ]],
    ['engineering', 'Engineering', 'AI agents and backend systems', -620, -280, 'branch', [
      'I’ve worked as an AI engineer at Rastaar since February 2026. I build systems that coordinate AI agents, save workflow state, stream results, and pause for human review.',
      'My work includes handling interrupted runs and model errors, tracking costs, and setting runtime limits.'
    ]],
    ['physics', 'Physics', 'Complex systems and network analysis', 600, -330, 'branch', [
      'I studied Physics of Complex Systems at the master’s level at the University of Padua from 2022 to 2025. My research compared networks extracted from cosmological simulations and brain imagery.',
      'I earned my B.Sc. in Physics at Shiraz University in 2021 and studied the first year of a physics master’s there before transferring to Padua.'
    ]],
    ['stories', 'Stories', 'Tabletop role-playing and worldbuilding', -590, 420, 'branch story', [
      'I’ve worked as a professional Game Master and storyteller since 2019, running long-term collaborative campaigns.',
      'My work includes narrative design, facilitating group decisions, and resolving conflicts during play. Aternalex is my own fantasy setting.'
    ]],
    ['software', 'Personal software', 'Linux tools and an Obsidian plugin', 630, 400, 'branch', [
      'My personal projects include SyncJetty, a Google Drive client for Arch Linux; Eclipse, an Impasto-based Linux desktop; and Weighted Graph, an Obsidian plugin that visualizes link frequency.'
    ]],
    ['gomaan', 'Gomaan', 'Multi-agent screenwriting backend', -1120, -450, '', [
      'I’m a lead contributor and maintainer of Gomaan Engine, the FastAPI service that runs Gomaan’s screenwriting agents. It uses LangGraph and DeepAgents to coordinate specialist agents, stream results, and pause for human review.',
      'My contributions include saving execution state, handling stream cancellation and model errors, tracking costs, and enforcing runtime limits.'
    ]],
    ['decomaan', 'Decomaan', 'AI-assisted film pre-production', -1030, -40, '', [
      'I’m a maintainer of Decomaan. I designed the backend foundation for its AI-assisted film pre-production workflows, including resumable agent runs, director approval steps, and budget controls.',
      'My work included parallel asset generation, retry handling, saved generation results, and switching providers when a generation service failed.'
    ]],
    ['music', 'Music Prompt Enhancer', 'Telegram assistant for prompts and lyrics', -590, -700, '', [
      'I developed a Telegram assistant that uses LangChain and LangGraph to turn musical ideas into prompts and lyrics.',
      'It keeps conversations separate, saves workflow state in PostgreSQL, and handles concurrent requests, retries, and timeouts.'
    ]],
    ['mavara', 'Mavara', 'AI-assisted tarot reading project', -140, -610, '', [
      'I’m the lead designer and maintainer of Mavara, a project in development for AI-assisted tarot readings. Its backend separates card selection, narrative generation, and storage of completed readings.',
      'The workflow preserves a reading’s card selection across retries. Production narrative generation is not yet enabled.'
    ]],
    ['cosmic', 'Cosmic web and brain networks', 'Comparative network analysis', 1130, -480, '', [
      'At the University of Padua, I extracted networks from cosmological simulations based on the ΛCDM model and from brain and cerebellum imagery.',
      'I compared shortest-path lengths, network diameter, modularity, and spectral entropy to study the structure and connectivity of these networks.'
    ]],
    ['quantum', 'Quantum mechanics', 'Predicting ground-state energies', 610, -760, '', [
      'In 2021, I trained a convolutional neural network on synthetic images of two-dimensional potential wells to predict electron ground-state energies.'
    ]],
    ['social', 'Social dynamics', 'Agent-based models of social discourse', 1120, -30, '', [
      'In 2020, I studied polarization and the spread of cognitive biases using agent-based models on Erdős–Rényi and scale-free networks, with varying levels of agent tolerance.'
    ]],
    ['protein', 'Protein configurations', 'Simulating hydrophobic–polar polymer folding', 110, -940, '', [
      'In 2021, I modeled hydrophobic–polar polymer folding using self-avoiding walks and searched for minimum-energy configurations.'
    ]],
    ['aternalex', 'Aternalex', 'A fantasy setting for role-playing campaigns', -1060, 540, 'story', [
      'Aternalex is my fantasy setting for tabletop role-playing campaigns. Its atlas documents cities, nations, religions, and characters.',
      'The Opalescent Game is a campaign set in this world.'
    ]],
    ['syncjetty', 'SyncJetty', 'Google Drive client for Arch Linux', 1130, 290, '', [
      'I’m developing a Google Drive client for Arch Linux in Rust. It mounts files through FUSE, downloads them on demand, and caches downloaded files locally.',
      'A terminal interface and a GTK settings window control the same background service. Pending local changes are tracked separately from completed cloud uploads.'
    ], ['https://github.com/Arsalan-Namvar/syncjetty', 'View source ↗']],
    ['eclipse', 'Eclipse', 'An Impasto-based Arch Linux desktop', 1030, 700, '', [
      'Eclipse is my personal Arch Linux desktop, forked from Impasto and built with Hyprland and Quickshell. I customize its workspaces, keyboard controls, themes, and desktop tools.'
    ], ['https://github.com/Arsalan-Namvar/eclipse', 'View source ↗']],
    ['weighted', 'Weighted Graph', 'Link-frequency visualization for Obsidian', 460, 840, '', [
      'I built a TypeScript plugin for Obsidian that adjusts graph edge thickness based on the number of links between notes.',
      'It updates the index when files change and provides controls for thickness scaling and limits.'
    ], ['https://github.com/Arsalan-Namvar/weighted-graph-plugin', 'View source ↗']],
  ];
  const links = [
    ['me', 'engineering'], ['me', 'physics'], ['me', 'stories'], ['me', 'software'],
    ['engineering', 'gomaan'], ['engineering', 'decomaan'], ['engineering', 'music'], ['engineering', 'mavara'],
    ['physics', 'cosmic'], ['physics', 'quantum'], ['physics', 'social'], ['physics', 'protein'],
    ['stories', 'aternalex'], ['software', 'syncjetty'], ['software', 'eclipse'], ['software', 'weighted'],
    ['stories', 'gomaan'], ['physics', 'weighted'], ['music', 'stories'], ['social', 'stories']
  ];
  const artwork = {
    engineering: ['M3 12h5m8 0h5M12 3v5m0 8v5M8 8h8v8H8Zm2 4 2 2 3-4', 'M12 55h55m22 0 42-32h55m-97 32 42 32h55m22-64 39 32h56m-95 32 39-32M67 44h22v22H67ZM186 12h22v22h-22Zm0 64h22v22h-22Zm83-27 6 6-6 6M74 55l4 4 6-9', 'An execution path branches into parallel tasks and returns through a review gate'],
    physics: ['M3 16c3 5 17-3 18-8S6 6 3 12s11 11 17 4S9 3 5 6M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z', 'M18 76l25-53 40 14 29 47-55 10-39-18 65-39-26 57-14-71 69 61M203 24l42-9 49 30-10 48-61-9-20-60 81 69-39-78-22 69 71-39M133 48h45m-45 12h45', 'Two systems at different scales connected by a common network structure'],
    stories: ['M12 6C8 3 4 4 2 5v15c3-2 7-2 10 0 3-2 7-2 10 0V5c-3-1-7-2-10 1Zm0 0v14M5 8l4 1m6 0 4-1', 'M160 24c-32-17-69-16-103-5v76c34-11 71-12 103 5 32-17 69-16 103-5V19c-34-11-71-12-103 5Zm0 0v76M75 41c28-12 48 28 70 13m28 11c21-36 45-5 72-29M38 40 16 22m22 54L9 88m271-42 26-21m-25 55 27 16m-211-63 4-8 4 8m111 38 4-8 4 8', 'An open atlas with routes extending beyond its pages'],
    software: ['M8 6 2 12l6 6m8-12 6 6-6 6m-2-15-4 18', 'M40 15h240v80H40Zm0 17h240M104 32v63m17-44 10 8-10 8m20 0h32M54 46h32M54 58h22M54 70h29M54 82h19M64 23h2m7 0h2m7 0h2', 'A keyboard-driven workspace with a terminal, file tree, and small tools'],
    gomaan: ['M6 2h9l4 4v16H6Zm9 0v5h4M9 11h7m-7 4h7m-7 4h4M2 7v12', 'M25 29h57v69H25Zm9 14h37M34 53h29M44 65h20M34 76h37M34 86h26M111 12h72v86h-72Zm12 15h48m-48 12h38m-27 15h21m-32 12h48m-48 12h35m-35 11h48M212 29h73v69h-73Zm12 14h48m-48 12h32m-22 12h22m-32 12h48M82 61h29m72 0h29', 'Screenplay pages connected through a collaborative writing flow'],
    decomaan: ['M3 9h18v12H3Zm0 0L2 4l18-3 1 5ZM6 3l4 4m3-5 4 4M7 13h10m-10 4h6', 'M12 25h84v58H12Zm106 0h84v58h-84Zm106 0h84v58h-84ZM96 54h22m84 0h22M23 71l18-18 16 10 15-24 13 32M129 72h62m-45 0V50h27v22M235 71l29-30 32 30M44 94h20m86 0h20m86 0h20', 'Three storyboard frames connected by a director’s sequence'],
    music: ['M9 18V5l12-3v13M9 8l12-3M9 18a3.5 3 0 1 1-7 0 3.5 3 0 0 1 7 0Zm12-3a3.5 3 0 1 1-7 0 3.5 3 0 0 1 7 0Z', 'M12 55h28l6-14 8 28 8-47 8 65 8-48 8 27 8-11h31m8 0 7-22 8 43 8-65 8 88 8-62 8 37 8-19h32m8 0 7-13 8 27 8-38 8 51 8-36 8 9h30', 'A musical phrase taking shape as a waveform'],
    mavara: ['M5 2h14v20H5Zm7 4 4 6-4 6-4-6ZM9 12h6', 'M50 24 99 14l16 77-49 10ZM77 37l16 20-7 25-16-20ZM133 8h54v84h-54Zm27 17 6 16 17 1-13 11 4 17-14-9-14 9 4-17-13-11 17-1ZM220 14l49 10-16 77-49-10Zm23 24a20 20 0 1 0-8 39 23 23 0 0 1 8-39Z', 'Three symbolic cards opening into a narrative'],
    cosmic: ['M3 5l8 3 9-5-3 12 4 6-12-3-6-13 14 10-6-7-2 10', 'M9 22l38 13 38-23 27 34-34 26-47 24-22-74 69 50-31-37 65 11-27-34-7 60 41 22M205 92l22-31 16-21 17-22m-33 43-27-13-9-25m52 17-3-26m3 26 35 6 23-17m-23 17 9 23 20 12m-80-20 23 27 21 9M141 49h32m-32 12h32', 'A filament-like network beside a branching neural structure; a conceptual comparison'],
    quantum: ['M2 5v16h20M5 8c3 0 3 10 7 10S16 8 20 8M4 13h17', 'M25 15v80h274M51 25v53h212V25M65 76c43 0 48-49 92-49s48 49 92 49M51 53h212M105 99v4m52-4v4m52-4v4', 'A potential well with a wave-shaped ground-state illustration'],
    social: ['M8 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-6 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM8 6h8M7 8l4 9m6-9-4 9', 'M26 55l29-34 39 13 20 42-52 17-36-38 68-21-32 59-7-72 59 55M205 31l43-12 47 33-27 41-48-14-15-48 63 62-20-74-28 60 75-27', 'Two opinion clusters linked by a small number of bridges'],
    protein: ['M4 5h14v7H7v7h13M4 3v4m14-4v4M5 12h4m-4 7h4m11-2v4', 'M30 30h52v50h52V30h52v50h52V30h52', 'A polymer chain folding along a self-avoiding lattice path'],
    aternalex: ['M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3Zm7-3v17m6-14v17M5 11l1-2m12 4 1-3', 'M18 88c36-48 46 3 84-36s61-38 88-16 66 44 112-14M24 23l8-13 8 13m6 8 9-16 9 16m8-7 8-13 8 13m128 59 9-16 9 16m7-8 8-13 8 13M34 68l6-6 6 6v10H34Zm118-33 6-6 6 6v10h-12Zm113 5 6-6 6 6v10h-12ZM116 88h50m-25-10v20M280 8v14m-7-7h14', 'An imagined atlas fragment with mountain ranges, settlements, and a winding route'],
    syncjetty: ['M7 17H6a4 4 0 0 1-1-8 7 7 0 0 1 13-1 5 5 0 0 1 1 9h-2M9 14l3-3 3 3m-3-3v11', 'M95 48H55a17 17 0 0 1-4-34 26 26 0 0 1 47-1 18 18 0 0 1 8 35M110 31h83m-10-7 10 7-10 7M193 66h-83m10-7-10 7 10 7M215 17h74v67h-74Zm-10 77h94M230 31h14l6 7h23v28h-43Z', 'Cloud files flowing into a native desktop filesystem'],
    eclipse: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM15 4a9 9 0 0 0 0 16M2 12h5m10 0h5', 'M45 16h230v78H45Zm0 15h230M58 23h22m141 0h39M58 43h70v38H58Zm84 0h120v38H142Zm11 10 8 6-8 6m17 0h29M140 94v10m40-10v10m-53 0h66M112 48a13 13 0 1 0 0 26 16 16 0 0 1 0-26Z', 'A crescent within a sparse desktop workspace'],
    weighted: ['M5 5l14 3-6 11ZM5 5l8 14M7 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm14 3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-6 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z', 'M28 26l58 51 51-56 57 64 46-54 57 43M28 26l109-5 103 10M86 77l108 8 103-11', 'A note graph whose strongest relationships have visibly thicker edges'],
  };
  const illustrationAccents = {
    engineering: 'M12 55h55m22 0 42-32h55m22 0 39 32h56M74 55l4 4 6-9',
    physics: 'M47 23a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm40 14a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM249 15a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-22 69a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    stories: 'M75 41c28-12 48 28 70 13m28 11c21-36 45-5 72-29',
    software: 'M121 51l10 8-10 8m20 0h32',
    gomaan: 'M123 27h48m-48 12h38m-27 15h21m-32 12h48M82 61h29m72 0h29',
    decomaan: 'M129 72h62m-45 0V50h27v22M96 54h22m84 0h22',
    music: 'M133 55l7-22 8 43 8-65 8 88 8-62 8 37 8-19',
    mavara: 'M160 25l6 16 17 1-13 11 4 17-14-9-14 9 4-17-13-11 17-1Z',
    cosmic: 'M51 35a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm31 37a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM247 40a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-16 21a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    quantum: 'M65 76c43 0 48-49 92-49s48 49 92 49',
    social: 'M114 76l91-45M94 34l126 45',
    protein: 'M36 30a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm52 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm0 50a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm52 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm0-50a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm52 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm0 50a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm52 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm0-50a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm52 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
    aternalex: 'M18 88c36-48 46 3 84-36s61-38 88-16 66 44 112-14',
    syncjetty: 'M110 31h83m-10-7 10 7-10 7M193 66h-83m10-7-10 7 10 7',
    eclipse: 'M112 48a13 13 0 1 0 0 26 16 16 0 0 1 0-26Z',
    weighted: 'M86 77l51-56 57 64',
  };
  function nodeDrawing(path, className, label, accent) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', className === 'node-icon' ? '0 0 24 24' : '0 0 320 110');
    svg.setAttribute('class', className);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', className === 'node-icon' ? '1.4' : '1.3');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    if (label) {
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', label);
    } else svg.setAttribute('aria-hidden', 'true');
    const drawing = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    drawing.setAttribute('d', path);
    svg.append(drawing);
    if (accent) {
      const detail = drawing.cloneNode();
      detail.setAttribute('d', accent);
      detail.setAttribute('class', 'illustration-accent');
      svg.append(detail);
    }
    return svg;
  }
  const nodes = data.map(([id, title, subtitle, x, y, kind, paragraphs, external]) => ({
    id, title, subtitle, x, y, homeX: x, homeY: y, vx: 0, vy: 0, kind, paragraphs, external, width: 0, height: 0
  }));
  const byId = new Map(nodes.map(node => [node.id, node]));
  const contact = document.getElementById('contact');
  const locationTrail = document.getElementById('location');
  const chapters = ['engineering', 'physics', 'software', 'stories'];
  const entries = new Map(chapters.map(chapter => [chapter, []]));
  const memberships = new Map();
  for (const [a, b] of links) {
    const chapter = entries.has(a) ? a : entries.has(b) ? b : null;
    const child = chapter === a ? b : a;
    if (!chapter || child === 'me' || entries.has(child)) continue;
    entries.get(chapter).push(child);
    if (!memberships.has(child)) memberships.set(child, []);
    memberships.get(child).push(chapter);
  }
  const visited = new Set();
  let continuation = null;
  let currentBranch = null;
  function branchPending(chapter) {
    return !visited.has(chapter) || entries.get(chapter).some(id => !visited.has(id));
  }
  function nextConnection() {
    if (active.id === 'me') return chapters.find(branchPending) || null;
    const remaining = entries.get(currentBranch).find(id => !visited.has(id));
    if (entries.has(active.id)) {
      if (remaining) return remaining;
      // Revisit a shared entry only after this branch has been explored.
      const bridge = entries.get(currentBranch).find(id =>
        memberships.get(id).some(chapter => chapter !== currentBranch && branchPending(chapter))
      );
      return bridge || (chapters.some(branchPending) ? 'me' : null);
    }
    if (remaining || !visited.has(currentBranch)) return currentBranch;
    const transition = memberships.get(active.id).find(chapter => chapter !== currentBranch && branchPending(chapter));
    if (transition) return transition;
    return chapters.some(branchPending) ? currentBranch : null;
  }
  function updateLocation() {
    const path = [byId.get('me')];
    if (active.id !== 'me') {
      const parent = entries.has(active.id) ? null : currentBranch;
      if (parent) path.push(byId.get(parent));
      path.push(active);
    }
    locationTrail.replaceChildren();
    for (const [index, node] of path.entries()) {
      if (index) locationTrail.append(document.createTextNode(' / '));
      const link = document.createElement('a');
      link.href = `#${node.id}`;
      link.textContent = node.id === 'me' ? 'About' : node.title;
      if (node === active) link.setAttribute('aria-current', 'location');
      locationTrail.append(link);
    }
  }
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
    const open = active.element.classList.contains('open');
    continuation = open ? byId.get(nextConnection()) || null : null;
    const related = new Set(neighbours(hover || active));
    world.classList.toggle('has-focus', active.element.classList.contains('open'));
    for (const node of nodes) {
      node.element.classList.toggle('related', related.has(node));
      node.element.classList.toggle('continuation', node === continuation);
    }
    for (const link of active.content.querySelectorAll('.connections a')) {
      link.classList.toggle('continuation', link.hash === `#${continuation?.id}`);
    }
    for (const link of document.querySelectorAll('.navigation nav a')) {
      if (link.hash === `#${currentBranch || active.id}` && active.element.classList.contains('open')) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function focusCamera(node) {
    cameraNode = node;
    camera.ts = Math.min(node.id === 'me' ? .82 : 1, (width - (mobile.matches ? 50 : 160)) / node.width, (height - 280) / node.height);
    camera.ts = Math.max(.2, camera.ts);
    camera.tx = -node.x;
    camera.ty = -node.y;
    autoCamera = true;
  }
  function openNode(node, moveFocus = false, branch = currentBranch) {
    active = node;
    const memberOf = memberships.get(node.id);
    currentBranch = entries.has(node.id) ? node.id : memberOf?.includes(branch) ? branch : memberOf?.[0] || null;
    history.replaceState({ ...history.state, explorationBranch: currentBranch }, '');
    hover = null;
    visited.add(node.id);
    for (const other of nodes) {
      const open = other === node;
      other.element.classList.toggle('open', open);
      other.button.setAttribute('aria-expanded', String(open));
      other.content.hidden = !open;
      measure(other);
    }
    focusCamera(node);
    mark();
    updateLocation();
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
    if (node.id === 'me') {
      const portrait = document.createElement('picture');
      portrait.className = 'identity-portrait';
      const image = document.createElement('img');
      image.src = 'assets/portrait.png';
      image.alt = 'Line-art portrait of Arsalan Namvar';
      image.width = 1254;
      image.height = 1254;
      image.draggable = false;
      portrait.append(image);
      button.append(portrait, title, subtitle);
    } else button.append(nodeDrawing(artwork[node.id][0], 'node-icon'), title, subtitle);
    const content = document.createElement('div');
    content.id = `${node.id}-content`;
    content.className = 'node-content';
    if (artwork[node.id]?.[1]) content.append(nodeDrawing(artwork[node.id][1], 'node-illustration', artwork[node.id][2], illustrationAccents[node.id]));
    for (const text of node.paragraphs) {
      const p = document.createElement('p');
      p.textContent = text;
      content.append(p);
    }
    const outbound = node.external ? [node.external] : [];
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
      a.textContent = next.title;
      a.addEventListener('pointerenter', () => { hover = next; mark(); wake(); });
      a.addEventListener('pointerleave', () => { hover = null; mark(); wake(); });
      a.addEventListener('focus', () => { hover = next; mark(); wake(); });
      a.addEventListener('blur', () => { hover = null; mark(); wake(); });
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
  function showContact() {
    finishOpening();
    if (!contact.open) contact.showModal();
  }
  contact.addEventListener('close', () => {
    if (location.hash === '#contact') history.replaceState(null, '', `#${active.id}`);
  });
  function syncLocation() {
    if (location.hash === '#contact') showContact();
    else {
      if (contact.open) contact.close();
      openNode(byId.get(location.hash.slice(1)) || byId.get('me'), false, history.state?.explorationBranch);
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.hash === '#contact') {
      event.preventDefault();
      if (location.hash !== '#contact') history.pushState(null, '', '#contact');
      showContact();
    } else if (byId.has(link.hash.slice(1))) {
      event.preventDefault();
      navigate(link.hash.slice(1), true);
    }
  });
  function overview() {
    for (const node of nodes) {
      node.element.classList.remove('open');
      node.content.hidden = true;
      node.button.setAttribute('aria-expanded', 'false');
      measure(node);
    }
    mark();
    const reset = document.createElement('a');
    reset.href = '#me';
    reset.textContent = 'Whole network — return to About';
    locationTrail.replaceChildren(reset);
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
    if (contact.open) return;
    if (event.key === 'Escape') { overview(); }
    if (event.key === 'Home' && !event.target.closest('a')) { event.preventDefault(); navigate('me', true); }
  });
  window.addEventListener('popstate', syncLocation);
  window.addEventListener('hashchange', syncLocation);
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
      const inviting = (a === active && b === continuation) || (b === active && a === continuation);
      ctx.lineWidth = (inviting ? 1.5 : connected ? 1.2 : .65) / s;
      ctx.strokeStyle = inviting ? '#d7a58dcc' : connected ? '#c1a188aa' : '#71827244';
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
      if (!opening && !paused && !reduced.matches && inviting) {
        const phase = (time * .2) % 1;
        const envelope = Math.min(1, phase * 10, (1 - phase) * 10);
        ctx.save();
        ctx.strokeStyle = '#e8b99c';
        ctx.lineCap = 'round';
        let previousX = 0, previousY = 0;
        for (let step = 0; step <= 12; step++) {
          const position = Math.max(0, phase - .12 + step * .01);
          const t = a === active ? position : 1 - position, u = 1 - t;
          const x = u * u * u * a.x + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * b.x;
          const y = u * u * u * a.y + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * b.y;
          if (step) {
            ctx.globalAlpha = envelope * (step / 12) ** 2;
            ctx.lineWidth = (.6 + step * .22) / s;
            ctx.beginPath(); ctx.moveTo(previousX, previousY); ctx.lineTo(x, y); ctx.stroke();
          }
          previousX = x; previousY = y;
        }
        ctx.globalAlpha = envelope;
        ctx.fillStyle = '#f0d7b8';
        const radius = (3.2 + .5 * Math.sin(phase * Math.PI * 4)) / s;
        ctx.beginPath(); ctx.arc(previousX, previousY, radius, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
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
  if (location.hash === '#contact') showContact();
})();
