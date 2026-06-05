/* Shared sidebar + AI bar for Obsidian Studio pages.
   Usage: <body><div id="app"></div><script src="sidebar.js"></script>
          <script>renderShell({active: 'agents'});</script> */

function renderShell(opts) {
  const active = (opts && opts.active) || '';
  const icons = {
    dash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    agents: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.2"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    training: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    leaderboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 21h8M12 17v4M5 3h14v8a7 7 0 01-14 0V3z"/><path d="M19 5h2v3a3 3 0 01-3 3M5 5H3v3a3 3 0 003 3"/></svg>',
    sessions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    memory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
    graph: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><circle cx="12" cy="12" r="2.2"/><path d="M8 7l2.5 3.5M16 7l-2.5 3.5M8 17l2.5-3.5M16 17l-2.5-3.5"/></svg>',
    errors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>',
    failed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10.3 3.9L2.6 17a1 1 0 00.9 1.5h17a1 1 0 00.9-1.5L13.7 3.9a1 1 0 00-1.7 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
    anomalies: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg>',
    playground: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l2 2-2 2M11 15h6"/></svg>',
    logs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9l-6-6z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  };

  const nav = [
    { group: 'Overview', items: [
      { id: 'dash', label: 'Dashboard', href: 'index.html', icon: icons.dash },
      { id: 'agents', label: 'Agents', href: 'agents.html', icon: icons.agents, count: '23' },
      { id: 'activity', label: 'Activity', href: '#', icon: icons.activity },
    ]},
    { group: 'Training', items: [
      { id: 'training', label: 'Exercises', href: 'training.html', icon: icons.training, count: '1150' },
      { id: 'leaderboard', label: 'Leaderboard', href: '#', icon: icons.leaderboard },
      { id: 'sessions', label: 'Sessions', href: '#', icon: icons.sessions, dot: true },
    ]},
    { group: 'Memory', items: [
      { id: 'memory', label: 'Qdrant', href: 'memory.html', icon: icons.memory, count: '148' },
      { id: 'graph', label: 'Knowledge Graph', href: 'knowledge-graph.html', icon: icons.graph },
    ]},
    { group: 'Risk', items: [
      { id: 'errors', label: 'Errors', href: '#', icon: icons.errors, count: '7' },
      { id: 'failed', label: 'Failed Runs', href: '#', icon: icons.failed, dot: true },
      { id: 'anomalies', label: 'Anomalies', href: '#', icon: icons.anomalies },
    ]},
    { group: 'Dev', items: [
      { id: 'playground', label: 'Playground', href: 'playground.html', icon: icons.playground },
      { id: 'code', label: 'Claude Code', href: 'claude-code.html', icon: icons.code },
      { id: 'logs', label: 'Logs', href: 'logs.html', icon: icons.logs },
    ]},
  ];

  const navHTML = nav.map(grp => {
    const items = grp.items.map(it => {
      const isActive = it.id === active;
      const trailing = it.dot ? '<span class="dot"></span>' :
                       it.count ? `<span class="count">${it.count}</span>` : '';
      return `<a class="sb-item${isActive ? ' active' : ''}" href="${it.href}">${it.icon}${it.label}${trailing}</a>`;
    }).join('');
    return `<div class="sb-group"><div class="sb-group-label">${grp.group}</div>${items}</div>`;
  }).join('');

  const sidebar = `
    <aside class="sidebar">
      <div class="sb-brand">
        <div class="sb-logo">O</div>
        <div class="sb-name">Obsidian Studio</div>
        <span class="sb-badge">Private</span>
      </div>
      <div class="sb-search">
        ${icons.search}
        <span>Search…</span>
        <span class="sb-kbd">⌘F</span>
      </div>
      ${navHTML}
      <div class="sb-spacer"></div>
      <div class="sb-foot">
        <div class="sb-ava"></div>
        <div>
          <div class="sb-foot-name">Léo Bernard</div>
          <div class="sb-foot-role">Studio Owner</div>
        </div>
      </div>
    </aside>`;

  // Insert sidebar at start of #app
  const app = document.getElementById('app');
  if (app) {
    app.classList.add('app');
    app.insertAdjacentHTML('afterbegin', sidebar);
  }

  // AI bar — append to body (fixed positioned)
  if (!opts || !opts.noAiBar) {
    const aiChips = (opts && opts.chips) || ['train Design Agent', 'run playground', 'check failed logs'];
    const chipsHTML = aiChips.map(c => `<span class="ai-chip">${c}</span>`).join('');
    const aiBar = `
      <div class="ai-bar">
        <span class="spark">✦</span>
        <input type="text" placeholder="What would you like to do next?" />
        <div class="chips">${chipsHTML}</div>
        <button class="ai-send" aria-label="Send">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </button>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', aiBar);
  }
}
