/* Shared utilities for Network Analysis Website */

(function() {
  'use strict';

  // Highlight current nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Lazy-load stats on index page
  window.loadStats = async function(containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    try {
      const res = await fetch('data/stats.json');
      const stats = await res.json();
      const cards = [
        { label: '节点总数', value: stats.n_nodes.toLocaleString(), icon: '🔵', cls: 'cyan' },
        { label: '边总数', value: stats.n_edges.toLocaleString(), icon: '🔗', cls: 'violet' },
        { label: '平均度数', value: stats.avg_degree, icon: '📊', cls: 'amber' },
        { label: '聚类系数', value: stats.avg_clustering, icon: '🕸️', cls: 'rose' },
        { label: '模块度', value: stats.modularity, icon: '🧩', cls: 'emerald' },
        { label: '社区数量', value: stats.n_communities, icon: '🏘️', cls: 'cyan' },
      ];
      container.innerHTML = cards.map(c => `
        <div class="stat-card animate-fade-in">
          <div class="stat-icon ${c.cls}">${c.icon}</div>
          <div class="stat-label">${c.label}</div>
          <div class="stat-value">${c.value}</div>
        </div>
      `).join('');
    } catch (e) {
      console.error('Failed to load stats:', e);
    }
  };

  // Fetch JSON helper
  window.fetchJSON = async function(url) {
    const res = await fetch(url);
    return res.json();
  };

  // Debounce helper
  window.debounce = function(fn, ms) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
  };

  // Format number
  window.fmtNum = function(n, digits = 2) {
    if (n >= 1e6) return (n / 1e6).toFixed(digits) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(digits) + 'K';
    return n.toLocaleString();
  };
})();
