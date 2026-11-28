(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('dots');
  const counter = document.getElementById('slide-counter');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnNotes = document.getElementById('btn-notes');
  const notesDrawer = document.getElementById('notes-drawer');
  const notesContent = document.getElementById('notes-content');
  const notesClose = document.getElementById('notes-close');
  const btnOverview = document.getElementById('btn-overview');
  const overviewModal = document.getElementById('overview-modal');
  const overviewGrid = document.getElementById('overview-grid');
  const overviewClose = document.getElementById('overview-close');

  let current = 0;

  const hashMatch = window.location.hash.match(/^#(\d+)$/);
  if (hashMatch) {
    const idx = parseInt(hashMatch[1], 10);
    if (idx >= 0 && idx < slides.length) current = idx;
  }

  slides.forEach((slide, idx) => {
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}: ${slide.dataset.title || ''}`);
    dot.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(dot);

    const item = document.createElement('button');
    item.className = 'overview-item';
    item.innerHTML = `<small>Slide ${idx + 1}</small><strong>${slide.dataset.title || `Slide ${idx + 1}`}</strong>`;
    item.addEventListener('click', () => {
      goTo(idx);
      overviewModal.classList.add('hidden');
    });
    overviewGrid.appendChild(item);
  });

  function renderSlide() {
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    Array.from(dotsWrap.children).forEach((d, i) => d.classList.toggle('active', i === current));
    Array.from(overviewGrid.children).forEach((o, i) => o.classList.toggle('active', i === current));
    counter.textContent = `${current + 1} / ${slides.length}`;
    notesContent.textContent = slides[current].dataset.notes || 'No speaker notes for this slide.';
    history.replaceState(null, '', `#${current}`);
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(slides.length - 1, idx));
    renderSlide();
  }

  btnPrev.addEventListener('click', () => goTo(current - 1));
  btnNext.addEventListener('click', () => goTo(current + 1));

  btnNotes.addEventListener('click', () => notesDrawer.classList.toggle('hidden'));
  notesClose.addEventListener('click', () => notesDrawer.classList.add('hidden'));

  btnOverview.addEventListener('click', () => overviewModal.classList.remove('hidden'));
  overviewClose.addEventListener('click', () => overviewModal.classList.add('hidden'));
  overviewModal.addEventListener('click', (e) => {
    if (e.target === overviewModal) overviewModal.classList.add('hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      goTo(current - 1);
    } else if (e.key.toLowerCase() === 'n') {
      notesDrawer.classList.toggle('hidden');
    } else if (e.key.toLowerCase() === 'o') {
      overviewModal.classList.toggle('hidden');
    } else if (e.key === 'Escape') {
      overviewModal.classList.add('hidden');
      notesDrawer.classList.add('hidden');
    }
  });

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => (btn.textContent = orig), 1400);
      } catch {
        btn.textContent = 'Select & Copy';
      }
    });
  });

  // OS Tabs (Windows vs macOS)
  document.querySelectorAll('.os-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.os;
      document.querySelectorAll('.os-tab').forEach((t) => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.os-panel').forEach((p) => p.classList.toggle('active', p.id === `os-${target}`));
    });
  });

  // Interactive 4-Zone Simulator
  const zoneCaptions = {
    1: '<strong>Step 1:</strong> You edited <code>app.js</code> on your laptop. Git sees it as <em>modified</em>, but hasn\'t saved a snapshot yet.',
    2: '<strong>Step 2:</strong> <code>git add app.js</code> packs your file into the Staging Area — ready for your next commit.',
    3: '<strong>Step 3:</strong> <code>git commit</code> seals a permanent snapshot (<code>c71f3a8</code>) in your local <code>.git/</code> history.',
    4: '<strong>Step 4:</strong> <code>git push origin main</code> uploads your local commits to GitHub so your team can collaborate!'
  };
  const zoneCaptionEl = document.getElementById('zone-caption');
  document.querySelectorAll('.zone-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const z = btn.dataset.zone;
      document.querySelectorAll('.zone-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      [1, 2, 3, 4].forEach((n) => {
        document.getElementById(`z${n}`).classList.toggle('zone-active', String(n) === z);
      });
      if (zoneCaptionEl) zoneCaptionEl.innerHTML = zoneCaptions[z];
    });
  });

  // Interactive Pop Quiz
  const quizFeedback = document.getElementById('quiz-feedback');
  document.querySelectorAll('.quiz-opt').forEach((opt) => {
    opt.addEventListener('click', () => {
      const isCorrect = opt.dataset.correct === 'true';
      document.querySelectorAll('.quiz-opt').forEach((o) => o.classList.remove('correct', 'wrong'));
      opt.classList.add(isCorrect ? 'correct' : 'wrong');
      if (quizFeedback) {
        quizFeedback.textContent = isCorrect
          ? '🎉 Spot on! git revert creates a new undo commit without rewriting shared team history.'
          : '😅 Careful! Force-pushing or deleting repos breaks your teammates\' work. Try again!';
      }
    });
  });

  // Interactive GitGraph Simulation
  const svg = document.getElementById('git-graph-svg');
  const stepLabel = document.getElementById('graph-step-label');
  const cmdLog = document.getElementById('graph-command-log');
  const explanation = document.getElementById('graph-explanation');
  const graphPrev = document.getElementById('graph-prev');
  const graphNext = document.getElementById('graph-next');
  const graphReset = document.getElementById('graph-reset');

  const MAIN_X = 48;
  const FEAT_X = 96;
  const Y_BOTTOM = 400;
  const Y_STEP = 48;

  const nodes = [
    { id: 0, branch: 'main', hash: 'dd42a96', msg: 'Init the project', cmd: 'git init && git commit -m "Init the project"', note: 'Your first commit creates the root snapshot on main.' },
    { id: 1, branch: 'main', hash: '2c5c0cb', msg: 'Add README', cmd: 'git add README.md && git commit -m "Add README"', note: 'Always document your project early.' },
    { id: 2, branch: 'main', hash: '9809799', msg: 'Add tests', cmd: 'git commit -m "Add tests"', note: 'Commits are lightweight snapshots linked to their parent.' },
    { id: 3, branch: 'main', hash: '13bf25f', msg: 'Implement feature', tag: 'v1.0', cmd: 'git commit -m "Implement feature"\ngit tag v1.0', note: 'Tags (like v1.0) mark release milestones on a specific commit.' },
    { id: 4, branch: 'feat', parent: 3, hash: '0452d69', msg: 'Implement awesome feature', cmd: 'git switch -c new-feature\ngit commit -m "Implement awesome feature"', note: 'Branching lets you build safely without touching main.' },
    { id: 5, branch: 'main', parent: 3, hash: 'fb37cf7', msg: 'Hotfix a bug', cmd: 'git switch main\ngit commit -m "Hotfix a bug"', note: 'Meanwhile, main can still receive urgent hotfixes independently!' },
    { id: 6, branch: 'feat', parent: 4, hash: 'c71f3a8', msg: 'Fix tests', cmd: 'git switch new-feature\ngit commit -m "Fix tests"', note: 'Both branches now have diverged commits.' },
    { id: 7, branch: 'main', parent: 5, mergeFrom: 6, hash: 'f7493ae', msg: 'Release new version', cmd: 'git switch main\ngit merge new-feature -m "Release new version"\ngit push -u origin main', note: 'Full Session Recap: git init → add → commit → tag → switch -c → merge → push/PR (and git reset / git revert if you need to undo)!' }
  ];

  let graphStep = nodes.length;

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function renderGraph() {
    svg.innerHTML = '';
    const visible = nodes.slice(0, graphStep);

    const pos = (n) => ({
      x: n.branch === 'main' ? MAIN_X : FEAT_X,
      y: Y_BOTTOM - n.id * Y_STEP
    });

    visible.forEach((n) => {
      const p2 = pos(n);
      const parentIdx = n.parent !== undefined ? n.parent : n.id - 1;
      if (parentIdx >= 0) {
        const p1 = pos(nodes[parentIdx]);
        const color = n.branch === 'main' ? '#94a3b8' : '#008fb5';
        const d =
          p1.x === p2.x
            ? `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`
            : `M ${p1.x} ${p1.y} C ${p1.x} ${p1.y - 24}, ${p2.x} ${p2.y + 24}, ${p2.x} ${p2.y}`;
        svg.appendChild(svgEl('path', { d, stroke: color, 'stroke-width': 4, fill: 'none' }));
      }
      if (n.mergeFrom !== undefined) {
        const pm = pos(nodes[n.mergeFrom]);
        const d = `M ${pm.x} ${pm.y} C ${pm.x} ${pm.y - 24}, ${p2.x} ${p2.y + 24}, ${p2.x} ${p2.y}`;
        svg.appendChild(svgEl('path', { d, stroke: '#008fb5', 'stroke-width': 4, fill: 'none' }));
      }
    });

    const latestMain = [...visible].reverse().find((n) => n.branch === 'main');
    const latestFeat = [...visible].reverse().find((n) => n.branch === 'feat');

    visible.forEach((n) => {
      const { x, y } = pos(n);
      const color = n.branch === 'main' ? '#94a3b8' : '#008fb5';

      svg.appendChild(svgEl('circle', { cx: x, cy: y, r: 8, fill: color, stroke: '#fff', 'stroke-width': 2.5 }));

      let textX = 122;

      if (latestMain && latestMain.id === n.id) {
        const rect = svgEl('rect', { x: textX, y: y - 11, width: 52, height: 22, rx: 6, fill: '#fff', stroke: '#94a3b8', 'stroke-width': 1.5 });
        const txt = svgEl('text', { x: textX + 26, y: y + 4, 'text-anchor': 'middle', 'font-size': 12, 'font-family': 'Inter, sans-serif', fill: '#475569' });
        txt.textContent = 'main';
        svg.appendChild(rect);
        svg.appendChild(txt);
        textX += 60;
      }

      if (latestFeat && latestFeat.id === n.id) {
        const rect = svgEl('rect', { x: textX, y: y - 11, width: 88, height: 22, rx: 6, fill: '#fff', stroke: '#008fb5', 'stroke-width': 1.5 });
        const txt = svgEl('text', { x: textX + 44, y: y + 4, 'text-anchor': 'middle', 'font-size': 12, 'font-family': 'Inter, sans-serif', fill: '#008fb5' });
        txt.textContent = 'new-feature';
        svg.appendChild(rect);
        svg.appendChild(txt);
        textX += 96;
      }

      if (n.tag) {
        const rect = svgEl('rect', { x: textX, y: y - 11, width: 42, height: 22, rx: 5, fill: '#94a3b8' });
        const txt = svgEl('text', { x: textX + 21, y: y + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': '600', 'font-family': 'Inter, sans-serif', fill: '#fff' });
        txt.textContent = n.tag;
        svg.appendChild(rect);
        svg.appendChild(txt);
        textX += 50;
      }

      const label = svgEl('text', {
        x: textX,
        y: y + 4,
        'font-size': 12.5,
        'font-family': 'Inter, sans-serif',
        fill: n.branch === 'feat' ? '#008fb5' : '#475569'
      });
      label.textContent = `${n.hash}  ${n.msg}`;
      svg.appendChild(label);
    });

    const curNode = visible[visible.length - 1];
    stepLabel.textContent = `Step ${graphStep} / ${nodes.length}`;
    cmdLog.textContent = visible.map((n, i) => `# ${i + 1}\n${n.cmd}`).join('\n\n');
    cmdLog.scrollTop = cmdLog.scrollHeight;
    explanation.innerHTML = `<strong>Step ${graphStep}:</strong> ${curNode.note}`;
  }

  graphNext.addEventListener('click', () => {
    if (graphStep < nodes.length) {
      graphStep++;
      renderGraph();
    }
  });

  graphPrev.addEventListener('click', () => {
    if (graphStep > 1) {
      graphStep--;
      renderGraph();
    }
  });

  graphReset.addEventListener('click', () => {
    graphStep = 1;
    renderGraph();
  });

  renderSlide();
  renderGraph();
})();
